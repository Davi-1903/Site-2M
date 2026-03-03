import type { Link as LinkType } from '@/interfaces/Objects';
import type { MenuMobileProps } from '@/interfaces/Props';
import clsx from 'clsx';

const links: LinkType[] = [
    {
        id: 1,
        name: 'Sobre',
        url: '#sobre',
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
        name: 'Ternos',
        url: '#ternos',
        target: '_self',
    },
    {
        id: 4,
        name: 'Alunos',
        url: '#alunos',
        target: '_self',
    },
];

const MenuMobile = ({ isClose, setMenuOpen }: MenuMobileProps) => {
    const handleAnimationEnd = () => {
        if (isClose) setMenuOpen(false);
    };

    return (
        <div
            className={clsx(
                'fixed inset-0 h-screen bg-secundary/25 opacity-0 backdrop-blur-lg',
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
                                className='block overflow-hidden rounded-md px-4 py-2 font-primary text-3xl font-semibold text-ellipsis text-primary transition-colors duration-100 hover:bg-primary/15'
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
