import type { PresentationProps } from '@/interfaces/Props';

const Presentation = ({ title, date, description, image }: PresentationProps) => {
    return (
        <article className='relative basis-md'>
            <span className='absolute -top-11.5 left-1/2 -translate-x-1/2 bg-linear-[90deg,transparent,var(--color-secundary-100)_20%,var(--color-secundary-100)_80%,transparent] px-12 font-primary font-bold text-primary-100'>
                {date}
            </span>
            <h2 className='mb-4 text-center font-primary text-2xl font-bold text-primary-100'>{title}</h2>
            <img
                src={image}
                alt={`Apresentação ${title}`}
                className='aspect-4/3 w-full rounded-2xl bg-orange-600 object-cover'
            />
            <p className='mt-4 text-justify indent-12 font-secundary text-lg/relaxed text-primary-100'>{description}</p>
        </article>
    );
};

export default Presentation;
