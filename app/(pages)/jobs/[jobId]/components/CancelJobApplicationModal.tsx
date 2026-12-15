'use client';

import dynamic from 'next/dynamic';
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
import { useCancelJobApplication } from '@/hooks/useJobApplication';

type Props = {
    isOpen: boolean;
    jobpostId: string;
    applicationId: string;
    jobTitle?: string;
    companyName?: string;
    onClose: () => void;
};

const CancelJobApplicationModal = ({
    isOpen,
    jobpostId,
    applicationId,
    jobTitle,
    companyName,
    onClose,
}: Props) => {
    const { toast } = useToast();
    const router = useRouter();
    const cancelJobApplication = useCancelJobApplication();

    const handleClose = () => {
        if (cancelJobApplication.isLoading) return;
        onClose();
    };

    const handleWithdraw = async () => {
        try {
            await cancelJobApplication.mutateAsync({
                jobId: jobpostId,
                applicationId,
            });
            toast({
                title: 'Application withdrawn',
                description: companyName
                    ? `${companyName} no longer sees it.`
                    : undefined,
            });
            router.refresh();
            onClose();
        } catch (error) {
            toast({
                title: "We couldn't withdraw it",
                description:
                    (isAxiosError<{ message: string }>(error) &&
                        error.response?.data.message) ||
                    'Try again in a moment.',
                variant: 'destructive',
            });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className='sm:max-w-[440px]'>
                <DialogHeader className='pr-10'>
                    <DialogTitle>Withdraw this application?</DialogTitle>
                    <DialogDescription>
                        {jobTitle && companyName
                            ? `Your application for ${jobTitle} at ${companyName} is deleted. `
                            : 'Your application is deleted. '}
                        You can apply again while the job is open.
                    </DialogDescription>
                </DialogHeader>
                <div className='grid grid-cols-2 gap-2.5 sm:flex sm:justify-end'>
                    <Button
                        variant='outline'
                        type='button'
                        onClick={handleClose}
                        className='h-12 sm:h-11'
                    >
                        Keep it
                    </Button>
                    <Button
                        variant='destructive'
                        onClick={handleWithdraw}
                        disabled={cancelJobApplication.isLoading}
                        className='h-12 sm:h-11'
                    >
                        {cancelJobApplication.isLoading
                            ? 'Withdrawing…'
                            : 'Withdraw'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default dynamic(() => Promise.resolve(CancelJobApplicationModal), {
    ssr: false,
});
