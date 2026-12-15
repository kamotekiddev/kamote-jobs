'use client';

import { Bookmark } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useSaveUnsavePost } from '@/hooks/useJobPosts';

type Props = {
    postId: string;
    jobTitle: string;
    isSaved: boolean;
    /** `label` shows "Save"/"Saved"; `icon` is the 44px phone button. */
    variant?: 'label' | 'icon' | 'block';
    className?: string;
};

/** Toggles a saved job; shows the new state while the request is in flight. */
const SaveJobButton = ({
    postId,
    jobTitle,
    isSaved,
    variant = 'label',
    className,
}: Props) => {
    const router = useRouter();
    const { mutate, isLoading, variables } = useSaveUnsavePost();
    const saved = isLoading ? variables?.action === 'save' : isSaved;

    const toggle = () =>
        mutate(
            { action: saved ? 'unsave' : 'save', postId },
            { onSuccess: () => router.refresh() }
        );

    const icon = (
        <Bookmark
            aria-hidden='true'
            className={variant === 'icon' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5'}
            strokeWidth={2.4}
            fill={saved ? 'currentColor' : 'none'}
        />
    );

    if (variant === 'icon')
        return (
            <button
                type='button'
                onClick={toggle}
                aria-pressed={saved}
                aria-label={`${saved ? 'Remove' : 'Save'} ${jobTitle}${saved ? ' from saved' : ''}`}
                className={cn(
                    'relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-colors hover:bg-line-soft',
                    saved ? 'text-brand' : 'text-ink-muted',
                    className
                )}
            >
                {icon}
            </button>
        );

    return (
        <button
            type='button'
            onClick={toggle}
            aria-pressed={saved}
            aria-label={variant === 'label' ? `${saved ? 'Saved' : 'Save'}: ${jobTitle}` : undefined}
            className={cn(
                'relative z-10 flex shrink-0 items-center justify-center gap-1.5 rounded-lg border font-semibold transition-colors',
                variant === 'block'
                    ? 'h-11 w-full text-[15px]'
                    : 'h-10 px-3.5 text-sm',
                saved
                    ? variant === 'block'
                        ? 'border-brand bg-brand-tint text-brand-dark hover:bg-brand-ring/60'
                        : 'border-brand bg-brand text-white hover:bg-brand-dark'
                    : 'border-line-strong bg-white text-ink-2 hover:bg-canvas',
                className
            )}
        >
            {icon}
            {saved ? 'Saved' : 'Save'}
        </button>
    );
};

export default SaveJobButton;
