import { format, isSameYear } from 'date-fns';

type DateLike = Date | string | number | null | undefined;

const toDate = (value: DateLike) => (value ? new Date(value) : null);

/** Short relative time for lists: "just now", "5m ago", "2h ago", "3d ago", "2w ago", then "Nov 3". */
export const timeAgo = (value: DateLike, now = new Date()) => {
    const date = toDate(value);
    if (!date) return '';
    const minutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return `${weeks}w ago`;
    return shortDate(date, now);
};

/** "Dec 1", or "Dec 1, 2025" outside the current year. */
export const shortDate = (value: DateLike, now = new Date()) => {
    const date = toDate(value);
    if (!date) return '';
    return isSameYear(date, now)
        ? format(date, 'MMM d')
        : format(date, 'MMM d, yyyy');
};

/** "Dec 1, 2026". */
export const longDate = (value: DateLike) => {
    const date = toDate(value);
    return date ? format(date, 'MMM d, yyyy') : '';
};

export const plural = (count: number, one: string, many = `${one}s`) =>
    `${count} ${count === 1 ? one : many}`;

/** "today", "yesterday", then "Dec 9". */
export const dayLabel = (value: DateLike, now = new Date()) => {
    const date = toDate(value);
    if (!date) return '';
    const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const days = Math.round((startOf(now) - startOf(date)) / 86400000);
    if (days <= 0) return 'today';
    if (days === 1) return 'yesterday';
    return shortDate(date, now);
};
