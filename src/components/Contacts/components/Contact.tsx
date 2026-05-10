import { useRef, useState, useEffect } from 'react';
import type { ContactProps } from '@/interfaces/Props';

const Contact = ({ name, description, link, icon }: ContactProps) => {
    const articleRef = useRef<HTMLElement | null>(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (!articleRef.current) return;

            const rect = articleRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = centerX - event.clientX;
            const deltaY = centerY - event.clientY;
            const rotateAmount = 10;

            setRotateY((deltaX / rect.width) * rotateAmount);
            setRotateX((-deltaY / rect.height) * rotateAmount);
        };

        const handleMouseLeave = () => {
            setRotateX(0);
            setRotateY(0);
        };

        const article = articleRef.current;
        if (!article) return;

        article.addEventListener('mousemove', handleMouseMove);
        article.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            article.removeEventListener('mousemove', handleMouseMove);
            article.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <article
            ref={articleRef}
            className='flex flex-col rounded-4xl border-2 border-primary-100 bg-secundary-100 p-6 transition-all duration-100'
            style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            }}
        >
            <h2 className='font-primary text-3xl font-bold text-primary-100 lg:text-4xl'>{name}</h2>
            <hr className='my-4 w-full border border-primary-100 md:w-4/5' />
            <p className='flex-1 text-justify font-secundary text-lg text-primary-100 md:text-left lg:text-xl'>
                {description}
            </p>
            <a
                href={link}
                target='_blank'
                rel='noopener noreferrer'
                className='cursor-pointer'
            >
                <button className='mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg bg-primary-100 px-6 py-3 transition-all duration-200 hover:bg-primary-50'>
                    {icon}
                </button>
            </a>
        </article>
    );
};

export default Contact;
