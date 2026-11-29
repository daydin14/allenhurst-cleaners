// Dependencies
import { useCallback, useEffect, useRef, useState } from 'react';

// MUI Components
import { Box, IconButton, Typography, useMediaQuery } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

// MUI Icons
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// Utils
import images from '../utils/ImportImages';

const carouselImages = Object.values(images);
const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD_PX = 50;

const HeroCarousel = () => {
    const theme = useTheme();
    const count = carouselImages.length;
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);

    const goTo = useCallback(
        (next) => setIndex(((next % count) + count) % count),
        [count]
    );
    const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
    const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

    // Autoplay: advances every 5s, pauses on hover/focus, and the timer
    // restarts after any manual navigation (index is a dependency). It
    // never runs for visitors who prefer reduced motion.
    useEffect(() => {
        if (paused || prefersReducedMotion || count <= 1) return undefined;
        const id = setInterval(() => {
            setIndex((current) => (current + 1) % count);
        }, AUTOPLAY_MS);
        return () => clearInterval(id);
    }, [paused, prefersReducedMotion, index, count]);

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goPrev();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            goNext();
        }
    };

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
    };

    const handleTouchEnd = (event) => {
        if (touchStartX.current === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
        if (deltaX < 0) goNext();
        else goPrev();
    };

    if (count === 0) return null;

    const glass = {
        backgroundColor: alpha(theme.palette.background.paper, 0.55),
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
    };

    return (
        <Box
            role="region"
            aria-roledescription="carousel"
            aria-label="Allenhurst Cleaners store photos"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            sx={{
                position: 'relative',
                width: '100%',
                height: { xs: 260, md: 380 },
                borderRadius: 3,
                overflow: 'hidden',
                outline: 'none',
                '&:focus-visible': {
                    outline: `2px solid ${theme.palette.primary.main}`,
                    outlineOffset: 2,
                },
                // Arrows: fade in on hover / focus for mouse users,
                // always visible on touch devices.
                '& .hero-carousel-arrow': {
                    opacity: 0,
                    transition: 'opacity 300ms ease',
                },
                '&:hover .hero-carousel-arrow, &:focus-within .hero-carousel-arrow': {
                    opacity: 1,
                },
                '@media (hover: none)': {
                    '& .hero-carousel-arrow': {
                        opacity: 1,
                    },
                },
            }}
        >
            {/* Slides: stacked, crossfading, with a slow zoom on the active one */}
            {carouselImages.map((src, slideIndex) => {
                const isActive = slideIndex === index;
                return (
                    <Box
                        key={src}
                        aria-hidden={!isActive}
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            opacity: isActive ? 1 : 0,
                            transition: 'opacity 700ms ease',
                            zIndex: isActive ? 1 : 0,
                        }}
                    >
                        <Box
                            component="img"
                            src={src}
                            alt={`Allenhurst Cleaners store — slide ${slideIndex + 1}`}
                            // Only the first slide is needed on first
                            // paint; the rest load lazily as the carousel
                            // advances to them.
                            loading={slideIndex === 0 ? 'eager' : 'lazy'}
                            sx={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transform: isActive && !prefersReducedMotion ? 'scale(1.05)' : 'scale(1)',
                                transition: prefersReducedMotion
                                    ? 'none'
                                    : 'transform 6s ease',
                            }}
                        />
                    </Box>
                );
            })}

            {/* Counter chip, top right */}
            <Box
                aria-live="polite"
                sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    zIndex: 2,
                    ...glass,
                    borderRadius: '999px',
                    px: 1.5,
                    py: 0.5,
                }}
            >
                <Typography variant="caption" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                    {`${index + 1} / ${count}`}
                </Typography>
            </Box>

            {/* Previous / next arrows */}
            <IconButton
                className="hero-carousel-arrow"
                aria-label="Previous photo"
                onClick={goPrev}
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: 12,
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                    ...glass,
                    color: theme.palette.text.primary,
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.background.paper, 0.8),
                    },
                }}
            >
                <ChevronLeftIcon />
            </IconButton>
            <IconButton
                className="hero-carousel-arrow"
                aria-label="Next photo"
                onClick={goNext}
                sx={{
                    position: 'absolute',
                    top: '50%',
                    right: 12,
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                    ...glass,
                    color: theme.palette.text.primary,
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.background.paper, 0.8),
                    },
                }}
            >
                <ChevronRightIcon />
            </IconButton>

            {/* Pill indicators, bottom center */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: 12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    display: 'flex',
                    gap: 0.75,
                }}
            >
                {carouselImages.map((src, slideIndex) => {
                    const isActive = slideIndex === index;
                    return (
                        <Box
                            key={src}
                            component="button"
                            type="button"
                            aria-label={`Go to photo ${slideIndex + 1}`}
                            aria-current={isActive}
                            onClick={() => goTo(slideIndex)}
                            sx={{
                                width: isActive ? 24 : 8,
                                height: 8,
                                padding: 0,
                                border: 'none',
                                borderRadius: '999px',
                                cursor: 'pointer',
                                backgroundColor: isActive
                                    ? theme.palette.primary.main
                                    : alpha(theme.palette.common.white, 0.55),
                                transition: 'width 300ms ease, background-color 300ms ease',
                                '&:hover': {
                                    backgroundColor: isActive
                                        ? theme.palette.primary.main
                                        : alpha(theme.palette.common.white, 0.85),
                                },
                            }}
                        />
                    );
                })}
            </Box>
        </Box>
    );
};

export default HeroCarousel;
