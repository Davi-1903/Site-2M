import Article from './components/Article';
import Nos from '@/assets/about/nos.webp';
import Info from '@/assets/about/info.webp';
import Campus from '@/assets/about/campus.webp';
import Banquinho from '@/assets/about/banquinho.webp';
import Viagem from '@/assets/about/viagem.webp';
import { getPrefersColorScheme, useTheme } from '@/context/themeContext';
import clsx from 'clsx';

const About = () => {
    const { theme } = useTheme();
    const informations = [
        {
            id: 1,
            title: 'Turma 2M',
            descriptions: [
                <p>
                    Somos a <strong>Turma 2M</strong> de Informática para Internet. Atualmente, estamos no nosso{' '}
                    <strong>4º e último ano</strong> de ensino médio, o que significa que já sabemos debugar códigos,
                    mas ainda estamos tentando debugar nossas próprias vidas antes da formatura.
                </p>,
                <p>
                    Nossa jornada começou em <strong>2023</strong> e hoje somos <strong>29 sobreviventes</strong>. Já
                    passamos por desafios épicos entre trabalhos, apresentações, eventos e professores que testaram
                    nossa sanidade... Mas cá estamos, inteiros (ou quase isso), provando que o que não mata a gente,
                    vira <strong>commit</strong> no GitHub.
                </p>,
            ],
            image: Nos,
        },
        {
            id: 2,
            title: 'Informática para Internet',
            descriptions: [
                <p>
                    No curso de <strong>Informática para Internet</strong>, o estudante aprende a desenvolver sistemas e
                    aplicativos que mantêm o mundo girando (e o Wi-Fi chorando). Criamos interfaces para comércio
                    eletrônico, marketing e portais de internet, tudo isso enquanto tentamos descobrir por que o layout
                    que estava lindo no <strong>Chrome</strong> decidiu explodir no <strong>Safari</strong>.
                </p>,
                <p>
                    O campo de atuação é mais amplo que a fila do refeitório: dá para trabalhar com softwares, jogos,
                    indústrias e agências de publicidade. Basicamente, o técnico em informática é aquele profissional
                    versátil que resolve problemas que as pessoas nem sabiam que tinham, de uma forma que elas{' '}
                    <strong>com certeza</strong> não entenderiam.
                </p>,
            ],
            image: Info,
        },
        {
            id: 3,
            title: 'Campus Caicó',
            descriptions: [
                <p>
                    Localizado no bairro Nova Caicó e inaugurado em <strong>2009</strong>, o campus é um gigante de 59
                    mil m² que atende cerca de 30 municípios da região. É o ponto de encontro entre a tradição têxtil do
                    Seridó e a modernidade tecnológica, oferecendo desde <strong>Eletrotécnica</strong> até{' '}
                    <strong>Design de Moda</strong> para mais de mil alunos regulares.
                </p>,
                <p>
                    Com foco na formação de cidadãos críticos (e resilientes ao sol do sertão), o IFRN Caicó investe
                    pesado em infraestrutura para que a gente possa desenvolver nossas habilidades. É o lugar onde a
                    teoria encontra a prática e onde nós, da informática, tentamos não "crashar" o sistema enquanto
                    buscamos transformar a realidade social e política ao nosso redor.
                </p>,
            ],
            image: Campus,
        },
        {
            id: 4,
            title: 'Banquinho',
            descriptions: [
                <p>
                    Este é o{' '}
                    <a
                        href='https://github.com/livialop/Banquinho'
                        target='_blank'
                        className='cursor-pointer underline hover:no-underline'
                    >
                        <strong>Banquinho</strong>
                    </a>
                    , a nossa logo. Ela foi criada em 2025, fruto de um projeto na plataforma <strong>Github</strong> e
                    mantido pelos alunos da nossa turma. Este projeto é um repositório feito para salvar todos que
                    passam sufoco ao estudar para matérias técnicas. Mas por que um gato em um banco? Bom, são 2
                    motivos. Primeiro: é uma junção, o banco (banco de códigos, resumos, etc) com o gatinho (mascote da
                    plataforma, na verdade é um híbrido...); Segundo: é muito fofo.
                </p>,
            ],
            image: Banquinho,
        },
        {
            id: 5,
            title: 'Viagem',
            descriptions: [
                <p>
                    Viagem do 4º ano, um dos momentos mais aguardados e ao mesmo tempo o mais evitados. Afinal, se a
                    viagem ocorria apenas no final do curso, então tudo acabaria... Visitamos o Centro Cultural
                    Trampolim da Vitória (<strong>CCTV</strong>), depois o Centro de Lançamento da Barreira do Inferno (
                    <strong>CLBI</strong>), o Instituto do Cérebro (<strong>IC</strong>), o Instituto Metrópole Digital
                    (<strong>IMD</strong>) e por último o Museu de Ciências Morfológicas. Foram 2 dias de aprendizado e
                    várias dores de cabeça ao professores responsáveis.
                </p>,
                <p>
                    Foi simplesmente incrível, nos divertimos ao extremo e também foi o marco para o inicio do fim...
                    (aqui eu chorei escrevendo). Por isso, essas foram algumas das memórias mais felizes dos nosso 4
                    anos de <strong>IF</strong>, mas vamos chorar ao lembrar...
                </p>,
            ],
            image: Viagem,
        },
    ];

    const isDark = (): boolean => {
        if (theme === 'system') return getPrefersColorScheme() === 'dark';
        return theme === 'dark';
    };

    return (
        <section
            id='about'
            className='relative min-h-svh overflow-x-hidden bg-secundary-100 px-8 pt-24 pb-16 md:px-24 md:pt-56'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                preserveAspectRatio='none'
                viewBox='0 0 1000 100'
                className={clsx('absolute top-0 left-0 w-screen', isDark() ? 'fill-[#314382]' : 'fill-[#000b22]')}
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
