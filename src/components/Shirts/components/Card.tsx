import type { ShirtProps } from '@/interfaces/Props';

const Shirt = ({ name, image, description }: ShirtProps) => {
    return (
        <article className='flex break-inside-avoid flex-col rounded-4xl border-2 border-primary-100 bg-secundary-100 not-last:mb-16'>
            <div className='mx-auto'>
                <img
                    src={image.url}
                    alt={image.name}
                    className='aspect-square w-75 -translate-y-1/6 rounded-2xl border-2 border-primary-100 object-cover'
                />
            </div>
            <div className='mx-8 mb-8 flex-1'>
                <h3 className='font-primary text-2xl font-bold text-pretty text-primary-100 lg:text-3xl'>{name}</h3>
                <hr className='my-2 border border-primary-100' />
                <p className='font-secundary text-xl text-balance text-primary-100'>{description}</p>
            </div>
        </article>
    );
};

export default Shirt;
