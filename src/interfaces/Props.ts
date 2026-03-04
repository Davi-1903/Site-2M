import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { Link } from './Objects';

export interface LinkProps {
    children: ReactNode;
    href: string;
    target: '_blank' | '_parent' | '_self' | '_top';
    className?: string;
}

export interface MenuMobileProps {
    links: Link[];
    isClose: boolean;
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

export interface MenuDeskProps {
    links: Link[];
}

export interface MenuButtonProps {
    isMenuOpen: boolean;
    isClose: boolean;
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
    setClose: Dispatch<SetStateAction<boolean>>;
}
