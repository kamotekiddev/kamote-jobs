'use client';

import { useSession } from 'next-auth/react';
import { SearchX } from 'lucide-react';
import { useFetchJobPosts } from '@/hooks/useJobPosts';
import { JobPostListItem } from '@/types/jobPost';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
import JobRow from '@/components/JobRow';
import SearchBox from '@/components/SearchBox';
import { Button } from '@/components/ui/button';
import useSearchTextStore from '@/hooks/useSearchText';
import useDebounce from '@/hooks/useDebounce';
import { plural } from '@/lib/format';

type Props = {
    initialJobListItems?: JobPostListItem[];
};

const JobList = ({ initialJobListItems = [] }: Props) => {
    const { data: session } = useSession();
    const { searchQuery, clearSearchQuery } = useSearchTextStore();
    const debouncedSearchText = useDebounce(searchQuery, 200);
    const query = debouncedSearchText.trim();

    const { data: jobs = [], isLoading } = useFetchJobPosts({
        initialData: initialJobListItems,
        searchQuery: query,
    });

    const summary = query
        ? `${plural(jobs.length, 'result')} for “${query}”`
        : `${plural(jobs.length, 'open job')} · newest first`;

    return (
        <section className='flex min-w-0 flex-col gap-3 sm:gap-4'>
            <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
                <h1 className='text-title-sm font-bold sm:text-title-lg'>
                    Find your next job
                </h1>
                <span className='hidden text-sm text-ink-subtle sm:inline'>
                    {!isLoading && summary}
                </span>
            </div>
            <SearchBox />
            {isLoading ? (
                <Loading rows={4} />
            ) : jobs.length === 0 ? (
                <EmptyState
                    icon={<SearchX className='h-5 w-5' aria-hidden='true' />}
                    title={
                        query
                            ? `No open jobs match “${query}”.`
                            : 'No open jobs right now.'
                    }
                    description={
                        query
                            ? 'Try a shorter or broader job title.'
                            : 'New jobs show up here as soon as they are posted.'
                    }
                    action={
                        query ? (
                            <Button variant='outline' size='md' onClick={clearSearchQuery}>
                                Clear search
                            </Button>
                        ) : undefined
                    }
                />
            ) : (
                <div className='flex flex-col gap-2.5'>
                    {jobs.map((job) => (
                        <JobRow
                            key={job.id}
                            jobPost={job}
                            isSaved={job.savedByUserIds.includes(
                                session?.user.id
                            )}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default JobList;
