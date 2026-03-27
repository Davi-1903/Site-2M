import { memo, useEffect, useRef, useState } from 'react';
import Presentation from './components/Presentation';
import Peca from '@/assets/presentations/peca.webp';
import Danca from '@/assets/presentations/danca.webp';

const presentations = [
    {
        id: 1,
        title: 'Apresentação de Ginástica',
        date: '01/01/01',
        description: [
            <p>
                A nossa primeira apresentação no <strong>IFRN</strong> foi no <strong>1º ano</strong>, quando no
                festival de ginástica e dança fizemos apresentações de ginástica sobre filmes. Tivemos piratas com{' '}
                <strong>Piratas do Caribe</strong>, dançarinos a cantores com <strong>Sing</strong> e princesas e gênios
                com <strong>Aladin</strong>.
            </p>,
        ],
        image: '...',
    },
    {
        id: 2,
        title: 'Peça de teatro',
        date: '02/09/2024',
        description: [
            <p>
                No nosso <strong>2º ano</strong> criamos uma peça do absoluto <strong>0</strong>, desde roteiro, locação
                e figurino. A nossa peça se chama <strong>O silêncio de Grita</strong>, uma peça para a conscientização
                acerca da violência contra a mulher e combater ditados como "Em briga de marido e mulher não se mete a
                colher"...
            </p>,
        ],
        image: Peca,
    },
    {
        id: 3,
        title: 'Apresentação de Dança',
        date: '18/02/2025',
        description: [
            <p>
                Ainda no nosso <strong>2º ano</strong> tivemos uma apresentação de dança. Tínhamos que representar
                ritmos brasileiros, escolhemos <strong>Funk</strong>, <strong>Carimbó</strong> e{' '}
                <strong>Quadrilha</strong>. Depois de muito ensaio e o dobro de dor de cabeça, nos apresentamos e
                concluimos assim nossas apresentações no <strong>IFRN</strong>.
            </p>,
        ],
        image: Danca,
    },
];

const Presentations = () => {
    const [scroll, setScroll] = useState(-window.innerWidth);
    const presentationRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!presentationRef.current) return;

            const newScroll =
                window.scrollY - (presentationRef.current.offsetTop - window.innerHeight) - window.innerWidth;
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
                    className='h-0.5 w-0 bg-linear-to-r from-transparent to-primary-100 to-15% transition-all ease-[cubic-bezier(0.6,0.7,0.6,1)]'
                    style={{
                        width: `${Math.max(0, scroll + window.innerWidth / 2)}px`,
                    }}
                />
                <div className='mt-8 flex h-[calc(100%-2rem)] w-full justify-evenly gap-16'>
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
