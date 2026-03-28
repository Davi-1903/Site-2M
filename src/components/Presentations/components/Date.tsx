import type { DateProps } from '@/interfaces/Props';
import { animate, JSAnimation, splitText, stagger } from 'animejs';
import { memo, useEffect, useRef } from 'react';

const Date = ({ date, animation }: DateProps) => {
    const dateRef = useRef(null);
    const animationRef = useRef<JSAnimation | null>(null);

    useEffect(() => {
        if (!animationRef.current) return;
        if (animation) animationRef.current.play();
    }, [animation]);

    useEffect(() => {
        if (!dateRef.current) return;

        const split = splitText(dateRef.current, { chars: true });

        animationRef.current = animate(split.chars, {
            y: { to: ['100%', '0'] },
            opacity: [0, 1],
            duration: 750,
            ease: 'inOutBack(2)',
            delay: stagger(50, { start: 0, from: 'center' }),
            autoplay: false,
        });

        return () => {
            split.revert();
        };
    }, []);

    return (
        <span
            ref={dateRef}
            className='absolute -top-11.25 left-1/2 -translate-x-1/2 bg-linear-[90deg,transparent,var(--color-secundary-100)_20%,var(--color-secundary-100)_80%,transparent] px-12 font-primary font-bold text-nowrap text-primary-100'
        >
            {date}
        </span>
    );
};

export default memo(Date);
