'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { isAxiosError } from 'axios';
import { Link as LinkIcon } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import JobApplicationSchema, {
    JobApplicationSchemaType,
} from '@/schema/JobApplicationSchema';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useCreateJobApplication } from '@/hooks/useJobApplication';
import { useToast } from '@/components/ui/use-toast';
import { JobPost } from '@prisma/client';

/** Turns the apply API's raw errors into copy a jobseeker can act on. */
const applyErrorMessage = (error: unknown) => {
    if (!isAxiosError<{ message?: string }>(error) || !error.response)
        return "We couldn't reach Pasok. Check your connection and try again.";
    const { status, data } = error.response;
    if (status === 401) return 'Your session ended. Sign in again to apply.';
    if (status === 400 && /already/i.test(data?.message ?? ''))
        return 'You already applied to this job. Find it under Applications.';
    if (status === 400) return 'Check your contact number and email, then try again.';
    if (status === 409) return 'This job just stopped taking applications.';
    if (status === 404) return 'This job is no longer on Pasok.';
    if (status === 403)
        return /own/i.test(data?.message ?? '')
            ? 'You can’t apply to your own job post.'
            : 'Only jobseeker accounts can apply to jobs.';
    return "We couldn't send your application. Try again.";
};

type Props = {
    isOpen: boolean;
    jobPost: JobPost;
    onClose: () => void;
};

const ApplyToJobModal = ({ isOpen, jobPost, onClose }: Props) => {
    const { toast } = useToast();
    const router = useRouter();
    const { data: session } = useSession();
    const applyToJob = useCreateJobApplication<JobApplicationSchemaType>();

    const defaultValues: JobApplicationSchemaType = {
        caption: '',
        resumeLink: '',
        email: session?.user?.email ?? '',
        contactNo: '',
    };

    const form = useForm<JobApplicationSchemaType>({
        defaultValues,
        resolver: zodResolver(JobApplicationSchema),
    });

    // The session can arrive after the form mounts; fill the email once it does.
    const sessionEmail = session?.user?.email;
    useEffect(() => {
        if (sessionEmail && !form.getValues('email'))
            form.setValue('email', sessionEmail);
    }, [sessionEmail, form]);

    const handleClose = () => {
        if (applyToJob.isPending) return;
        form.reset(defaultValues);
        onClose();
    };

    const onSubmit = async (values: JobApplicationSchemaType) => {
        try {
            await applyToJob.mutateAsync({ id: jobPost.id, data: values });
            toast({
                title: 'Application sent',
                description: `Follow it under Applications. ${jobPost.companyName} sees it now.`,
            });
            router.refresh();
            handleClose();
        } catch (error) {
            form.setError('root', { message: applyErrorMessage(error) });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className='gap-[18px]'>
                <DialogHeader className='pr-10'>
                    <DialogTitle>Apply to {jobPost.jobTitle}</DialogTitle>
                    <DialogDescription>
                        {jobPost.companyName} · {jobPost.location} ·{' '}
                        {jobPost.workplaceType}
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form
                        noValidate
                        onSubmit={form.handleSubmit(onSubmit)}
                        className='flex flex-col gap-[18px]'
                    >
                        <FormField
                            control={form.control}
                            name='caption'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Introduce yourself</FormLabel>
                                    <FormControl>
                                        <Textarea rows={4} {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        A few lines the recruiter reads first.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className='grid gap-[18px] sm:grid-cols-2 sm:gap-3'>
                            <FormField
                                control={form.control}
                                name='contactNo'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Contact number</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='tel'
                                                autoComplete='tel'
                                                inputMode='tel'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='email'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='email'
                                                autoComplete='email'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name='resumeLink'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Resume link</FormLabel>
                                    <div className='relative'>
                                        <LinkIcon
                                            aria-hidden='true'
                                            className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle'
                                        />
                                        <FormControl>
                                            <Input
                                                type='url'
                                                inputMode='url'
                                                placeholder='https://drive.google.com/…'
                                                className='pl-10'
                                                {...field}
                                            />
                                        </FormControl>
                                    </div>
                                    {form.formState.errors.resumeLink ? (
                                        <FormMessage />
                                    ) : (
                                        <FormDescription>
                                            Google Drive, Dropbox or LinkedIn.
                                            Set it so anyone with the link can
                                            view.
                                        </FormDescription>
                                    )}
                                </FormItem>
                            )}
                        />
                        {form.formState.errors.root && (
                            <p role='alert' className='text-[13px] text-danger'>
                                {form.formState.errors.root.message}
                            </p>
                        )}
                        <div className='grid grid-cols-[1fr_2fr] gap-2.5 border-t border-line-soft pt-[18px] sm:flex sm:justify-end'>
                            <Button
                                variant='outline'
                                type='button'
                                onClick={handleClose}
                                className='h-12 sm:h-11'
                            >
                                Cancel
                            </Button>
                            <Button
                                type='submit'
                                disabled={applyToJob.isPending}
                                className='h-12 sm:h-11'
                            >
                                {applyToJob.isPending
                                    ? 'Sending…'
                                    : 'Send application'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default dynamic(() => Promise.resolve(ApplyToJobModal), { ssr: false });
