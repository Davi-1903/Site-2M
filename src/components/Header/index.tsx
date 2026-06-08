import { useEffect, useRef, useState } from 'react';
import { useTheme, getPrefersColorScheme } from '@/context/themeContext';
import type { Link } from '@/interfaces/Objects';
import type { HeaderProps } from '@/interfaces/Props';
import MenuButton from './components/MenuButton';
import MenuDesk from './components/MenuDesk';
import MenuMobile from './components/MenuMobile';
import LogoLight from '../../../public/logos/logo-header-light.svg';
import LogoDark from '../../../public/logos/logo-header-dark.svg';
import clsx from 'clsx';

const links: Link[] = [
    {
        id: 1,
        name: 'Sobre',
        url: '#about',
        target: '_self',
    },
    {
        id: 2,
        name: 'Apresentações',
        url: '#apresentacoes',
        target: '_self',
    },
    {
        id: 3,
        name: 'Camisas',
        url: '#camisas',
        target: '_self',
    },
    {
        id: 5,
        name: 'Contatos',
        url: '#contatos',
        target: '_self',
    },
];

const Header = ({ loadingEnd }: HeaderProps) => {
    const { theme } = useTheme();
    const [isClose, setClose] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [opacity, setOpacity] = useState(0);
    const [drop, setDrop] = useState(true);
    const lastY = useRef(0);

    const getLogoHeader = () => {
        if (theme === 'light') return LogoLight;
        if (theme === 'dark') return LogoDark;
        return getPrefersColorScheme() === 'dark' ? LogoDark : LogoLight;
    };

    useEffect(() => {
        if (!isMenuOpen) setClose(false);
        document.body.style.overflowY = isMenuOpen ? 'hidden' : 'auto';
    }, [isMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;
            setDrop(scrolled < lastY.current);
            lastY.current = scrolled;
        };

        const handleOpacity = () => {
            setOpacity(Math.max(0, Math.min(window.scrollY / window.innerHeight, 1)));
        };

        const handleKeydown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setClose(true);
            }
        };

        const handleResize = () => {
            setMenuOpen(false);
        };

        handleOpacity();
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleOpacity);
        window.addEventListener('resize', handleResize);
        window.addEventListener('keydown', handleKeydown);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('scroll', handleOpacity);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('keydown', handleKeydown);
        };
    }, []);

    return (
        <header
            className={clsx(
                'fixed z-1 w-full opacity-0 transition-transform duration-250',
                drop ? 'translate-y-0' : '-translate-y-full',
                loadingEnd && 'animate-translate-header',
            )}
            style={{
                backgroundColor: `hsl(from var(--secundary-color) h s l / ${opacity})`,
                borderBottom: `2px solid hsl(from var(--primary-color) h s l / ${opacity})`,
            }}
        >
            <div className='mx-auto flex h-16 w-full max-w-400 items-center justify-between px-6 sm:h-20 sm:px-8'>
                <a
                    href='#'
                    target='_self'
                    className='cursor-pointer'
                >
                    <img
                        src={getLogoHeader()}
                        alt='Logo da turma'
                        className='h-8 sm:h-12'
                    />
                </a>
                {isMenuOpen && (
                    <MenuMobile
                        links={links}
                        isClose={isClose}
                        setMenuOpen={setMenuOpen}
                        setClose={setClose}
                    />
                )}
                <MenuDesk links={links} />
                <MenuButton
                    isMenuOpen={isMenuOpen}
                    isClose={isClose}
                    setMenuOpen={setMenuOpen}
                    setClose={setClose}
                />
            </div>
        </header>
    );
};

export default Header;
