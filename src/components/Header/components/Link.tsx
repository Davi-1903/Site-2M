import { useEffect, useRef } from 'react';
import { createTimeline, splitText, stagger, Timeline } from 'animejs';
import type { LinkProps } from '@/interfaces/Props';

const Link = ({ children, href, className, target }: LinkProps) => {
    const textRef = useRef(null);
    const animateRef = useRef<Timeline | null>(null);

    const handleMouseEnter = () => {
        if (!animateRef.current) return;
        animateRef.current.restart();
    };

    const handleMouseLeave = () => {
        if (!animateRef.current) return;
        animateRef.current.reverse();
    };

    useEffect(() => {
        if (!textRef.current) return;

        const { chars } = splitText(textRef.current, { chars: { wrap: 'clip', clone: 'bottom' } });
        const totalDuration = 350;

        animateRef.current = createTimeline({ autoplay: false }).add(
            chars,
            {
                y: '-100%',
                duration: totalDuration,
                ease: 'inOut(5)',
            },
            stagger(totalDuration / chars.length, { from: 'first' }),
        );

        return () => {
            animateRef.current?.cancel();
        };
    }, []);

    return (
        <a
            href={href}
            target={target}
            className={className}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <span
                ref={textRef}
                className='inline-block'
            >
                {children}
            </span>
        </a>
    );
};

export default Link;
