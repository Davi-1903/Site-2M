import type { ContactProps } from '@/interfaces/Props';

const Contact = ({ name, description, link, icon }: ContactProps) => {
    return (
        <article className='flex-1 bg-orange-600 p-4'>
            <h2 className='mb-4 font-primary text-2xl font-bold text-primary-100 lg:text-3xl'>{name}</h2>
            <p className='font-secundary text-base text-primary-100 lg:text-lg'>{description}</p>
            <a
                href={link}
                target='_blank'
                rel='noopener noreferrer'
            >
                <button className='mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg bg-primary-100 px-6 py-2'>
                    {icon}
                </button>
            </a>
        </article>
    );
};

export default Contact;
