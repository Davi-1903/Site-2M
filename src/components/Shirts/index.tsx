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
            'Essa é a nossa farda de concluintes, utilizada durante o 4º e último ano de nossa jornada. Ela é simboliza o inicio de nossa despedida ao IFRN e da nossa turma... 2M...',
    },
];

const Shirts = () => {
    return (
        <section
            id='camisas'
            className='bg-secundary-100 px-8 py-16 md:px-16 md:py-32 md:pt-0'
        >
            <h2 className='mb-22 text-center font-primary text-4xl font-bold text-primary-100 md:hidden'>Camisas</h2>
            <div className='mx-auto max-w-400 columns-1 gap-8 lg:columns-2 lg:gap-16'>
                {shirts.map(shirt => (
                    <Shirt {...shirt} />
                ))}
            </div>
        </section>
    );
};

export default Shirts;
