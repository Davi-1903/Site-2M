import { IconBrandInstagram, IconBrandTiktok } from '@tabler/icons-react';

const Contacts = () => {
    const contacts = [
        {
            id: 1,
            name: 'Banquinho',
            description:
                'Acesse o Banquinho e tenha acesso a resumos completos, códigos-fonte, anotações e materiais extras sobre as matérias técnicas do IFRN',
            link: 'https://github.com/livialop/Banquinho',
            label: 'Ir para o banquinho',
            icon: (
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width={24}
                    height={24}
                    viewBox='0 0 24 24'
                    fill='none'
                    strokeWidth={1.75}
                    className='icon icon-tabler icons-tabler-outline icon-tabler-picnic-table relative stroke-primary-100 transition-colors duration-300 group-hover:stroke-secundary-100'
                >
                    <path
                        stroke='none'
                        d='M0 0h24v24H0z'
                        fill='none'
                    />
                    <path d='M18 7 l2 13 m-14 -13 l-2 13 m-1 -13.25 h18 m-18 3 h18 m2 4 h-22' />
                </svg>
            ),
        },
        {
            id: 2,
            name: 'Instagram',
            description: 'Acompanhe-nos no Instagram para ficar por dentro de todas as novidades da 2M',
            link: 'https://www.instagram.com/infoweb.2023.1/',
            label: 'Ir para o Instagram da turma',
            icon: (
                <IconBrandInstagram
                    size={24}
                    className='relative stroke-primary-100 transition-colors duration-300 group-hover:stroke-secundary-100'
                />
            ),
        },
        {
            id: 3,
            name: 'TikTok',
            description: 'Acompanhe-nos no TikTok para ficar por dentro de todas as novidades da 2M',
            link: 'https://www.tiktok.com/@infoweb2023.2',
            label: 'Ir para o TikTok da turma',
            icon: (
                <IconBrandTiktok
                    size={24}
                    className='relative stroke-primary-100 transition-colors duration-300 group-hover:stroke-secundary-100'
                />
            ),
        },
    ];

    return (
        <div className='col-span-2 col-start-1'>
            <ul className='flex w-fit justify-between gap-6 not-sm:mx-auto sm:w-full'>
                {contacts.map(contact => (
                    <li>
                        <a
                            key={contact.id}
                            href={contact.link}
                            target='_blank'
                        >
                            <button
                                className='group relative cursor-pointer rounded-xl border-2 border-primary-100 p-2 transition-colors duration-300 hover:bg-primary-100'
                                aria-label={contact.label}
                            >
                                {contact.icon}
                            </button>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Contacts;
