import Card from './components/Card';
import Terno3Creme from '@/assets/shirts/terno-3-creme.webp';
import Terno3Azul from '@/assets/shirts/terno-3-azul.webp';

const shirts = [
    {
        id: 1,
        name: 'Terno esportivo | 1º ano',
        image: { name: 'Terno esportivo | 1º ano', url: '' },
        description: '...',
    },
    {
        id: 2,
        name: 'Camisa da produção da peça',
        image: { name: 'Camisa da produção da peça', url: '' },
        description: '...',
    },
    {
        id: 3,
        name: 'Terno esportivo creme | 3º ano',
        image: { name: 'Terno esportivo creme | 3º ano', url: Terno3Creme },
        description: '...',
    },
    {
        id: 4,
        name: 'Terno esportivo azul | 3º ano',
        image: { name: 'Terno esportivo azul | 3º ano', url: Terno3Azul },
        description: '...',
    },
    {
        id: 5,
        name: 'Farda de conluintes',
        image: { name: 'Farda de conluintes', url: '' },
        description: '...',
    },
];

const Shirts = () => {
    return (
        <section
            id='camisas'
            className='bg-orange-600 px-8 py-16 md:px-16 md:py-32'
        >
            <h2 className='mb-22 text-center font-primary text-4xl font-bold text-primary-100 md:hidden'>Camisas</h2>
            {shirts.map(shirts => (
                <Card {...shirts} />
            ))}
        </section>
    );
};

export default Shirts;
