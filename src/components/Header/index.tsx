import { useEffect, useRef, useState } from 'react';
import MenuButton from './components/MenuButton';
import MenuDesk from './components/MenuDesk';
import Logo from '../../../public/logo.svg';
import clsx from 'clsx';
import MenuMobile from './components/MenuMobile';

const Header = () => {
    const [isClose, setClose] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [opacity, setOpacity] = useState(0);
    const [drop, setDrop] = useState(true);
    const lastY = useRef(0);

    useEffect(() => {
        if (!isMenuOpen) setClose(false);
        document.body.style.overflowY = isMenuOpen ? 'hidden' : 'auto';
    }, [isMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;
            setDrop(scrolled < lastY.current);
            setOpacity(Math.max(0, Math.min(scrolled / window.innerHeight, 1)));
            lastY.current = scrolled;
        };

        const handleResize = () => {
            setMenuOpen(false);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <header
            className={clsx(
                'fixed z-1 flex h-16 w-full items-center justify-between px-6 transition-transform duration-250 sm:h-20 sm:px-8',
                drop ? 'translate-y-0' : '-translate-y-full',
            )}
            style={{
                backgroundColor: `hsl(from var(--secundary-color) h s l / ${opacity})`,
                borderBottom: `2px solid hsl(from var(--primary-color) h s l / ${opacity})`,
            }}
        >
            <img
                src={Logo}
                alt='Logo da turma'
                className='h-8 sm:h-12'
            />
            {isMenuOpen && (
                <MenuMobile
                    isClose={isClose}
                    setMenuOpen={setMenuOpen}
                />
            )}
            <MenuDesk />
            <MenuButton
                isMenuOpen={isMenuOpen}
                isClose={isClose}
                setMenuOpen={setMenuOpen}
                setClose={setClose}
            />
        </header>
    );
};

export default Header;
