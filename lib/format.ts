type DateLike = Date | string | number | null | undefined;

const toDate = (value: DateLike) => (value ? new Date(value) : null);

/**
 * Pasok's users are in the Philippines. Calendar dates are formatted in
 * Manila time so the server (UTC on Vercel) and the browser print the same
 * day, whatever time zone either one runs in.
 */
export const TIME_ZONE = 'Asia/Manila';

const dayMonth = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric' });
const dayMonthYear = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
});
const calendarParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
});

/** The Manila calendar day as a UTC midnight timestamp, for counting days. */
const manilaDay = (date: Date) => {
    const [y, m, d] = calendarParts.format(date).split('-').map(Number);
    return Date.UTC(y, m - 1, d);
};
const manilaYear = (date: Date) => new Date(manilaDay(date)).getUTCFullYear();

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
    return manilaYear(date) === manilaYear(now) ? dayMonth.format(date) : dayMonthYear.format(date);
};

/** "Dec 1, 2026". */
export const longDate = (value: DateLike) => {
    const date = toDate(value);
    return date ? dayMonthYear.format(date) : '';
};

export const plural = (count: number, one: string, many = `${one}s`) =>
    `${count} ${count === 1 ? one : many}`;

/** "today", "yesterday", then "Dec 9" (Manila calendar days). */
export const dayLabel = (value: DateLike, now = new Date()) => {
    const date = toDate(value);
    if (!date) return '';
    const days = Math.round((manilaDay(now) - manilaDay(date)) / 86400000);
    if (days <= 0) return 'today';
    if (days === 1) return 'yesterday';
    return shortDate(date, now);
};
