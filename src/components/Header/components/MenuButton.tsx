import type { MenuButtonProps } from '@/interfaces/Props';
import clsx from 'clsx';

const MenuButton = ({ isMenuOpen, isClose, setMenuOpen, setClose }: MenuButtonProps) => {
    const toggleMenu = () => {
        if (!isMenuOpen) setMenuOpen(true);
        else setClose(true);
    };

    return (
        <button
            className='relative block aspect-square h-8 cursor-pointer sm:hidden'
            onClick={toggleMenu}
            aria-label='Abrir e fechar o menu'
        >
            <div
                className={clsx(
                    'absolute h-1/10 w-4/5 rounded-full bg-primary-100 transition-all duration-500',
                    isMenuOpen && !isClose ? 'top-1/2 left-1/2 -translate-1/2 rotate-225' : 'top-3/10 left-1/10',
                )}
            ></div>
            <div
                className={clsx(
                    'absolute h-1/10 w-3/5 rounded-full bg-primary-100 transition-all duration-500',
                    isMenuOpen && !isClose
                        ? 'right-1/2 bottom-1/2 w-4/5 translate-1/2 -rotate-225'
                        : 'right-1/10 bottom-3/10 w-3/5',
                )}
            ></div>
        </button>
    );
};

export default MenuButton;
