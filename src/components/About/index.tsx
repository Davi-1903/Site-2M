import Article from './components/Article';

const About = () => {
    const informations = [
        {
            id: 1,
            title: 'Turma 2M',
            descriptions: [
                <p>
                    Somos a turma de informática para internet 4º ano, turma <strong>2M</strong>. Estamos no nosso 4º e
                    último ano de ensino médio.
                </p>,
                <p>
                    A nossa jornada teve inicio em <strong>2023</strong>. Atualmente somos <strong>29</strong> alunos
                </p>,
            ],
            image: '...',
        },
        {
            id: 2,
            title: 'Informática para internet',
            descriptions: [
                <p>
                    No curso de <strong>informática para internet</strong> o estudante aprende a desenvolver programas
                    de computador voltados para internet. Utilizando ferramentas para o desenvolvimento de sistemas, o
                    profissional da área pode criar interfaces e aplicativos empregados no comércio e markting
                    eletrônico, e desenvolver a fazer a manutenção de sites e portais para internet e intranet.
                </p>,
                <p>
                    O técnico em informática tem um amplo campo de atuação. O profissional pode trabalhar em empresas de
                    desenvolvimento de sites para internet, softwares e jogos para computadores, indústrias,
                    consultorias e agências de publicidade e propaganda.
                </p>,
            ],
            image: '...',
        },
        {
            id: 3,
            title: 'Campus Caicó',
            descriptions: [
                <p>
                    Nossa turma estuda no <strong>IFRN</strong> - campus Caicó.
                </p>,
            ],
            image: '...',
        },
    ];

    return (
        <section
            id='about'
            className='relative min-h-screen overflow-x-hidden bg-secundary-100 px-8 pt-24 pb-16 md:px-24 md:pt-56'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                preserveAspectRatio='none'
                viewBox='0 0 1000 100'
                className='absolute top-0 left-0 w-screen fill-[#000b22]'
            >
                <g>
                    <path d='M0 100V0h1000v4L0 100z'></path>
                    <path
                        d='M0 100V0h1000v24L0 100z'
                        opacity='.5'
                    ></path>
                    <path
                        d='M0 100V0h1000v44L0 100z'
                        opacity='.4'
                    ></path>
                    <path
                        d='M0 100V0h1000v64L0 100z'
                        opacity='.4'
                    ></path>
                    <path
                        d='M0 100V0h1000v84L0 100z'
                        opacity='.2'
                    ></path>
                </g>
            </svg>
            {informations.map(information => (
                <Article
                    key={information.id}
                    {...information}
                />
            ))}
        </section>
    );
};

export default About;
