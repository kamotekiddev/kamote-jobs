import { Bookmark, FileText, LayoutGrid, Plus, Search } from 'lucide-react';
import type { NavItem } from './navItems';

const icons = {
    search: Search,
    saved: Bookmark,
    applications: FileText,
    dashboard: LayoutGrid,
    post: Plus,
    posts: FileText,
};

type Props = { name: NavItem['icon']; active?: boolean; className?: string };

const NavIcon = ({ name, active, className }: Props) => {
    const Icon = icons[name];
    return (
        <Icon
            aria-hidden='true'
            className={className}
            strokeWidth={2.2}
            fill={active && name === 'saved' ? 'currentColor' : 'none'}
        />
    );
};

export default NavIcon;
