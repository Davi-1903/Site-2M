import type { MenuMobileProps } from '@/interfaces/Props';
import clsx from 'clsx';

const MenuMobile = ({ links, isClose, setMenuOpen, setClose }: MenuMobileProps) => {
    const handleAnimationEnd = () => {
        if (isClose) setMenuOpen(false);
    };

    return (
        <div
            className={clsx(
                'fixed inset-0 h-screen bg-secundary-100 opacity-0',
                isClose ? 'animate-fade-out' : 'animate-fade-in',
            )}
            onAnimationEnd={handleAnimationEnd}
        >
            <nav className='mt-16 h-full p-4'>
                <ul className='flex flex-col gap-4'>
                    {links.map(link => (
                        <li key={link.id}>
                            <a
                                href={link.url}
                                target={link.target}
                                className='block cursor-pointer overflow-hidden rounded-md px-4 py-2 font-primary text-3xl font-semibold text-ellipsis text-primary-100 transition-colors duration-100 hover:bg-primary-100/15'
                                onClick={() => setClose(true)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default MenuMobile;
