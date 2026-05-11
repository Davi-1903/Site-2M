import { useState, createContext, useContext, type ReactNode, useEffect } from 'react';
import type { Theme, ThemeContextType } from '../interfaces/Objects';

const getPrefersColorScheme = (): Theme => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
};

const loadTheme = (): Theme => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        return savedTheme as Theme;
    }
    return getPrefersColorScheme();
};

const themeContext = createContext<ThemeContextType>({
    theme: 'light',
    setTheme: () => {},
});

const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<Theme>(loadTheme());

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.classList.remove('dark');
        } else if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.toggle('dark', getPrefersColorScheme() === 'dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    return <themeContext.Provider value={{ theme, setTheme }}>{children}</themeContext.Provider>;
};

const useTheme = () => {
    return useContext(themeContext);
};

export { ThemeProvider, useTheme, getPrefersColorScheme, loadTheme };
