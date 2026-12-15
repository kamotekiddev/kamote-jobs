import { Check, ChevronDown } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import useDebounce from '@/hooks/useDebounce';
import useFetchAndSearchJobTitles from '@/hooks/useFetchAndSearchRoles';
import useOutsideClick from '@/hooks/useOutsideClick';

type Props = {
    error?: string;
    label: string;
    onChange: (value: string) => void;
    value: string;
};

/** A text field that suggests known job titles as you type. Any title is allowed. */
const JobTitleSelector = ({ error, label, value, onChange }: Props) => {
    const listId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const debounced = useDebounce(value, 300);
    const { data, isFetching } = useFetchAndSearchJobTitles(debounced);
    const titles = (data ?? []).map((title) => title.name).slice(0, 8);

    useOutsideClick({ ref: wrapperRef, onOutsideClick: () => setIsOpen(false) });

    const choose = (title: string) => {
        onChange(title);
        setIsOpen(false);
        setActive(-1);
    };

    const showList = isOpen && value.trim().length > 0;

    return (
        <FormItem>
            <FormLabel>{label}</FormLabel>
            <div className='relative' ref={wrapperRef}>
                <Input
                    role='combobox'
                    aria-expanded={showList}
                    aria-controls={listId}
                    aria-autocomplete='list'
                    aria-invalid={!!error}
                    autoComplete='off'
                    placeholder='e.g. Frontend Developer'
                    value={value}
                    className='pr-10'
                    onChange={(e) => {
                        onChange(e.target.value);
                        setIsOpen(true);
                        setActive(-1);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={(e) => {
                        if (!showList || titles.length === 0) return;
                        if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            setActive((i) => (i + 1) % titles.length);
                        } else if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            setActive((i) => (i <= 0 ? titles.length - 1 : i - 1));
                        } else if (e.key === 'Enter' && active >= 0) {
                            e.preventDefault();
                            choose(titles[active]);
                        } else if (e.key === 'Escape') {
                            setIsOpen(false);
                        }
                    }}
                />
                <ChevronDown
                    aria-hidden='true'
                    className='pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle'
                />
                {showList && (
                    <ul
                        id={listId}
                        role='listbox'
                        className='absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-[300px] overflow-auto rounded-[10px] border border-line bg-white p-1.5 text-[15px] shadow-pop'
                    >
                        {isFetching && titles.length === 0 ? (
                            <li className='px-2.5 py-2 text-sm text-ink-muted'>Searching…</li>
                        ) : titles.length === 0 ? (
                            <li className='px-2.5 py-2 text-sm text-ink-muted'>
                                No matching titles. You can keep “{value.trim()}”.
                            </li>
                        ) : (
                            titles.map((title, i) => (
                                <li
                                    key={title}
                                    role='option'
                                    aria-selected={value === title}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => choose(title)}
                                    className={cn(
                                        'flex cursor-pointer items-center justify-between rounded-md px-2.5 py-[9px] capitalize text-ink',
                                        (i === active || value === title) && 'bg-line-soft'
                                    )}
                                >
                                    {title}
                                    {value === title && (
                                        <Check className='h-4 w-4 text-brand' strokeWidth={2.6} aria-hidden='true' />
                                    )}
                                </li>
                            ))
                        )}
                    </ul>
                )}
            </div>
            {!!error && <FormMessage>{error}</FormMessage>}
        </FormItem>
    );
};

export default JobTitleSelector;
