import { useEffect, useRef, useState } from 'react';
import type { ShirtProps } from '@/interfaces/Props';
import clsx from 'clsx';

const Shirt = ({ name, image, year, description }: ShirtProps) => {
    const [emerge, setEmerge] = useState(false);
    const shirtRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(
                entry => {
                    if (entry.isIntersecting) {
                        setEmerge(true);
                        observer.unobserve(entry.target);
                    }
                },
                {
                    threshold: 0.5,
                },
            );
        });

        if (shirtRef.current) observer.observe(shirtRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <article
            ref={shirtRef}
            className={clsx(
                'flex flex-1 basis-sm break-inside-avoid flex-wrap gap-4 rounded-4xl border-2 border-primary-100 bg-secundary-100 p-3 opacity-0 lg:p-4',
                emerge && 'animate-translate-up',
            )}
        >
            <div className='relative mx-auto w-70 self-start'>
                <img
                    src={image.url}
                    alt={image.name}
                    className='inverted aspect-square rounded-2xl object-cover'
                />
                <span className='absolute right-2 bottom-0 font-primary text-2xl font-bold text-primary-100'>
                    {year}
                </span>
            </div>
            <div className='flex-1 basis-60'>
                <h3 className='font-secundary text-2xl font-bold text-pretty text-primary-100 lg:text-2xl'>{name}</h3>
                <hr className='my-2 border border-primary-100' />
                <p className='text-justify font-secundary text-lg text-primary-100 md:text-xl md:text-balance'>
                    {description}
                </p>
            </div>
        </article>
    );
};

export default Shirt;
