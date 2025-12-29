import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { attendanceService } from '../attendanceService';

const AttendanceContext = createContext();

// Attendance Status Enum
const AttendanceStatus = {
    NOT_CLOCKED_IN: 'notClockedIn',
    CLOCKED_IN: 'clockedIn',
    ON_BREAK: 'onBreak',
    CLOCKED_OUT: 'clockedOut'
};

// Attendance Record Class
class AttendanceRecord {
    constructor(data = {}) {
        this.clockInTime = data.clockInTime || null;
        this.clockOutTime = data.clockOutTime || null;
        this.clockInLocation = data.clockInLocation || null;
        this.clockOutLocation = data.clockOutLocation || null;
        this.workingTime = data.workingTime || null;
        this.status = data.status || '';
        this.breakStartTime = data.breakStartTime || null;
        this.totalBreakTime = data.totalBreakTime || 0;
        this.breaks = data.breaks || [];
        this.isOnBreak = data.isOnBreak || false;
    }
}

// Attendance State Class
class AttendanceState {
    constructor(data = {}) {
        this.status = data.status || AttendanceStatus.NOT_CLOCKED_IN;
        this.records = data.records || [];
        this.isLoading = data.isLoading || false;
    }

    get lastRecord() {
        return this.records.length > 0 ? this.records[this.records.length - 1] : null;
    }

    get clockInTime() {
        return this.lastRecord?.clockInTime || null;
    }

    get clockOutTime() {
        return this.lastRecord?.clockOutTime || null;
    }

    get isClockedIn() {
        return this.status === AttendanceStatus.CLOCKED_IN;
    }

    get isNotClockedIn() {
        return this.status === AttendanceStatus.NOT_CLOCKED_IN;
    }

    get isClockedOut() {
        return this.status === AttendanceStatus.CLOCKED_OUT;
    }

    get isOnBreak() {
        return this.status === AttendanceStatus.ON_BREAK;
    }

    get breakStartTime() {
        return this.lastRecord?.breakStartTime || null;
    }

    get totalBreakTime() {
        return this.lastRecord?.totalBreakTime || 0;
    }

    get totalWorkingTime() {
        if (!this.lastRecord) return 0;

        if (this.isClockedIn && !this.isOnBreak) {
            const now = new Date();
            const elapsedSinceIn = now - this.lastRecord.clockInTime;
            return (elapsedSinceIn / 1000) - this.totalBreakTime;
        }

        if (this.isOnBreak && this.breakStartTime) {
            const elapsedUntilBreak = this.breakStartTime - this.lastRecord.clockInTime;
            return (elapsedUntilBreak / 1000) - this.totalBreakTime;
        }

        return this.lastRecord.workingTime || 0;
    }

    get workingTimeDisplay() {
        if (!this.lastRecord || !this.isToday(this.lastRecord.clockInTime)) {
            return "00:00:00";
        }
        return this.formatDuration(this.totalWorkingTime);
    }

    get breakTimeDisplay() {
        if (!this.lastRecord) return "00:00:00";
        let total = this.totalBreakTime;
        if (this.isOnBreak && this.breakStartTime) {
            total += (new Date() - this.breakStartTime) / 1000;
        }
        return this.formatDuration(total);
    }

    get clockInDisplay() {
        if (!this.lastRecord) return "--:--";
        const time = this.lastRecord.clockInTime;
        return this.formatTime12Hour(time);
    }

    get clockOutDisplay() {
        if (!this.lastRecord || !this.lastRecord.clockOutTime) return "--:--";
        const time = this.lastRecord.clockOutTime;
        return this.formatTime12Hour(time);
    }

    get lastActionDisplay() {
        if (!this.lastRecord) return "Not available";
        const time = this.lastRecord.clockInTime;
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const clockInDate = new Date(time.getFullYear(), time.getMonth(), time.getDate());

        if (clockInDate.getTime() === today.getTime()) {
            return this.formatTime12Hour(time);
        } else if (clockInDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
            return "yesterday";
        } else {
            return `${time.getDate().toString().padStart(2, '0')}/${(time.getMonth() + 1).toString().padStart(2, '0')}/${time.getFullYear()}`;
        }
    }

    isToday(date) {
        const now = new Date();
        return date.getFullYear() === now.getFullYear() &&
            date.getMonth() === now.getMonth() &&
            date.getDate() === now.getDate();
    }

    formatDuration(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    formatTime12Hour(time) {
        const hour = time.getHours() === 0 ? 12 : (time.getHours() > 12 ? time.getHours() - 12 : time.getHours());
        const minute = time.getMinutes().toString().padStart(2, '0');
        const period = time.getHours() >= 12 ? 'PM' : 'AM';
        return `${hour.toString().padStart(2, '0')}:${minute} ${period}`;
    }
}

export const AttendanceProvider = ({ children }) => {
    const [attendanceState, setAttendanceState] = useState(new AttendanceState());
    const timerRef = useRef(null);

    // Fetch logs and update state
    const fetchLogs = async () => {
        try {
            setAttendanceState(prev => new AttendanceState({ ...prev, isLoading: true }));
            const logsData = await attendanceService.getLogs();

            const records = logsData.map(data => {
                // Parse according to Flutter AttendanceLogModel structure
                const log = {
                    id: data.id?.toString() || '',
                    date: data.date ? new Date(data.date) : new Date(),
                    status: data.status?.toString() || '',
                    clockIn: data.clockIn?.time ? {
                        time: new Date(data.clockIn.time),
                        location: data.clockIn.location
                    } : null,
                    clockOut: data.clockOut?.time ? {
                        time: new Date(data.clockOut.time),
                        location: data.clockOut.location
                    } : null,
                    totalHours: data.totalHours,
                    workingHours: data.currentWorkingHours ? {
                        total: data.currentWorkingHours.total || 0,
                        isOnBreak: data.currentWorkingHours.isOnBreak || false,
                        breakStartTime: data.currentWorkingHours.breakStartTime ? new Date(data.currentWorkingHours.breakStartTime) : null
                    } : null,
                    breaks: (data.breaks || []).map(b => ({
                        startTime: new Date(b.startTime),
                        endTime: b.endTime ? new Date(b.endTime) : null,
                        type: b.type || '',
                        duration: b.duration || 0
                    }))
                };

                return new AttendanceRecord({
                    clockInTime: log.clockIn?.time || log.date,
                    clockOutTime: log.clockOut?.time || null,
                    clockInLocation: log.clockIn?.location || null,
                    clockOutLocation: log.clockOut?.location || null,
                    workingTime: log.totalHours ? log.totalHours * 3600 : (
                        log.clockOut?.time && log.clockIn?.time ?
                            (log.clockOut.time - log.clockIn.time) / 1000 : null
                    ),
                    status: log.status,
                    breakStartTime: log.workingHours?.breakStartTime || null,
                    totalBreakTime: log.breaks.reduce((sum, b) => {
                        if (b.endTime) {
                            return sum + (b.endTime - b.startTime) / 1000;
                        }
                        return sum;
                    }, 0),
                    breaks: log.breaks,
                    isOnBreak: log.workingHours?.isOnBreak || false
                });
            });

            records.sort((a, b) => a.clockInTime - b.clockInTime);

            let status = AttendanceStatus.NOT_CLOCKED_IN;
            if (records.length > 0) {
                const lastRecord = records[records.length - 1];
                const now = new Date();
                const isToday = lastRecord.clockInTime.toDateString() === now.toDateString();

                if (isToday) {
                    if (!lastRecord.clockOutTime) {
                        status = lastRecord.isOnBreak ? AttendanceStatus.ON_BREAK : AttendanceStatus.CLOCKED_IN;
                    } else {
                        status = AttendanceStatus.CLOCKED_OUT;
                    }
                }
            }

            setAttendanceState(new AttendanceState({
                status,
                records,
                isLoading: false
            }));
        } catch (error) {
            console.error('Error fetching logs:', error);
            setAttendanceState(prev => new AttendanceState({ ...prev, isLoading: false }));
        }
    };

    useEffect(() => {
        fetchLogs();

        // Timer for live updates
        const startTimer = () => {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = setInterval(() => {
                // Force re-render by creating new state instance
                setAttendanceState(prevState => {
                    const newState = new AttendanceState({
                        status: prevState.status,
                        records: prevState.records,
                        isLoading: prevState.isLoading
                    });
                    return newState;
                });
            }, 1000);
        };

        startTimer();

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const clockIn = async (location) => {
        try {
            const payload = {
                location: {
                    coordinates: {
                        latitude: 19.0760,
                        longitude: 72.8777,
                        accuracy: 10,
                    },
                    type: "OFFICE",
                    address: location.address || "Web Location",
                },
                verification: { method: "GPS" },
                deviceInfo: {
                    deviceId: "web-device-123",
                    platform: "Web",
                    deviceModel: "Browser",
                    osVersion: "1.0",
                },
            };

            await attendanceService.clockIn(payload);
            await fetchLogs();
        } catch (error) {
            throw error;
        }
    };

    const clockOut = async (location) => {
        try {
            const payload = {
                location: {
                    coordinates: {
                        latitude: location.latitude,
                        longitude: location.longitude,
                        accuracy: location.accuracy,
                    },
                    type: "OFFICE",
                },
            };

            await attendanceService.clockOut(payload);
            await fetchLogs();
        } catch (error) {
            throw error;
        }
    };

    const startBreak = async (type) => {
        if (attendanceState.isClockedIn && attendanceState.lastRecord) {
            try {
                const payload = { breakType: type };
                await attendanceService.startBreak(payload);
                await fetchLogs();
            } catch (error) {
                throw error;
            }
        }
    };

    const stopBreak = async (location) => {
        if (attendanceState.isOnBreak) {
            try {
                const payload = {
                    location: {
                        latitude: location.latitude || 19.0760,
                        longitude: location.longitude || 72.8777,
                        accuracy: 10,
                    },
                };
                await attendanceService.stopBreak(payload);
                await fetchLogs();
            } catch (error) {
                throw error;
            }
        }
    };

    return (
        <AttendanceContext.Provider value={{
            attendanceState,
            clockIn,
            clockOut,
            startBreak,
            stopBreak
        }}>
            {children}
        </AttendanceContext.Provider>
    );
};

export const useAttendance = () => useContext(AttendanceContext);
