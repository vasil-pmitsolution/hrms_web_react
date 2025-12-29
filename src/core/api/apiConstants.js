export const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const API_URLS = {
    login: `${BASE_URL}/user-panel/auth/login`,
    changePassword: `${BASE_URL}/user-panel/auth/change-password`,
    clockIn: `${BASE_URL}/attendance/clock-in`,
    clockOut: `${BASE_URL}/attendance/clock-out`,
    attendanceLogs: `${BASE_URL}/attendance`,
    startBreak: `${BASE_URL}/attendance/break/start`,
    stopBreak: `${BASE_URL}/attendance/break/stop`,
    leaveTypes: `${BASE_URL}/user-panel/leave/types`,
    applyLeave: `${BASE_URL}/user-panel/leave/apply`,
    leaves: `${BASE_URL}/user-panel/leave`,
    notification: `${BASE_URL}/notifications`,
    expenses: `${BASE_URL}/expenses`,
    myExpenses: `${BASE_URL}/expenses/my-expenses`,
    holidays: `${BASE_URL}/user-panel/holidays`,
    orgInfo: `${BASE_URL}/user-panel/company-details`,
};
