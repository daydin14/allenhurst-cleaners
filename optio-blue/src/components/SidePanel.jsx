import { Link } from 'react-router-dom';

// MUI Components
import { Drawer, List, ListItem, ListItemText } from '@mui/material';

// Contexts
import { useSidePanel } from '../contexts/SidePanelContext';

// Components
// (ThemeSwitcher now lives in the navbar — see Header.jsx.)

// Utils
import { logEvent } from '../utils/Ganalytics';

// The drawer links: Home (anchor to the home page) and About (its own
// page).
const pages = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'about', label: 'About', to: '/about' },
];

const SidePanel = () => {
    const { isSidePanelOpen, closeSidePanel } = useSidePanel();

    const handleLinkClick = (page) => {
        closeSidePanel();
        // The Home anchor logs a section navigation; the About page visit
        // is logged by the page-view call on route change (see App.jsx).
        if (page.id !== 'about') {
            logEvent('Navigation', 'Go to section', page.id);
        }
    };

    return (
        <Drawer
            anchor="left"
            open={isSidePanelOpen}
            // Backdrop-click and Escape still close the panel; there is no
            // close button anymore — the navbar hamburger is the only
            // side-panel control.
            onClose={closeSidePanel}
            sx={{ zIndex: (theme) => theme.zIndex.appBar - 1 }}
            slotProps={{
                paper: {
                    sx: {
                        // Dock the drawer beneath the header instead of
                        // sliding underneath it, so the navbar (hamburger
                        // included) stays visible and clickable above it.
                        top: { xs: 56, md: 64 },
                        height: { xs: 'calc(100% - 56px)', md: 'calc(100% - 64px)' },
                    },
                },
            }}
        >
            <div className="side-panel">
                <List>
                    {pages.map((page) => (
                        <ListItem
                            key={page.id}
                            button
                            component={Link}
                            to={page.to}
                            onClick={() => handleLinkClick(page)}
                            sx={{
                                color: 'text.primary',
                                textAlign: 'center',
                                '&:hover': {
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === 'light'
                                            ? theme.palette.grey[300]
                                            : theme.palette.grey[700],
                                },
                            }}
                        >
                            <ListItemText primary={page.label} />
                        </ListItem>
                    ))}
                </List>
            </div>
        </Drawer>
    );
};

export default SidePanel;
