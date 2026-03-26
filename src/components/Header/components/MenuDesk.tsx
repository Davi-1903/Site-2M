import type { MenuDeskProps } from '@/interfaces/Props';
import Link from './Link';

const MenuDesk = ({ links }: MenuDeskProps) => {
    return (
        <nav className='hidden sm:block'>
            <ul className='flex gap-6'>
                {links.map(link => (
                    <li key={link.id}>
                        <Link
                            href={link.url}
                            target={link.target}
                            className='cursor-pointer font-secundary text-base font-semibold text-primary-100 md:text-lg'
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
