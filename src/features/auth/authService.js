import { API_URLS } from '../../core/api/apiConstants';

export const login = async (phone, password) => {
    try {
        const response = await fetch("https://hrms.easybilling.co.in/api/user-panel/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                identifier: phone,
                password: password
            }),
        });

        const data = await response.json();

        // Handle different response scenarios
        if (!response.ok) {
            return {
                success: false,
                message: data.message || `HTTP ${response.status}: ${response.statusText}`
            };
        }

        return data;
    } catch (error) {
        console.error("Login error:", error);

        // Handle CORS and network errors
        if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
            return {
                success: false,
                message: 'Unable to connect to server. Please check your internet connection or contact support.'
            };
        }

        return { success: false, message: error.message || 'Login failed' };
    }
};
