'use client';

import { useRouter } from 'next/navigation';
import { isAxiosError } from 'axios';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useUpdateHiringStatus } from '@/hooks/useJobPosts';
import { plural } from '@/lib/format';

type Props = {
    isOpen: boolean;
    jobPostId: string;
    jobTitle: string;
    /** Applicants still at Applied, when known. */
    appliedCount?: number;
    onClose: () => void;
};

/**
 * Stopping hiring closes the post for good (there is no way to reopen it)
 * and the API marks everyone still at Applied as Not selected.
 */
const StopHiringDialog = ({
    isOpen,
    jobPostId,
    jobTitle,
    appliedCount,
    onClose,
}: Props) => {
    const { toast } = useToast();
    const router = useRouter();
    const stopHiring = useUpdateHiringStatus();

    const handleClose = () => {
        if (stopHiring.isPending) return;
        onClose();
    };

    const handleStop = async () => {
        try {
            await stopHiring.mutateAsync(jobPostId);
            toast({
                title: 'Hiring stopped',
                description: `${jobTitle} no longer shows in Find jobs.`,
            });
            router.refresh();
            onClose();
        } catch (error) {
            toast({
                title: "We couldn't stop hiring",
                description:
                    (isAxiosError<{ message: string }>(error) &&
                        error.response?.data.message) ||
                    'Try again in a moment.',
                variant: 'destructive',
            });
        }
    };

    const appliedLine =
        appliedCount === undefined
            ? 'Anyone still at Applied is marked Not selected.'
            : appliedCount === 0
            ? 'Nobody is waiting at Applied.'
            : `${plural(appliedCount, 'applicant')} still at Applied ${appliedCount === 1 ? 'is' : 'are'} marked Not selected.`;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className='sm:max-w-[460px]'>
                <DialogHeader className='pr-10'>
                    <DialogTitle>Stop hiring for {jobTitle}?</DialogTitle>
                    <DialogDescription>
                        The post leaves Find jobs and stops taking
                        applications. {appliedLine} People at Interview or
                        Hired stay where they are. You can’t reopen the post.
                    </DialogDescription>
                </DialogHeader>
                <div className='grid grid-cols-2 gap-2.5 sm:flex sm:justify-end'>
                    <Button
                        variant='outline'
                        type='button'
                        onClick={handleClose}
                        className='h-12 sm:h-11'
                    >
                        Keep hiring
                    </Button>
                    <Button
                        variant='destructive'
                        onClick={handleStop}
                        disabled={stopHiring.isPending}
                        className='h-12 sm:h-11'
                    >
                        {stopHiring.isPending ? 'Stopping…' : 'Stop hiring'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default StopHiringDialog;
