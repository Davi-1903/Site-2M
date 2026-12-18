import { memo, useEffect, useRef, useState } from 'react';
import Presentation from './components/Presentation';
import Ginastica from '@/assets/presentations/ginastica.webp';
import Peca from '@/assets/presentations/peca.webp';
import Danca from '@/assets/presentations/danca.webp';
import PecaHispanidad from '@/assets/presentations/peca-hispanidad.webp';
import DancaHispanidad from '@/assets/presentations/danca-hispanidad.webp';

const presentations = [
    {
        id: 1,
        title: 'Apresentação de Ginástica',
        date: '12/12/2023',
        descriptions: [
            <span>
                A nossa primeira apresentação no <strong>IFRN</strong> foi no <strong>1º ano</strong>, quando no
                festival de ginástica e dança fizemos apresentações de ginástica sobre filmes. Tivemos piratas com{' '}
                <strong>Piratas do Caribe</strong>, dançarinos a cantores com <strong>Sing</strong> e princesas e gênios
                com <strong>Aladin</strong>.
            </span>,
        ],
        image: Ginastica,
    },
    {
        id: 2,
        title: 'Peça de teatro',
        date: '02/09/2024',
        descriptions: [
            <span>
                No nosso <strong>2º ano</strong> criamos uma peça do absoluto <strong>0</strong>, desde roteiro, locação
                e figurino. A nossa peça se chama <strong>O silêncio de Grita</strong>, uma peça para a conscientização
                acerca da violência contra a mulher e combater ditados como "Em briga de marido e mulher não se mete a
                colher"...
            </span>,
        ],
        image: Peca,
    },
    {
        id: 3,
        title: 'Apresentação de Dança',
        date: '18/02/2025',
        descriptions: [
            <span>
                Ainda no nosso <strong>2º ano</strong> tivemos uma apresentação de dança. Tínhamos que representar
                ritmos brasileiros, escolhemos <strong>Funk</strong>, <strong>Carimbó</strong> e{' '}
                <strong>Quadrilha</strong>. Depois de muito ensaio e o dobro de dor de cabeça, nos apresentamos e
                concluimos assim nossas apresentações no <strong>IFRN</strong>.
            </span>,
        ],
        image: Danca,
    },
    {
        id: 4,
        title: 'Peça do dia da hispanidad',
        date: '09/12/2026',
        descriptions: [
            <span>
                No dia da hispanidad nossa turma apresentou uma peça de teatro de uma família <strong>Cubana</strong>{' '}
                (nosso país). O <strong>El Muerto Vivente</strong> é uma esquete de comédia feito 100% pela nossa turma
                e 100% em espanhol e, de acordo com as risadas do público, muito engraçada...
            </span>,
        ],
        image: PecaHispanidad,
    },
    {
        id: 5,
        title: 'Dança do dia da hispanidad',
        date: '09/12/2026',
        descriptions: [
            <span>
                No dia da hispanidad nossa turma apresentou uma dança de um país <strong>Hispânico</strong> (nosso
                país). A nossa dança foi a <strong>Salsa</strong>, uma dança espanhola muito famosa.
            </span>,
        ],
        image: DancaHispanidad,
    },
];

const Presentations = () => {
    const [scroll, setScroll] = useState(-getStartPosition());
    const presentationRef = useRef<HTMLElement | null>(null);

    function getStartPosition(): number {
        const width = window.innerWidth;
        if (width < 768) return 0; // 768px = `md` do Tailwind
        return width;
    }

    useEffect(() => {
        const resetScroll = () => {
            if (window.innerWidth < 768) setScroll(0);
        };

        const handleScroll = () => {
            if (!presentationRef.current || window.innerWidth < 768) return;

            const newScroll =
                window.scrollY - (presentationRef.current.offsetTop - window.innerHeight) - window.innerWidth;
            setScroll(newScroll);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', resetScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', resetScroll);
        };
    }, []);

    return (
        <section
            ref={presentationRef}
            id='apresentacoes'
            className='relative overflow-x-clip bg-secundary-100 md:h-[calc(100svh+220svw)]'
        >
            <h2 className='py-10 text-center font-primary text-4xl font-bold text-primary-100 md:hidden'>
                Apresentações
            </h2>
            <div
                className='sticky top-0 w-screen px-6 pt-12 pb-32 transition-transform ease-[cubic-bezier(0.6,0.7.0,0.6,1)] sm:px-12 sm:pt-24 md:h-screen md:w-[260vw] md:px-16 md:py-32'
                style={{
                    transform: `translateX(${-scroll}px)`,
                }}
            >
                <hr
                    className='hidden h-0.5 w-0 bg-linear-to-r from-transparent to-primary-100 to-15% transition-all ease-[cubic-bezier(0.6,0.7,0.6,1)] md:block'
                    style={{
                        width: `${Math.max(0, scroll + window.innerWidth / 2)}px`,
                    }}
                />
                <div className='mt-8 flex h-[calc(100%-2rem)] w-full flex-col justify-evenly gap-32 md:flex-row md:gap-16'>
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
