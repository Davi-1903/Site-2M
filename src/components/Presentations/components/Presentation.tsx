import { useEffect, useRef, useState } from 'react';
import type { PresentationProps } from '@/interfaces/Props';
import Date from './Date';
import clsx from 'clsx';

const Presentation = ({ title, date, descriptions, image }: PresentationProps) => {
    const articleRef = useRef<HTMLDivElement | null>(null);
    const [animation, setAnimation] = useState(false);

    useEffect(() => {
        if (!articleRef.current) return;

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setAnimation(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.8 },
        );

        observer.observe(articleRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <article
            ref={articleRef}
            className='relative basis-md'
        >
            <Date
                date={date}
                animation={animation}
            />
            <h2
                className={clsx(
                    'mb-4 text-center font-primary text-2xl font-bold text-primary-100 transition-all duration-750 ease-out',
                    animation ? 'translate-y-0 opacity-100' : 'translate-y-25 opacity-0',
                )}
            >
                {title}
            </h2>
            <img
                src={image}
                alt={`Apresentação ${title}`}
                className={clsx(
                    'aspect-4/3 w-full rounded-2xl object-cover transition-all duration-750 ease-out',
                    animation ? 'translate-y-0 opacity-100' : 'translate-y-25 opacity-0',
                )}
            />
            <div
                className={clsx(
                    'mt-2 text-justify indent-12 font-secundary text-lg text-primary-100 transition-all duration-750 ease-out',
                    animation ? 'translate-y-0 opacity-100' : 'translate-y-25 opacity-0',
                )}
            >
                {descriptions.map((description, idx) => (
                    <p key={idx}>{description}</p>
                ))}
            </div>
        </article>
    );
};

export default Presentation;
