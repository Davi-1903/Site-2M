import { useEffect, useRef } from 'react';
import { splitText, stagger, createTimeline, Timeline } from 'animejs';
import type { WelcomeProps } from '@/interfaces/Props';
import Parallax from './components/Parallax';

const Welcome = ({ loadingEnd }: WelcomeProps) => {
    const animationRef = useRef<Timeline | null>(null);
    const textRef = useRef(null);

    useEffect(() => {
        animationRef.current?.play();
    }, [loadingEnd]);

    useEffect(() => {
        if (!textRef.current) return;

        const split = splitText(textRef.current, {
            chars: true,
        });
        const { chars } = split;

        animationRef.current = createTimeline({ autoplay: false }).add(chars, {
            y: [{ to: ['100%', '0'] }],
            opacity: [0, 1],
            duration: 750,
            ease: 'out(3)',
            delay: stagger(100),
        });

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
                className='font-primary text-5xl font-bold text-primary md:text-7xl'
            >
                InfoWeb 2M
            </h1>
        </section>
    );
};

export default Welcome;
