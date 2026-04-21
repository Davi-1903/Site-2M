import type { ShirtProps } from '@/interfaces/Props';

const Shirt = ({ name, image, description }: ShirtProps) => {
    return (
        <article className='flex h-80 flex-col bg-blue-600 not-last:mb-24 lg:flex-row lg:odd:flex-row-reverse'>
            <div className='relative mx-auto aspect-square h-full not-lg:w-40 not-lg:-translate-y-1/4'>
                <img
                    src={image.url}
                    alt={image.name}
                    className='absolute aspect-square h-full rounded-2xl bg-green-600'
                />
            </div>
            <div className='flex-1 bg-purple-600 lg:m-8'>
                <h3 className='font-primary text-3xl font-bold text-primary-100'>{name}</h3>
                <p className='text-primary-100'>{description}</p>
            </div>
        </article>
    );
};

export default Shirt;
