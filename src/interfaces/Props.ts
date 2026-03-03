import type { Dispatch, ReactNode, SetStateAction } from 'react';

export interface LinkProps {
    children: ReactNode;
    href: string;
    target: '_blank' | '_parent' | '_self' | '_top';
    className?: string;
}

export interface MenuMobileProps {
    isClose: boolean;
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

export interface MenuButtonProps {
    isMenuOpen: boolean;
    isClose: boolean;
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
    setClose: Dispatch<SetStateAction<boolean>>;
}
