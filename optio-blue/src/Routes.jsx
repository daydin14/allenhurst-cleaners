// Dependencies
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Reviews from './pages/Reviews';
import Sandbox from './pages/Sandbox';

// The site is one page with sections (see Home.jsx). The old page URLs
// redirect to the matching section, so existing links and bookmarks keep
// working; Home scrolls to the section named by the hash on load.
const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route exact path="/" element={<Home />} />
                <Route path="/about" element={<Navigate to="/#about" replace />} />
                <Route path="/services" element={<Navigate to="/#services" replace />} />
                <Route path="/contact" element={<Navigate to="/#visit" replace />} />
                {import.meta.env.DEV && (
                    <>
                        <Route path="/reviews" element={<Reviews />} />
                        <Route path="/sandbox" element={<Sandbox />} />
                    </>
                )}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
