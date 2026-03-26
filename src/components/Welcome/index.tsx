import { useEffect, useRef } from 'react';
import { splitText, stagger, createTimeline, Timeline } from 'animejs';
import type { WelcomeProps } from '@/interfaces/Props';
import Parallax from './components/Parallax';

const Welcome = ({ loadingEnd }: WelcomeProps) => {
    const animationRef = useRef<Timeline | null>(null);
    const textRef = useRef(null);

    useEffect(() => {
        if (loadingEnd) animationRef.current?.play();
    }, [loadingEnd]);

    useEffect(() => {
        if (!textRef.current) return;

        const split = splitText(textRef.current, { chars: true });

        animationRef.current = createTimeline({ autoplay: false }).add(
            split.chars,
            {
                y: [{ to: ['100%', '0'] }],
                opacity: [0, 1],
                duration: 1250,
                ease: 'inOutBack(3)',
            },
            stagger(75, { start: 0, from: 'center' }),
        );

        return () => {
            split.revert();
            animationRef.current?.cancel();
        };
    }, []);

    return (
        <section
            id='boas-vindas'
            className='relative -z-1 grid min-h-screen place-items-center'
        >
            <Parallax />
            <h1
                ref={textRef}
                className='font-primary text-5xl font-bold text-primary-100 md:text-7xl'
            >
                InfoWeb 2M
            </h1>
        </section>
    );
};

export default Welcome;
