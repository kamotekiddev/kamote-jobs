import * as z from 'zod';

/** Starter text for the description; posting it unchanged is refused. */
export const DESCRIPTION_TEMPLATE = `<h3>About the role</h3>
<p>What the team does, and what this person will own.</p>
<h3>What you'll do</h3>
<ul><li>The main tasks, one per line</li></ul>
<h3>Skills and experience</h3>
<ul><li>What someone needs on day one</li></ul>
<h3>Education</h3>
<ul><li>Degree or equivalent experience</li></ul>`;

const namedEntities: Record<string, string> = {
    nbsp: ' ',
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    rsquo: "'",
    lsquo: "'",
    rdquo: '"',
    ldquo: '"',
    ndash: '-',
    mdash: '-',
    hellip: '...',
};

/** Visible text of editor HTML, with entities decoded and quotes made plain. */
const textOf = (html: string) =>
    html
        .replace(/<[^>]*>/g, ' ')
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/&([a-z]+);/gi, (entity, name) => namedEntities[name.toLowerCase()] ?? entity)
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u00A0\s]+/g, ' ')
        .trim();

const JobPostSchema = z.object({
    jobTitle: z.string().trim().min(1, 'Add a job title.'),
    employmentType: z.string().min(1, 'Choose an employment type.'),
    workplaceType: z.string().min(1, 'Choose a workplace type.'),
    companyName: z.string().trim().min(1, 'Add the company name.'),
    location: z.string().trim().min(1, 'Add a city, like Makati City.'),
    content: z
        .string()
        .refine(
            (html) => textOf(html) !== textOf(DESCRIPTION_TEMPLATE),
            'Replace the starter text with this job’s details.'
        )
        .refine((html) => textOf(html).length >= 50, 'Add a few sentences about the job.'),
});

export type JobPostSchemaType = z.infer<typeof JobPostSchema>;
export default JobPostSchema;
