export type Theme = 'dark' | 'light' | 'system';

export interface Link {
    id: number;
    name: string;
    url: string;
    target: '_blank' | '_parent' | '_self' | '_top';
}

export interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}
