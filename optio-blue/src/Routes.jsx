// Dependencies
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import About from './pages/About';

// The site is one page with sections (see Home.jsx), plus a standalone
// About page. The old /services and /contact URLs redirect to the matching
// section, so existing links and bookmarks keep working; Home scrolls to
// the section named by the hash on load.
const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route exact path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Navigate to="/#services" replace />} />
                <Route path="/contact" element={<Navigate to="/#visit" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
