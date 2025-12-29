import { API_URLS } from '../../core/api/apiConstants';

class AttendanceService {
    async clockIn(payload) {
        try {
            const response = await fetch(API_URLS.clockIn, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Clock in error:', error);
            throw error;
        }
    }

    async clockOut(payload) {
        try {
            const response = await fetch(API_URLS.clockOut, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Clock out error:', error);
            throw error;
        }
    }

    async startBreak(payload) {
        try {
            const response = await fetch(API_URLS.startBreak, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Start break error:', error);
            throw error;
        }
    }

    async stopBreak(payload) {
        try {
            const response = await fetch(API_URLS.stopBreak, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Stop break error:', error);
            throw error;
        }
    }

    async getLogs() {
        try {
            const response = await fetch(API_URLS.attendanceLogs, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP ${response.status}`);
            }

            const data = await response.json();
            // Return data array if success, empty array otherwise
            return data.success === true ? data.data : [];
        } catch (error) {
            console.error('Get logs error:', error);
            throw error;
        }
    }
}

export const attendanceService = new AttendanceService();
