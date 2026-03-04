import { useEffect, useState } from 'react';
import LayerLight1 from '@/assets/background-light/layer-1.svg';
import LayerLight2 from '@/assets/background-light/layer-2.svg';
import LayerLight3 from '@/assets/background-light/layer-3.svg';
import LayerLight4 from '@/assets/background-light/layer-4.svg';
import LayerLight5 from '@/assets/background-light/layer-5.svg';
import LayerLight6 from '@/assets/background-light/layer-6.svg';

const Parallax = () => {
    const [scroll, setScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScroll(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <div
                className='absolute inset-0 bg-cover bg-fixed bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight6})`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight5})`,
                    transform: `translateY(${scroll / 2}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight4})`,
                    transform: `translateY(${scroll / 3}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight3})`,
                    transform: `translateY(${scroll / 4}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight2})`,
                    transform: `translateY(${scroll / 5}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${LayerLight1})`,
                }}
            ></div>
        </>
    );
};

export default Parallax;
