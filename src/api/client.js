
export const BASE_URL = 'https://zettaheadlines.com/api/v1';


async function request(endpoint, includeMeta = false) {
    const url = `${BASE_URL}/${endpoint}`;
    console.log('API request:', url);

    let response;

    try {
        response = await fetch(url);
    } catch (error) {
        console.error('Network error:', error);
        throw new Error('Cannot connect to the server.');
    }

    const body = await response.text();
    console.log('API status:', response.status);
    console.log('API response:', body.slice(0, 1000));

    let result;

    try {
        result = JSON.parse(body);
    } catch {
        throw new Error(
            `Invalid server response (HTTP ${response.status}). Check the API URL and PHP server logs.`
        );
    }

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || `Request failed (${response.status})`
        );
    }

    return includeMeta ? result : result.data;
}



export const api = {
    home: () => request('home.php'),

    categories: (homepageOnly = false) =>
        request(`categories.php${homepageOnly ? '?homepage_only=1' : ''}`),

    subcategories: (categoryId) =>
        request(
            `subcategories.php${categoryId ? `?category_id=${encodeURIComponent(categoryId)}` : ''
            }`
        ),

    posts: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`posts.php${query ? `?${query}` : ''}`);
    },

    latest: (page = 1, limit = 10) =>
        request(`latest.php?page=${page}&limit=${limit}`),

    featured: (page = 1, limit = 10) =>
        request(`featured.php?page=${page}&limit=${limit}`),

    trending: (page = 1, limit = 10) =>
        request(`trending.php?page=${page}&limit=${limit}`),

    videos: (page = 1, limit = 10) =>
        request(`videos.php?page=${page}&limit=${limit}`),

    article: (slug) =>
        request(`post-details.php?slug=${encodeURIComponent(slug)}`),

    search: (query, page = 1, limit = 10) =>
        request(
            `search.php?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
        ),

    pages: (slug) =>
        request(`pages.php${slug ? `?slug=${encodeURIComponent(slug)}` : ''}`),

    postsPage: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`posts.php${query ? `?${query}` : ''}`, true);
    },

};
