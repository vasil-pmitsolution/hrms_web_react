export const getAuthToken = () => {
    return localStorage.getItem('token');
};

export const apiRequest = async (endpoint, method = 'GET', body = null, isMultipart = false) => {
    const token = getAuthToken();
    const headers = {};

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    if (!isMultipart) {
        headers['Content-Type'] = 'application/json';
    }

    const config = {
        method,
        headers,
    };

    if (body) {
        config.body = isMultipart ? body : JSON.stringify(body);
    }

    try {
        const response = await fetch(endpoint, config);

        // Handle unauthorized (session expired)
        if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
            throw new Error('Session expired');
        }

        const data = await response.json();

        // The Flutter app generally expects { success: true, data: ... } or { status: true ... }
        // We will return the full payload so services can parse it
        return data;

    } catch (error) {
        console.error(`API Error [${method} ${endpoint}]:`, error);
        throw error;
    }
};
