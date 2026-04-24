import type { ShirtProps } from '@/interfaces/Props';

const Shirt = ({ name, image, description }: ShirtProps) => {
    return (
        <article className='flex break-inside-avoid flex-wrap justify-center rounded-4xl border-2 border-primary-100 bg-secundary-100 not-last:mb-8 lg:not-last:mb-16'>
            <div className='mx-auto p-6'>
                <img
                    src={image.url}
                    alt={image.name}
                    className='aspect-square w-70 rounded-2xl'
                />
            </div>
            <div className='m-6 flex-1 basis-60 lg:m-8'>
                <h3 className='font-primary text-2xl font-bold text-pretty text-primary-100 lg:text-2xl'>{name}</h3>
                <hr className='my-2 border border-primary-100' />
                <p className='font-secundary text-lg text-balance text-primary-100 md:text-xl'>{description}</p>
            </div>
        </article>
    );
};

export default Shirt;
