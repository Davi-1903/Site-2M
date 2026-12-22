import { createTimeline, splitText, stagger, type Timeline } from 'animejs';
import { useEffect, useRef } from 'react';

const Letter = () => {
    const animationRef = useRef<Timeline | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!titleRef.current) return;

        const split = splitText(titleRef.current, { chars: { wrap: 'clip' } });
        const observer = new IntersectionObserver(
            entries =>
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animationRef.current?.play();
                        observer.unobserve(entry.target);
                    }
                }),
            { threshold: 0.2 },
        );

        animationRef.current = createTimeline({ autoplay: false })
            .add(split.chars, {
                y: '100%',
                duration: 0,
                opacity: 0,
            })
            .add(
                split.chars,
                {
                    y: [{ to: ['100%', '0'] }],
                    opacity: [0, 1],
                    duration: 1000,
                    ease: 'inOutBack(2)',
                    delay: 500,
                },
                stagger(25, { start: 0 }),
            );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            observer.disconnect();
            split.revert();
            animationRef.current?.pause();
            animationRef.current = null;
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className='relative min-h-svh bg-secundary-100 px-8 pt-24 pb-16 md:px-24 md:pt-56'
        >
            <div className='mx-auto w-full max-w-5xl'>
                <h1
                    ref={titleRef}
                    className='mb-2 font-primary text-3xl font-bold text-primary-100 md:text-5xl'
                >
                    Para 2M
                </h1>
                <data
                    value='18/12/2026'
                    className='font-secundary text-primary-100/75'
                >
                    (18/12/2026)
                </data>
                <p className='my-4 text-justify indent-12 text-lg text-primary-100'>
                    Hoje se encerra uma fase das nossas vidas, 4 anos de experiências, histórias vividas e aprendizados.
                    Talvez, no futuro, esses 4 anos sejam apenas uma fração de tudo, mas com certeza serão 4 anos
                    importantes. Tivemos que nos virar para acompanhar uma rotina caótica misturada com uma vida
                    igualmente caótica, estudos das matérias normais e resolvendo problemas de dependências de projetos
                    que nem sabíamos que existiam, mas sobrevivemos. Não vamos levar apenas um if/else para nossas
                    vidas, vamos levar tudo aquilo que foi vivido dentro e fora de sala de aula, as conversas, as
                    brigas, as brincadeiras, os eventos, alguns professores, nossas apresentações e nossa viagem. O
                    sentimento de hoje é um misto de satisfação e conclusão, além da tristeza por 4 anos terem passado
                    tão rápido, mas não sei se quero que 100% das nossas histórias se concluam hoje, talvez 99,9%. Quero
                    esse 0,1% com a esperança de que algum dia nos encontremos em uma esquina qualquer e precisemos
                    encaixar 4 anos de história em 5 minutos de conversa, ou ressuscitar um grupo antigo e marcar de ir
                    ao IF para fazer nada, ou um rolê pendente que sempre faltava aquele indivíduo para fechar o
                    grupinho, ou apenas matar essa saudade que já começou bem antes de hoje. Enfim, desejo que todos
                    vocês sejam felizes, sonhem alto, bem alto, pois sonhar pouco não tem graça, desejo que não se
                    arrependam de nada, e que, se for para se arrepender, seja das coisas feitas e não daquilo que
                    deixaram de fazer, desejo que não se prendam ao “se” errado, não pensem “se eu não conseguir?”,
                    digam para si mesmos “renovem-se, arrisquem-se”, desejo que não tenham vergonha de serem quem são e,
                    se tiver espaço em tantos desejos, peço que não se esqueçam do aprendizado mais importante do IF,
                    que esqueceram de colocar na nova ementa: a vida é muito mais legal quando vivida acompanhada.
                    Aproveitem a vida, pessoal, ela começa agora…
                </p>
                <p className='text-lg font-bold text-primary-100'>Obrigado!</p>
            </div>
        </section>
    );
};

export default Letter;
