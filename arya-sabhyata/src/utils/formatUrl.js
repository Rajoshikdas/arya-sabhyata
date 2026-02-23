const getFullUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('https')) return url;
    const baseUrl = 'http://localhost:5000'; // Make sure this matches your backend PORT
    return `${baseUrl}${url}`;
};

export default getFullUrl;
