import { IconBrandGithub } from '@tabler/icons-react';
import LogoTipo from '../../../public/logotipo-footer-light.svg';
import BackButton from './components/BackButton';
import ThemeButton from './components/ThemeButton';

const Footer = () => {
    return (
        <footer className='bg-secundary-100'>
            <div className='mx-auto grid max-w-400 grid-cols-[auto_auto] grid-rows-3 gap-4 p-4 sm:grid-cols-[auto_auto_1fr] sm:grid-rows-[auto_auto_auto] lg:gap-8 lg:p-8'>
                <p className='col-span-full text-center font-primary text-primary-100 sm:col-[3/4] sm:row-[1/2] sm:text-right sm:text-lg'>
                    Agradeçemos sua visita! 😽
                </p>
                <BackButton />
                <ThemeButton />
                <a
                    href='https://github.com/Davi-1903/Site-2M'
                    target='_blank'
                    className='col-start-2'
                >
                    <button
                        className='group relative cursor-pointer rounded-xl border-2 border-primary-100 p-2 transition-colors duration-300 hover:bg-primary-100'
                        aria-label='Ver projeto no Github'
                    >
                        <IconBrandGithub
                            size={24}
                            className='relative stroke-primary-100 transition-colors duration-300 group-hover:stroke-secundary-100'
                        />
                    </button>
                </a>
                <img
                    src={LogoTipo}
                    alt='Logo'
                    className='col-span-3 mx-auto hidden w-full select-none lg:block'
                />
            </div>
            <div className='flex flex-col-reverse items-center justify-between gap-4 bg-secundary-200 p-4 font-primary text-primary-100 sm:flex-row lg:text-lg'>
                <p className='text-center'>Feito com 💙 e por humanos 🙃</p>
                <p className='text-center'>
                    &copy; {new Date().getFullYear()} <strong>InfoWeb 2M</strong>. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
