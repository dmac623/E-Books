import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', { maxRetriesPerRequest: null });

export const invoiceQueue = new Queue('invoice-intake', { connection });
export const syncQueue = new Queue('quickbooks-sync', { connection });
