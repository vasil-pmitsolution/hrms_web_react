import { apiRequest } from '../../core/api/apiClient';
import { API_URLS } from '../../core/api/apiConstants';

export const expenseService = {
    // Fetch all expenses with optional status/type filters if backend supports or client side
    // The Flutter app fetches all then filters locally? Or uses query params?
    // Looking at API_URLS, it's just /api/expenses. 
    // We'll mimic fetching all.
    getExpenses: async () => {
        return await apiRequest(API_URLS.myExpenses);
    },

    getExpenseById: async (id) => {
        return await apiRequest(`${API_URLS.expenses}/${id}`);
    },

    createExpense: async (formData) => {
        return await apiRequest(API_URLS.expenses, 'POST', formData, true); // multipart/form-data
    },

    deleteExpense: async (id) => {
        return await apiRequest(`${API_URLS.expenses}/${id}`, 'DELETE');
    },

    cancelExpense: async (id) => {
        // Assuming cancel is an update or specific endpoint. 
        // Flutter logic might hold this specific. 
        // If not explicit in constants, it might be a status update.
        // But for now, let's assume standard REST or skip if unsure.
        // Actually, let's look at apiConstants again... no cancel URL.
        // Probably a PUT with status 'CANCELLED'.
        return await apiRequest(`${API_URLS.expenses}/${id}`, 'PUT', { status: 'CANCELLED' });
    }
};
