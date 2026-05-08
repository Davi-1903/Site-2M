import { IconBrandGithub, IconBrandInstagram, IconBrandTiktok } from '@tabler/icons-react';
import Contact from './components/Contact';

const Contacts = () => {
    const contacts = [
        {
            id: 1,
            name: 'Instagram',
            description: 'Nos acompanhe no Instagram para ficar por dentro de todas as novidade da 2M',
            link: '...',
            icon: <IconBrandInstagram className='h-[28pt] w-[28pt] stroke-secundary-100' />,
        },
        {
            id: 2,
            name: 'Tiktok',
            description: 'Nos acompanhe no Tiktok para ficar por dentro de todas as novidade da 2M',
            link: '...',
            icon: <IconBrandTiktok className='h-[28pt] w-[28pt] stroke-secundary-100' />,
        },
        {
            id: 3,
            name: 'Banquinho',
            description:
                'Acesse o nosso Banquinho e tenha acesso a resumos, códigos e muito mais sobre as matérias técnicas do IFRN',
            link: '...',
            icon: <IconBrandGithub className='h-[28pt] w-[28pt] stroke-secundary-100' />,
        },
    ];

    return (
        <section
            id='contatos'
            className='flex min-h-screen flex-col bg-secundary-100 px-8 py-16 md:px-24 md:py-24'
        >
            <h1 className='mb-12 block text-center font-primary text-4xl font-bold text-primary-100 lg:hidden'>
                Contatos
            </h1>
            <div className='flex flex-1 items-center gap-16 bg-green-600'>
                {contacts.map(contact => (
                    <Contact
                        key={contact.id}
                        {...contact}
                    />
                ))}
            </div>
        </section>
    );
};

export default Contacts;
