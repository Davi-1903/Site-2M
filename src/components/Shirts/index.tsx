import { useEffect, useRef, useState } from 'react';
import Shirt from './components/Card';
import Terno1 from '@/assets/shirts/terno-1.webp';
import CamisaPeca from '@/assets/shirts/camisa-peca.webp';
import Terno3Creme from '@/assets/shirts/terno-3-creme.webp';
import Terno3Azul from '@/assets/shirts/terno-3-azul.webp';
import Farda from '@/assets/shirts/farda-concluintes.webp';

const shirts = [
    {
        id: 1,
        name: 'Terno esportivo | 1º ano',
        image: { name: 'Terno esportivo | 1º ano', url: Terno1 },
        year: '2023',
        description: 'Esse foi o nosso primeiro terno esportivo, utilizado durante o 1º ano.',
    },
    {
        id: 2,
        name: 'Camisa da produção da peça',
        image: { name: 'Camisa da produção da peça', url: CamisaPeca },
        year: '2024',
        description:
            'Essa camisa foi utilizada pela equipe de produção da nossa peça teatral, representando o comprometimento e a dedicação dos nossos colaboradores nos bastidores.',
    },
    {
        id: 3,
        name: 'Terno esportivo creme | 3º ano',
        image: { name: 'Terno esportivo creme | 3º ano', url: Terno3Creme },
        year: '2025',
        description:
            'Esse é o nosso terno esportivo creme, utilizado durante o 3º ano. Ele representa a evolução do nosso estilo e marca a nossa mudança da identidade da turma',
    },
    {
        id: 4,
        name: 'Terno esportivo azul | 3º ano',
        image: { name: 'Terno esportivo azul | 3º ano', url: Terno3Azul },
        year: '2025',
        description:
            'Esse é o nosso terno esportivo azul, utilizado durante o 3º ano. Ele representa a evolução do nosso estilo e marca a nossa mudança da identidade da turma',
    },
    {
        id: 5,
        name: 'Farda de conluintes',
        image: { name: 'Farda de conluintes', url: Farda },
        year: '2026',
        description:
            'Essa é a nossa farda de concluintes, utilizada durante o 4º e último ano de nossa jornada. Ela simboliza o inicio de nossa despedida ao IFRN e da nossa turma... 2M...',
    },
];

const Shirts = () => {
    const [scroll, setScroll] = useState(-getStartPosition());
    const shirtsRef = useRef<HTMLElement | null>(null);

    function getStartPosition(): number {
        const height = window.innerHeight;
        if (height < 768) return 0; // 768px = `md` do Tailwind
        return height;
    }

    useEffect(() => {
        const resetScroll = () => {
            if (window.innerHeight < 768) setScroll(0);
        };

        const handleScroll = () => {
            if (!shirtsRef.current || window.innerHeight < 768) return;

            const newScroll = window.scrollY - (shirtsRef.current.offsetTop - window.innerHeight) - window.innerHeight;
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
            id='camisas'
            ref={shirtsRef}
            className='relative overflow-hidden bg-secundary-100 px-8 py-16 pt-0 md:px-16 md:py-32 md:pt-16'
        >
            <h1 className='mb-22 text-center font-primary text-4xl font-bold text-primary-100 lg:hidden'>Camisas</h1>
            <div
                className='absolute left-1/2 hidden h-0 w-0.5 bg-linear-to-b from-transparent to-primary-100 to-15% md:block'
                style={{
                    height: `${Math.max(0, scroll + window.innerHeight / 2)}px`,
                }}
            ></div>
            <div className='mx-auto flex max-w-400 flex-col items-center gap-12'>
                {shirts.map(shirt => (
                    <Shirt {...shirt} />
                ))}
            </div>
            <div className='absolute bottom-0 left-0 h-16 w-full bg-linear-to-b from-transparent to-secundary-100'></div>
        </section>
    );
};

export default Shirts;
