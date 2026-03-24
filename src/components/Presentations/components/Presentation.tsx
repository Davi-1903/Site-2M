import type { PresentationProps } from '@/interfaces/Props';

const Presentation = ({ title, date, description, image }: PresentationProps) => {
    return (
        <article className='relative basis-md bg-green-600'>
            <span className='absolute -top-11.5 left-1/2 -translate-x-1/2 bg-secundary-100 px-2 font-primary font-bold text-primary-100'>
                {date}
            </span>
            <h2 className='mb-4 text-center font-primary text-2xl font-bold text-primary-100'>{title}</h2>
            <img
                src={image}
                alt={`Apresentação ${title}`}
                className='aspect-4/3 w-full bg-orange-600'
            />
            <p className='font-secundary text-lg/relaxed text-balance text-primary-100'>{description}</p>
        </article>
    );
};

export default Presentation;
