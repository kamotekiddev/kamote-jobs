'use client';

import { useState } from 'react';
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
    const { mutate } = useSaveUnsavePost();
    // Show the new state at once and hold it until the refetched data agrees.
    // `from` is the server value it was set against: once that changes, the
    // refetched data has caught up and the override is ignored.
    const [pending, setPending] = useState<{
        value: boolean;
        from: boolean;
    } | null>(null);
    const saved = pending && pending.from === isSaved ? pending.value : isSaved;

    const toggle = () => {
        const next = !saved;
        setPending({ value: next, from: isSaved });
        mutate(
            { action: next ? 'save' : 'unsave', postId },
            {
                onSuccess: () => router.refresh(),
                onError: () => setPending(null),
            }
        );
    };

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
