'use client';

import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import useSearchTextStore from '@/hooks/useSearchText';

/** Job title search. Press "/" anywhere on the page to jump to it. */
const SearchBox = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const { searchQuery, onChange, clearSearchQuery } = useSearchTextStore();

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement;
            const typing =
                target.isContentEditable ||
                ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
            if (event.key === '/' && !typing) {
                event.preventDefault();
                inputRef.current?.focus();
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <label className='flex h-[46px] items-center gap-2.5 rounded-[10px] border border-line-strong bg-white px-3.5 shadow-xs transition-[border-color,box-shadow] focus-within:border-brand focus-within:ring-4 focus-within:ring-brand-ring sm:h-12 sm:px-4'>
            <Search
                className='h-[18px] w-[18px] shrink-0 text-ink-subtle'
                strokeWidth={2.2}
                aria-hidden='true'
            />
            <input
                ref={inputRef}
                type='search'
                aria-label='Search jobs by title'
                placeholder='Search by job title'
                value={searchQuery}
                onChange={(e) => onChange(e.target.value)}
                className='min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-subtle focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden'
            />
            {searchQuery ? (
                <button
                    type='button'
                    onClick={() => {
                        clearSearchQuery();
                        inputRef.current?.focus();
                    }}
                    aria-label='Clear search'
                    className='-mr-1.5 grid h-8 w-8 place-items-center rounded-md text-ink-subtle hover:bg-line-soft hover:text-ink'
                >
                    <X className='h-4 w-4' aria-hidden='true' />
                </button>
            ) : (
                <kbd className='hidden rounded-md border border-line px-[7px] py-0.5 font-sans text-xs text-ink-subtle sm:inline'>
                    /
                </kbd>
            )}
        </label>
    );
};

export default SearchBox;
