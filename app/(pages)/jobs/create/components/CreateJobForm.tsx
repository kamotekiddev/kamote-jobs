'use client';

import Link from 'next/link';
import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { Editor } from '@tinymce/tinymce-react';
import { EmploymentType, WorkplaceType } from '@prisma/client';
import { X } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button, buttonVariants } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import CompanyTile from '@/components/CompanyTile';
import FormSelect from '@/components/FormSelect';
import StatusPill from '@/components/StatusPill';
import JobPostSchema, { DESCRIPTION_TEMPLATE, JobPostSchemaType } from '@/schema/JobPostSchema';
import { useCreateJobPost } from '@/hooks/useJobPosts';
import { cn } from '@/lib/utils';
import JobTitleSelector from './JobTitleSelector';

const defaultValues: JobPostSchemaType = {
    jobTitle: '',
    employmentType: '',
    workplaceType: '',
    companyName: '',
    location: '',
    content: DESCRIPTION_TEMPLATE,
};

// Styles inside the editor's iframe, matching the job page.
const editorContentStyle = `
body { font-family: Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 15px; line-height: 1.65; color: #344054; margin: 20px 24px 24px; }
h3 { font-size: 16px; color: #101828; margin: 18px 0 6px; }
h3:first-child { margin-top: 0; }
p { margin: 0 0 14px; max-width: 68ch; }
ul, ol { margin: 0 0 14px; padding-left: 20px; }
a { color: #1D5FD1; }
`;

type Props = {
    workplaceTypes?: WorkplaceType[];
    employmentTypes?: EmploymentType[];
    editorKey?: string;
};

const CreateJobForm = ({ workplaceTypes = [], employmentTypes = [], editorKey }: Props) => {
    const { toast } = useToast();
    const router = useRouter();
    const { mutateAsync: createJobPost, isPending: isLoading } = useCreateJobPost();

    const form = useForm<JobPostSchemaType>({
        defaultValues,
        resolver: zodResolver(JobPostSchema),
    });
    const preview = useWatch({ control: form.control });

    const onSubmit = async (values: JobPostSchemaType) => {
        try {
            await createJobPost(values);
            toast({ title: 'Job posted', description: `${values.jobTitle} is live in Find jobs.` });
            router.push('/jobs/owned');
            router.refresh();
        } catch (error) {
            form.setError('root', {
                message:
                    (isAxiosError<{ message: string }>(error) && error.response?.data.message) ||
                    "We couldn't post the job. Try again.",
            });
        }
    };

    const options = (items: { name: string }[]) => items.map(({ name }) => ({ label: name, value: name }));

    return (
        <Form {...form}>
            <form
                noValidate
                onSubmit={form.handleSubmit(onSubmit)}
                className='grid items-start gap-4 pb-24 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6'
            >
                <div className='flex min-w-0 flex-col gap-3 sm:gap-4'>
                    <div className='flex items-center gap-1 sm:block'>
                        <Link
                            href='/jobs/owned'
                            aria-label='Cancel and go back'
                            className='-ml-2.5 grid h-11 w-11 place-items-center rounded-lg text-ink hover:bg-line-soft sm:hidden'
                        >
                            <X className='h-5 w-5' strokeWidth={2.4} aria-hidden='true' />
                        </Link>
                        <div>
                            <h1 className='text-title-sm font-bold sm:text-title-lg'>Post a job</h1>
                            <p className='mt-1 hidden text-[15px] text-ink-muted sm:block'>
                                It goes live as soon as you post it. You can stop hiring any time.
                            </p>
                        </div>
                    </div>

                    <section className='grid gap-4 rounded-card border border-line bg-white p-4 sm:grid-cols-2 sm:p-6'>
                        <div className='sm:col-span-2'>
                            <FormField
                                control={form.control}
                                name='jobTitle'
                                render={({ field, fieldState }) => (
                                    <JobTitleSelector
                                        label='Job title'
                                        value={field.value}
                                        onChange={field.onChange}
                                        error={fieldState.error?.message}
                                    />
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name='companyName'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Company name</FormLabel>
                                    <FormControl>
                                        <Input autoComplete='organization' {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='location'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location</FormLabel>
                                    <FormControl>
                                        <Input placeholder='e.g. Makati City' {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='employmentType'
                            render={({ field, fieldState }) => (
                                <FormSelect
                                    label='Employment type'
                                    error={fieldState.error?.message}
                                    value={field.value}
                                    onChange={field.onChange}
                                    data={options(employmentTypes)}
                                />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='workplaceType'
                            render={({ field, fieldState }) => (
                                <FormSelect
                                    label='Workplace type'
                                    error={fieldState.error?.message}
                                    value={field.value}
                                    onChange={field.onChange}
                                    data={options(workplaceTypes)}
                                />
                            )}
                        />
                    </section>

                    <FormField
                        control={form.control}
                        name='content'
                        render={({ field, fieldState }) => (
                            <section
                                className={cn(
                                    'pasok-editor overflow-hidden rounded-card border bg-white',
                                    fieldState.error ? 'border-danger-edge' : 'border-line'
                                )}
                            >
                                <div className='px-4 pt-4 sm:px-6'>
                                    <h2 className='text-[15px] font-semibold'>Description</h2>
                                    <p className='mb-3 mt-0.5 text-[13px] text-ink-muted'>
                                        Start from the sections below and replace each one.
                                    </p>
                                </div>
                                <Editor
                                    id='job-description-editor'
                                    apiKey={editorKey}
                                    value={field.value}
                                    onEditorChange={field.onChange}
                                    init={{
                                        height: 460,
                                        menubar: false,
                                        statusbar: false,
                                        branding: false,
                                        plugins: 'lists link autolink',
                                        toolbar: 'blocks | bold italic | bullist numlist | link | undo redo',
                                        block_formats: 'Paragraph=p; Heading=h3',
                                        toolbar_mode: 'scrolling',
                                        content_style: editorContentStyle,
                                    }}
                                />
                                {fieldState.error && (
                                    <p role='alert' className='border-t border-line-soft px-4 py-2.5 text-[13px] text-danger sm:px-6'>
                                        {fieldState.error.message}
                                    </p>
                                )}
                            </section>
                        )}
                    />
                </div>

                <aside className='hidden flex-col gap-3 lg:sticky lg:top-24 lg:flex lg:pt-[74px]'>
                    <h2 className='text-[15px] font-semibold'>Preview in the job list</h2>
                    <div className='grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3.5 rounded-card border border-line bg-white px-[18px] py-4'>
                        <CompanyTile
                            name={preview.companyName || '?'}
                            size='md'
                            className='h-12 w-12 rounded-tile text-[15px]'
                        />
                        <div className='min-w-0'>
                            <div className={cn('truncate text-base font-semibold', !preview.jobTitle && 'text-ink-faint')}>
                                {preview.jobTitle || 'Job title'}
                            </div>
                            <div className='mt-0.5 truncate text-[13px] text-ink-muted'>
                                {preview.companyName || 'Company'} · {preview.location || 'City'} · just now
                            </div>
                            <div className='mt-2 flex flex-wrap gap-1.5'>
                                {preview.workplaceType && (
                                    <StatusPill kind='neutral' className='font-medium'>
                                        {preview.workplaceType}
                                    </StatusPill>
                                )}
                                {preview.employmentType && (
                                    <StatusPill kind='neutral' className='font-medium'>
                                        {preview.employmentType}
                                    </StatusPill>
                                )}
                                <StatusPill kind='hiring'>Hiring</StatusPill>
                            </div>
                        </div>
                    </div>
                    <p className='text-[13px] text-ink-muted'>Updates as you type.</p>
                </aside>

                <div className='fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 shadow-sheet sm:pb-3.5 md:px-10'>
                    <div className='mx-auto flex max-w-[1200px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5'>
                        {form.formState.errors.root && (
                            <p role='alert' className='text-[13px] text-danger sm:mr-auto'>
                                {form.formState.errors.root.message}
                            </p>
                        )}
                        <Link
                            href='/jobs/owned'
                            className={cn(buttonVariants({ variant: 'outline' }), 'hidden no-underline sm:inline-flex')}
                        >
                            Cancel
                        </Link>
                        <Button type='submit' disabled={isLoading} className='h-12 w-full text-base sm:h-11 sm:w-auto sm:px-[22px] sm:text-[15px]'>
                            {isLoading ? 'Posting…' : 'Post job'}
                        </Button>
                    </div>
                </div>
            </form>
        </Form>
    );
};

export default CreateJobForm;
