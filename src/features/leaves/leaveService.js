import { apiRequest } from '../../core/api/apiClient';
import { API_URLS } from '../../core/api/apiConstants';

export const leaveService = {
    getLeaves: async () => {
        return await apiRequest(API_URLS.leaves);
    },

    getLeaveTypes: async () => {
        return await apiRequest(API_URLS.leaveTypes);
    },

    applyLeave: async (leaveData) => {
        return await apiRequest(API_URLS.applyLeave, 'POST', leaveData);
    }
};
