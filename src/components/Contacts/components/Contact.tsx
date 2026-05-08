import type { ContactProps } from '@/interfaces/Props';

const Contact = ({ name, description, link, icon }: ContactProps) => {
    return (
        <article className='flex h-full flex-1 flex-col rounded-4xl border-2 border-primary-100 bg-secundary-100 p-6 lg:row-start-2'>
            <h2 className='font-primary text-3xl font-bold text-primary-100 lg:text-4xl'>{name}</h2>
            <hr className='my-4 w-full border border-primary-100 md:w-4/5' />
            <p className='flex-1 text-justify font-secundary text-base text-primary-100 md:text-left lg:text-xl'>
                {description}
            </p>
            <a
                href={link}
                target='_blank'
                rel='noopener noreferrer'
                className='cursor-pointer'
            >
                <button className='mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg bg-primary-100 px-6 py-2 transition-all duration-200 hover:bg-primary-50'>
                    {icon}
                </button>
            </a>
        </article>
    );
};

export default Contact;
