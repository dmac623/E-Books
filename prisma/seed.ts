import { PrismaClient, RoleName, ReviewStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  for (const role of Object.values(RoleName)) {
    await prisma.role.upsert({ where: { name: role }, update: {}, create: { name: role } });
  }

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      passwordHash: 'dev-only',
      roles: { create: [{ role: { connect: { name: RoleName.ADMIN } } }] }
    }
  });

  const supplier = await prisma.supplier.create({ data: { name: 'Acme Utilities', email: 'billing@acme.test' } });
  const property = await prisma.property.create({ data: { name: 'Maple Apartments' } });
  const email = await prisma.sourceEmail.create({
    data: {
      messageId: `seed-${Date.now()}`,
      sender: 'billing@acme.test',
      subject: 'Invoice #INV-100',
      receivedAt: new Date(),
      gmailLink: 'https://mail.google.com',
      metadata: { seeded: true }
    }
  });

  const doc = await prisma.invoiceDocument.create({
    data: {
      sourceEmailId: email.id,
      filename: 'invoice.pdf',
      mimeType: 'application/pdf',
      storagePath: 'seed/invoice.pdf',
      checksum: 'seed-checksum'
    }
  });

  await prisma.extractedInvoice.create({
    data: {
      sourceEmailId: email.id,
      documentId: doc.id,
      supplierId: supplier.id,
      propertyId: property.id,
      invoiceNumber: 'INV-100',
      totalAmount: 120.45,
      taxAmount: 10.45,
      reviewStatus: ReviewStatus.REVIEW_QUEUE,
      fieldConfidence: { supplierName: 0.95, amount: 0.99 },
      extractionPayload: { from: 'seed' }
    }
  });

  console.log(`Seeded admin user ${admin.email}`);
}

main().finally(async () => prisma.$disconnect());
