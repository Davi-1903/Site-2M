import { useEffect, useRef } from 'react';
import { animate, splitText, stagger } from 'animejs';
import Parallax from './components/Parallax';

const Welcome = () => {
    const textRef = useRef(null);

    useEffect(() => {
        if (!textRef.current) return;

        const split = splitText(textRef.current, {
            chars: true,
        });
        const { chars } = split;

        animate(chars, {
            y: [{ to: ['100%', '0'] }],
            opacity: [0, 1],
            duration: 750,
            ease: 'out(3)',
            delay: stagger(100),
        });

        return () => {
            split.revert();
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
