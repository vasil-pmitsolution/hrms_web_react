import { apiRequest } from '../../core/api/apiClient';
import { API_URLS } from '../../core/api/apiConstants';

export const profileService = {
    getHolidays: async () => {
        return await apiRequest(API_URLS.holidays);
    },

    getOrgInfo: async () => {
        return await apiRequest(API_URLS.orgInfo);
    },

    // Notifications often sit in Profile or separate
    getNotifications: async (userId) => {
        return await apiRequest(`${API_URLS.notification}${userId}`);
    }
};
