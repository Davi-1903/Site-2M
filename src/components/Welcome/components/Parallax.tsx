import { useEffect, useState } from 'react';
import { useTheme, getPrefersColorScheme } from '@/context/themeContext';
import LayerLight1 from '@/assets/background-light/layer-1.svg';
import LayerLight2 from '@/assets/background-light/layer-2.svg';
import LayerLight3 from '@/assets/background-light/layer-3.svg';
import LayerLight4 from '@/assets/background-light/layer-4.svg';
import LayerLight5 from '@/assets/background-light/layer-5.svg';
import LayerDark1 from '@/assets/background-dark/layer-1.svg';
import LayerDark2 from '@/assets/background-dark/layer-2.svg';
import LayerDark3 from '@/assets/background-dark/layer-3.svg';
import LayerDark4 from '@/assets/background-dark/layer-4.svg';
import LayerDark5 from '@/assets/background-dark/layer-5.svg';

const Parallax = () => {
    const { theme } = useTheme();
    const [scroll, setScroll] = useState(0);

    const isDark = (): boolean => {
        if (theme === 'system') {
            return getPrefersColorScheme() === 'dark';
        }
        return theme === 'dark';
    };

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
                    backgroundImage: `url(${isDark() ? LayerDark5 : LayerLight5})`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${isDark() ? LayerDark4 : LayerLight4})`,
                    transform: `translateY(${scroll / 2}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${isDark() ? LayerDark3 : LayerLight3})`,
                    transform: `translateY(${scroll / 3}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${isDark() ? LayerDark2 : LayerLight2})`,
                    transform: `translateY(${scroll / 4}px)`,
                }}
            ></div>
            <div
                className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                style={{
                    backgroundImage: `url(${isDark() ? LayerDark1 : LayerLight1})`,
                }}
            ></div>
        </>
    );
};

export default Parallax;
