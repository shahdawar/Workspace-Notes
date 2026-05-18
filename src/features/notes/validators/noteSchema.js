import { z } from 'zod'

const tagsSchema = z
  .string()
  .max(80, 'Tags should stay under 80 characters')
  .optional()
  .transform((value) =>
    (value || '')
      .split(',')
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean),
  )

export const noteSchema = z.object({
  title: z.string().trim().min(2, 'Title needs at least 2 characters').max(90, 'Title is too long'),
  content: z.string().trim().min(3, 'Content needs at least 3 characters').max(1200, 'Content is too long'),
  tags: tagsSchema,
})
