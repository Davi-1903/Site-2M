import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from '@/context/themeContext';
import type { Theme } from '@/interfaces/Objects';
import clsx from 'clsx';

const ThemeButton = () => {
    const { theme, setTheme } = useTheme();

    const getLeft = (theme: Theme) => {
        if (theme === 'light') return 'left-1/30';
        if (theme === 'dark') return 'left-11/30';
        return 'left-21/30';
    };

    return (
        <div className='relative col-start-1 h-fit w-fit rounded-xl border-2 border-primary-100 not-sm:ml-auto'>
            <div
                className={clsx(
                    'absolute top-1/10 aspect-square h-4/5 rounded-md bg-primary-100 transition-all duration-350 ease-[cubic-bezier(0.75,0,0.75,1.4)]',
                    getLeft(theme),
                )}
            ></div>
            <button
                className='relative box-content inline cursor-default p-2'
                aria-label='Trocar para tema claro'
            >
                <IconSun
                    size={24}
                    className={clsx(
                        'cursor-pointer transition-colors duration-750',
                        theme === 'light' ? 'stroke-secundary-100' : 'stroke-primary-100',
                    )}
                    onClick={() => setTheme('light')}
                />
            </button>
            <button
                className='relative box-content inline cursor-default p-2'
                aria-label='Trocar para tema escuro'
            >
                <IconMoon
                    size={24}
                    className={clsx(
                        'cursor-pointer transition-colors duration-750',
                        theme === 'dark' ? 'stroke-secundary-100' : 'stroke-primary-100',
                    )}
                    onClick={() => setTheme('dark')}
                />
            </button>
            <button
                className='relative box-content inline cursor-default p-2'
                aria-label='Usar tema do sistema'
            >
                <IconDeviceDesktop
                    size={24}
                    className={clsx(
                        'cursor-pointer transition-colors duration-750',
                        theme === 'system' ? 'stroke-secundary-100' : 'stroke-primary-100',
                    )}
                    onClick={() => setTheme('system')}
                />
            </button>
        </div>
    );
};

export default ThemeButton;
