import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { gmailAdapter, quickBooksAdapter } from '@/lib/adapters';
import { prisma } from '@/lib/prisma';
import { extractInvoice } from '@/lib/extract/invoiceExtractor';
import { suggestProperty, suggestSupplier } from '@/lib/matching/matcher';
import { buildQuickBooksBillPayload } from '@/lib/quickbooks/payload';

const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', { maxRetriesPerRequest: null });

new Worker('invoice-intake', async (job) => {
  const query = String(job.data.query ?? 'label:invoices newer_than:30d');
  const scan = await prisma.gmailScanJob.create({ data: { query } });
  try {
    const messages = await gmailAdapter.scanInvoices(query);
    for (const msg of messages) {
      const sourceEmail = await prisma.sourceEmail.upsert({
        where: { messageId: msg.messageId },
        update: { sender: msg.sender, subject: msg.subject, receivedAt: new Date(msg.receivedAt), gmailLink: msg.gmailLink },
        create: { messageId: msg.messageId, sender: msg.sender, subject: msg.subject, receivedAt: new Date(msg.receivedAt), gmailLink: msg.gmailLink, metadata: { query } }
      });

      for (const a of msg.attachments) {
        const doc = await prisma.invoiceDocument.create({
          data: {
            sourceEmailId: sourceEmail.id,
            filename: a.filename,
            mimeType: a.mimeType,
            storagePath: `mock/${sourceEmail.id}/${a.filename}`,
            checksum: `${a.filename}-${a.contentBase64.length}`
          }
        });

        const extracted = await extractInvoice(msg);
        const suppliers = await prisma.supplier.findMany();
        const properties = await prisma.property.findMany();
        const sup = suggestSupplier(extracted.supplierName, suppliers);
        const prop = suggestProperty(extracted.propertyReference, properties);

        await prisma.extractedInvoice.create({
          data: {
            sourceEmailId: sourceEmail.id,
            documentId: doc.id,
            supplierId: sup?.score >= 0.8 ? sup.supplier.id : null,
            propertyId: prop?.score >= 0.8 ? prop.property.id : null,
            invoiceNumber: extracted.invoiceNumber,
            invoiceDate: extracted.invoiceDate ? new Date(extracted.invoiceDate) : null,
            dueDate: extracted.dueDate ? new Date(extracted.dueDate) : null,
            totalAmount: extracted.totalAmount,
            taxAmount: extracted.taxAmount,
            paymentTerms: extracted.paymentTerms,
            notes: extracted.notes,
            matchedAccount: extracted.lineItems[0]?.accountHint,
            matchedDimensionType: 'Class',
            matchedDimensionValue: prop?.property.name,
            fieldConfidence: extracted.confidence,
            extractionPayload: extracted,
            reviewStatus: sup?.score === 0 || prop?.score === 0 ? 'NEEDS_MAPPING' : 'REVIEW_QUEUE',
            lineItems: { create: extracted.lineItems.map((li) => ({ description: li.description, amount: li.amount, accountHint: li.accountHint })) }
          }
        });
      }
    }
    await prisma.gmailScanJob.update({ where: { id: scan.id }, data: { status: 'SUCCESS', finishedAt: new Date(), messagesSeen: messages.length } });
  } catch (error) {
    await prisma.gmailScanJob.update({ where: { id: scan.id }, data: { status: 'FAILED', finishedAt: new Date(), errorMessage: (error as Error).message } });
    throw error;
  }
}, { connection });

new Worker('quickbooks-sync', async (job) => {
  const invoice = await prisma.extractedInvoice.findUnique({ where: { id: String(job.data.invoiceId) }, include: { lineItems: true, supplier: true, property: true } });
  if (!invoice || !invoice.supplier) return;
  const payload = buildQuickBooksBillPayload(invoice, invoice.supplier, invoice.property ?? undefined);
  const result = await quickBooksAdapter.createBill(payload, String(job.data.idempotencyKey));
  await prisma.quickBooksSyncRecord.create({
    data: {
      invoiceId: invoice.id,
      status: 'SUCCESS',
      idempotencyKey: String(job.data.idempotencyKey),
      quickbooksBillId: result.billId,
      payload,
      response: result
    }
  });
  await prisma.extractedInvoice.update({ where: { id: invoice.id }, data: { reviewStatus: 'CREATED_IN_QUICKBOOKS' } });
}, { connection });
