// Dependencies
import { createContext, useState, useMemo, useContext, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Utils
import { logEvent } from '../utils/Ganalytics';

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext);

// The visitor's manual choice, remembered across reloads. The OS
// preference is only a fallback for a first visit.
const THEME_STORAGE_KEY = 'allenhurst-cleaners-theme-mode';

const readStoredThemeMode = () => {
    try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'dark' || stored === 'light') return stored;
    } catch {
        // Storage unavailable (private mode, blocked) — fall through to
        // the OS preference.
    }
    return null;
};

export const ThemeContextProvider = ({ children }) => {
    const getInitialThemeMode = () => {
        const stored = readStoredThemeMode();
        if (stored) return stored;
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDarkMode ? 'dark' : 'light';
    };

    const [themeMode, setThemeMode] = useState(getInitialThemeMode);

    useEffect(() => {
        const handleChange = (e) => {
            // An OS theme change only applies while the visitor has never
            // picked a theme themselves — a stored choice wins.
            if (!readStoredThemeMode()) {
                setThemeMode(e.matches ? 'dark' : 'light');
            }
        };

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', handleChange);

        return () => {
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    const toggleTheme = () => {
        const newMode = themeMode === 'light' ? 'dark' : 'light';
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, newMode);
        } catch {
            // Storage unavailable — the toggle still works for this visit.
        }
        logEvent('ThemeContext', 'Toggle Theme', newMode === 'light' ? 'Light Mode' : 'Dark Mode');
        setThemeMode(newMode);
    };

    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode: themeMode,
                    ...(themeMode === 'light'
                        ? {
                            // Light mode palette — colors from the logo
                            // (green shield #166534, deep green #0b3d20,
                            // gold border #b08d2f, gold letters #c9a227).
                            primary: {
                                main: '#166534',
                                light: '#2e7d4f',
                                dark: '#0b3d20',
                                contrastText: '#ffffff',
                            },
                            secondary: {
                                main: '#b08d2f',
                                light: '#c9a227',
                                dark: '#8a6d1f',
                                contrastText: '#1c1a15',
                            },
                            background: {
                                default: '#faf8f3',
                                paper: '#ffffff',
                            },
                            text: {
                                primary: '#1c1a15', // Warm near-black for light mode
                                secondary: '#5c5648', // Warm gray for light mode
                            },
                        }
                        : {
                            // Dark mode palette — logo colors lightened for
                            // dark backgrounds, on green-tinted dark surfaces.
                            primary: {
                                main: '#81c784',
                                light: '#a5d6a7',
                                dark: '#2e7d4f',
                                contrastText: '#0b3d20',
                            },
                            secondary: {
                                main: '#c9a227',
                                light: '#e3c766',
                                dark: '#8a6d1f',
                                contrastText: '#1c1a15',
                            },
                            background: {
                                default: '#101613',
                                paper: '#1b211c',
                            },
                            text: {
                                primary: '#f5f2ea', // Warm white for dark mode
                                secondary: '#b8b2a4', // Warm gray for dark mode
                            },
                        }),
                },
                typography: {
                    fontFamily: 'Roboto, Arial, sans-serif',
                },
                components: {
                    MuiButton: {
                        styleOverrides: {
                            root: {
                                borderRadius: '8px',
                            },
                        },
                    },
                },
            }),
        [themeMode]
    );

    return (
        <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
            <ThemeProvider theme={theme}>{children}</ThemeProvider>
        </ThemeContext.Provider>
    );
};