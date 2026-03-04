import { useEffect, useRef } from 'react';
import { createTimeline, splitText, stagger, Timeline } from 'animejs';
import type { LinkProps } from '@/interfaces/Props';

const Link = ({ children, href, className, target }: LinkProps) => {
    const textRef = useRef(null);
    const animateRef = useRef<Timeline | null>(null);

    const handlePointerEnter = () => {
        if (!animateRef.current) return;
        animateRef.current.play();
    };

    const handlePointerLeave = () => {
        if (!animateRef.current) return;
        animateRef.current.reverse();
    };

    useEffect(() => {
        if (!textRef.current) return;

        const { chars } = splitText(textRef.current, { chars: { wrap: 'clip', clone: 'bottom' } });

        animateRef.current = createTimeline({ autoplay: false }).add(
            chars,
            {
                y: '-100%',
                duration: 350,
                ease: 'inOut(5)',
            },
            stagger(15, { from: 'first' }),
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
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
        >
            <span
                ref={textRef}
                className='inline-block will-change-transform'
            >
                {children}
            </span>
        </a>
    );
};

export default Link;
