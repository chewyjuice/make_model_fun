import { z } from 'zod'

export const levelSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  prompt: z.string().min(1),
  learningObjective: z.string().min(1),
  initialTools: z.array(z.enum(['bar'])).min(1),
})

export type Level = z.infer<typeof levelSchema>
