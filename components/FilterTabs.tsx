'use client';

import { cn } from '@/lib/utils';

export type FilterTab<T extends string> = {
    value: T;
    label: string;
    count?: number;
};

type Props<T extends string> = {
    tabs: FilterTab<T>[];
    value: T;
    onChange: (value: T) => void;
    label: string;
    className?: string;
};

/**
 * Status filter: a segmented control on desktop, a row of chips on phones.
 * The list it filters is labelled by the selected tab.
 */
const FilterTabs = <T extends string>({
    tabs,
    value,
    onChange,
    label,
    className,
}: Props<T>) => (
    <div
        role='tablist'
        aria-label={label}
        className={cn(
            '-mx-4 flex gap-1.5 overflow-x-auto px-4 scrollbar-hide sm:mx-0 sm:gap-1 sm:self-start sm:rounded-[10px] sm:bg-[#EAECF0] sm:p-1',
            className
        )}
    >
        {tabs.map((tab) => {
            const selected = tab.value === value;
            return (
                <button
                    key={tab.value}
                    type='button'
                    role='tab'
                    aria-selected={selected}
                    onClick={() => onChange(tab.value)}
                    className={cn(
                        'flex h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors sm:h-auto sm:rounded-[7px] sm:border-0 sm:px-3.5 sm:py-[7px] sm:text-sm',
                        selected
                            ? 'bg-ink text-white sm:bg-white sm:text-ink sm:shadow-[0_1px_2px_rgba(16,24,40,0.08)]'
                            : 'border border-line-strong bg-white text-ink-2 hover:text-ink sm:bg-transparent sm:text-ink-muted'
                    )}
                >
                    {tab.label}
                    {tab.count !== undefined && (
                        <span
                            className={cn(
                                'tabular',
                                selected ? 'text-white/70 sm:text-ink-subtle' : 'text-ink-subtle'
                            )}
                        >
                            {tab.count}
                        </span>
                    )}
                </button>
            );
        })}
    </div>
);

export default FilterTabs;
