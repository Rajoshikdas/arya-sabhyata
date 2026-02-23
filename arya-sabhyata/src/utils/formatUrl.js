const getFullUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('https')) return url;
    const baseUrl = 'https://landing-page-02pm.onrender.com'; // Make sure this matches your backend PORT
    return `${baseUrl}${url}`;
};

export default getFullUrl;
