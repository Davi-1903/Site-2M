import type { Dispatch, JSX, ReactNode, SetStateAction } from 'react';
import type { Link } from './Objects';

export interface AppProps {
    loadingEnd: boolean;
}

export interface HeaderProps {
    loadingEnd: boolean;
}

export interface WelcomeProps {
    loadingEnd: boolean;
}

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
    setClose: Dispatch<SetStateAction<boolean>>;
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

export interface ArticleProps {
    id: number;
    title: string;
    descriptions: JSX.Element[];
    image: string;
}

export interface PresentationProps {
    title: string;
    date: string;
    descriptions: ReactNode[];
    image: string;
}

export interface DateProps {
    date: string;
    animation: boolean;
}

export interface LoadingProps {
    isReady: boolean;
    setLoadingEnd: Dispatch<SetStateAction<boolean>>;
}

export interface ShirtProps {
    id: number;
    name: string;
    image: { name: string; url: string };
    year: string;
    description: string;
}

export interface ContactProps {
    id: number;
    name: string;
    description: string;
    link: string;
    icon: ReactNode;
}
