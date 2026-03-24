import { memo, useEffect, useRef, useState } from 'react';
import Presentation from './components/Presentation';

const presentations = [
    {
        id: 1,
        title: 'Apresentação de Ginástica',
        date: '01/01/01',
        description:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum maxime facilis voluptatibus vitae nostrum aliquid accusamus voluptate explicabo nemo ipsum.',
        image: '...',
    },
    {
        id: 2,
        title: 'O silêncio que grita',
        date: '02/09/2024',
        description:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum maxime facilis voluptatibus vitae nostrum aliquid accusamus voluptate explicabo nemo ipsum.',
        image: '...',
    },
    {
        id: 3,
        title: 'Apresentação de Dança',
        date: '03/03/03',
        description:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum maxime facilis voluptatibus vitae nostrum aliquid accusamus voluptate explicabo nemo ipsum.',
        image: '...',
    },
];

const Presentations = () => {
    const [scroll, setScroll] = useState(-window.innerWidth);
    const presentationRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!presentationRef.current) return;

            const newScroll = Math.min(
                window.innerWidth,
                Math.max(
                    -window.innerWidth,
                    window.scrollY - (presentationRef.current.offsetTop - window.innerHeight) - window.innerWidth,
                ),
            );
            setScroll(newScroll);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.addEventListener('scroll', handleScroll);
    }, []);

    return (
        <section
            ref={presentationRef}
            id='apresentacoes'
            className='relative h-[calc(100vh+150vw)] overflow-x-clip bg-secundary-100'
        >
            <div
                className='sticky top-0 h-screen w-[200vw] px-16 py-32 transition-transform ease-[cubic-bezier(0.6,0.7.0,0.6,1)]'
                style={{
                    transform: `translateX(${-scroll}px)`,
                }}
            >
                <hr
                    // className='h-0.5 bg-primary-100 transition-all ease-[cubic-bezier(0.6,0.7.0,0.6,1)]'
                    className='border border-primary-100'
                />
                <div className='mt-8 flex h-[calc(100%-2rem)] w-full justify-evenly gap-16 bg-blue-600'>
                    {presentations.map(presentation => (
                        <Presentation
                            key={presentation.id}
                            {...presentation}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default memo(Presentations);
