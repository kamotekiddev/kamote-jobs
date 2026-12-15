// Company tiles show initials on a color picked from the name, so the same
// company always gets the same tile. The app stores no logos.
const TILE_COLORS = [
    '#1D5FD1',
    '#B54708',
    '#067647',
    '#6941C6',
    '#0E7090',
    '#C11574',
    '#475467',
];

export const companyTileColor = (name = '') => {
    let hash = 0;
    for (const char of name.trim().toLowerCase())
        hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return TILE_COLORS[hash % TILE_COLORS.length];
};

export const companyInitials = (name = '') =>
    name
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('') || '?';
