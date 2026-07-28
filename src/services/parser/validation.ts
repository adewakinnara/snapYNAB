import { z } from 'zod';

export const transactionSchema = z
  .object({
    date: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/),
    description: z.string().min(1),
    incoming: z.number().positive().nullable(),
    outgoing: z.number().positive().nullable(),
    bank: z.string().optional(),
    sourceFile: z.string().optional()
  })
  .refine((value) => value.incoming !== null || value.outgoing !== null, {
    message: 'amount missing'
  });
