import * as z from 'zod';

const JobApplicationSchema = z.object({
    caption: z.string().trim().optional(),
    resumeLink: z
        .string()
        .trim()
        .optional()
        .refine(
            (link) => !link || /^https?:\/\/\S+$/i.test(link),
            'Add https:// at the start so the recruiter can open it.'
        ),
    contactNo: z
        .string()
        .trim()
        .min(1, 'Add a number the recruiter can call or text.'),
    email: z.string().trim().email('Enter a valid email address.'),
});

export type JobApplicationSchemaType = z.infer<typeof JobApplicationSchema>;
export default JobApplicationSchema;
