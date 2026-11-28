// Vite equivalent of CRA's require.context: eagerly import every
// carousel image as a URL, keyed by file name (e.g. 'slide1.jpg').
const modules = import.meta.glob('../assets/images/carousel/*.{png,jpg,jpeg,svg}', {
    eager: true,
    query: '?url',
    import: 'default',
});

const images = {};
Object.entries(modules).forEach(([path, url]) => {
    images[path.replace('../assets/images/carousel/', '')] = url;
});

export default images;
