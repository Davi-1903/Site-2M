import { IconArrowUp } from '@tabler/icons-react';

const BackButton = () => {
    return (
        <button
            className='group relative col-span-2 flex min-w-fit cursor-default items-center justify-between gap-4 overflow-hidden rounded-lg border-2 border-primary-100 px-4 py-2 not-sm:mx-auto'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label='Voltar para o topo'
        >
            <div className='absolute left-0 h-full w-0 bg-primary-100 transition-normal duration-300 ease-in-out group-hover:w-full'></div>
            <span className='relative font-primary text-primary-100 transition-colors duration-300 ease-in-out group-hover:text-secundary-100 md:text-lg'>
                Início
            </span>
            <IconArrowUp className='relative stroke-primary-100 transition-colors duration-300 ease-in-out group-hover:stroke-secundary-100' />
        </button>
    );
};

export default BackButton;
