// Dependencies

// MUI Components
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';

// MUI Icons
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

// Context
import { useThemeContext } from '../contexts/ThemeContext';

// Icon-only theme switcher: a moon in light mode (tap to go dark) and a
// sun in dark mode (tap to go light). The button itself stays subtle;
// the icon carries the theme color — gold for the sun, primary light
// green for the moon. Fits both the header toolbar and the drawer.
// (The toggle is logged once, in ThemeContext.toggleTheme.)
const ThemeSwitcher = () => {
    const { themeMode, toggleTheme } = useThemeContext();
    const isLight = themeMode === 'light';
    const handleToggleTheme = () => {
        toggleTheme();
    };

    return (
        <Tooltip title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}>
            <IconButton
                onClick={handleToggleTheme}
                aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                color="inherit"
                sx={(theme) => ({
                    backgroundColor: alpha(theme.palette.background.paper, 0.35),
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.background.paper, 0.6),
                    },
                })}
            >
                {isLight ? (
                    <DarkModeIcon sx={{ color: (theme) => theme.palette.primary.light }} />
                ) : (
                    <LightModeIcon sx={{ color: (theme) => theme.palette.secondary.light }} />
                )}
            </IconButton>
        </Tooltip>
    );
};

export default ThemeSwitcher;
