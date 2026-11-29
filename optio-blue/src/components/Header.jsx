// Dependencies
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// MUI Components
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';

// Hooks
import useIsMobile from '../hooks/useIsMobile';

// Components
import NavMenu from './NavMenu';
import ThemeSwitcher from './ThemeSwitcher';
import { useSidePanel } from '../contexts/SidePanelContext';

// The home page's sections, in page order — used for the active-step
// tracking. The About page has its own sections, observed the same way
// while on /about.
const SECTION_IDS = ['home', 'services', 'visit'];
const ABOUT_SECTION_IDS = ['who', 'what', 'where'];

const Header = () => {
    const isMobile = useIsMobile();
    const { isSidePanelOpen, toggleSidePanel } = useSidePanel();
    const theme = useTheme();
    const location = useLocation();
    const [progress, setProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('home');

    // Scroll progress: 0% at the top of the page, ~100% at the bottom.
    useEffect(() => {
        let ticking = false;
        const update = () => {
            ticking = false;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    // Active step: whichever section is crossing the middle of the viewport.
    // Re-observes on route change: the header does not remount when moving
    // between the About page and the home page, so the sections would
    // otherwise never be observed after a route change. On /about the
    // About page's own sections (who/what/where) are observed instead.
    useEffect(() => {
        const ids = location.pathname === '/about' ? ABOUT_SECTION_IDS : SECTION_IDS;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        ids.forEach((id) => {
            const node = document.getElementById(id);
            if (node) observer.observe(node);
        });
        return () => observer.disconnect();
    }, [location.pathname]);

    return (
        <AppBar
            position="sticky"
            sx={{
                top: 0,
                zIndex: theme.zIndex.appBar,
                // Glassmorphic: semi-transparent theme paper, blurred backdrop.
                // alpha() keeps it theme-aware (light and dark).
                backgroundColor: alpha(theme.palette.background.paper, 0.8),
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                color: theme.palette.text.primary,
                boxShadow: 'none',
                borderBottom: `1px solid ${theme.palette.divider}`,
            }}
        >
            <Toolbar>
                {/* Spin hamburger (vendored CSS in App.css): spins into an
                    X while the side panel is open, back to a hamburger when
                    it closes. toggleSidePanel logs the open/close GA event. */}
                <button
                    type="button"
                    className={`hamburger hamburger--spin${isSidePanelOpen ? ' is-active' : ''}`}
                    aria-label={isSidePanelOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isSidePanelOpen}
                    onClick={toggleSidePanel}
                >
                    <span className="hamburger-box">
                        <span className="hamburger-inner" />
                    </span>
                </button>

                <Typography variant="h6" style={{ flexGrow: 1, fontWeight: 700 }}>
                    <Link
                        to="/#home"
                        style={{
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <img
                            src="/favicon.svg"
                            alt="Allenhurst Cleaners logo"
                            style={{ height: 36, width: 'auto', display: 'block' }}
                        />
                        Allenhurst Cleaners
                    </Link>
                </Typography>

                {!isMobile && <NavMenu activeSection={activeSection} />}
                <Box sx={{ ml: 2 }}>
                    <ThemeSwitcher />
                </Box>
            </Toolbar>
            {/* Scroll progress bar, pinned to the bottom edge of the header */}
            <Box
                aria-hidden
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    height: 3,
                    width: `${progress * 100}%`,
                    backgroundColor: theme.palette.primary.main,
                }}
            />
        </AppBar>
    );
};

export default Header;
