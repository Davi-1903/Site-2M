import type { Link as LinkType } from '@/interfaces/Objects';
import Link from './Link';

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

const MenuDesk = () => {
    return (
        <nav className='hidden sm:block'>
            <ul className='flex gap-6'>
                {links.map(link => (
                    <li key={link.id}>
                        <Link
                            href={link.url}
                            target={link.target}
                            className='font-secundary text-base font-semibold text-primary md:text-lg'
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default MenuDesk;
