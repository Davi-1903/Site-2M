import { cloneElement, useEffect, useRef, useState } from 'react';
import { createTimeline, splitText, stagger, type Timeline } from 'animejs';
import type { ArticleProps } from '@/interfaces/Props';
import clsx from 'clsx';

const Article = ({ title, descriptions, image }: ArticleProps) => {
    const [animation, setAnimation] = useState(false);
    const animationRef = useRef<Timeline | null>(null);
    const articleRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        if (!titleRef.current) return;

        const split = splitText(titleRef.current, { chars: { wrap: 'clip' } });
        const observer = new IntersectionObserver(
            entries =>
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setAnimation(true);
                        animationRef.current?.play();
                        observer.unobserve(entry.target);
                    }
                }),
            { threshold: 0.2 },
        );

        animationRef.current = createTimeline({ autoplay: false })
            .add(split.chars, {
                y: '100%',
                duration: 0,
                opacity: 0,
            })
            .add(
                split.chars,
                {
                    y: [{ to: ['100%', '0'] }],
                    opacity: [0, 1],
                    duration: 1000,
                    ease: 'inOutExpo',
                    delay: 500,
                },
                stagger(25, { start: 0 }),
            );

        if (articleRef.current) observer.observe(articleRef.current);
        return () => {
            observer.disconnect();
            split.revert();
            animationRef.current?.pause();
            animationRef.current = null;
        };
    }, []);

    return (
        <article
            ref={articleRef}
            className='group mx-auto flex max-w-640 flex-wrap items-center justify-center gap-4 not-last:mb-24 odd:flex-row-reverse md:gap-16 not-last:md:mb-36'
        >
            <div
                className={clsx(
                    'flex-1 basis-sm opacity-0',
                    animation && 'group-odd:animate-translate-right group-even:animate-translate-left',
                )}
            >
                <h2
                    ref={titleRef}
                    className='mb-1 font-primary text-3xl font-bold text-primary-100 md:text-5xl'
                >
                    {title}
                </h2>
                <hr
                    className={clsx(
                        'mb-4 border border-primary-100 transition-all delay-1000 duration-1000 ease-in-out',
                        animation ? 'w-full' : 'w-0',
                    )}
                />
                {descriptions.map((description, idx) =>
                    cloneElement(description, {
                        key: idx,
                        className:
                            'text-justify indent-12 font-secundary text-lg text-primary-100 not-last:mb-2 md:text-xl',
                    }),
                )}
            </div>
            <div
                className={clsx(
                    'flex-1 basis-sm opacity-0',
                    animation && 'group-odd:animate-translate-left group-even:animate-translate-right',
                )}
            >
                <img
                    src={image}
                    alt={title}
                    className='mx-auto aspect-square w-full max-w-xl rounded-2xl object-cover'
                />
            </div>
        </article>
    );
};

export default Article;
