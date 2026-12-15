const getUserInitials = (userName?: string | null) =>
    (userName ?? '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

export default getUserInitials;
