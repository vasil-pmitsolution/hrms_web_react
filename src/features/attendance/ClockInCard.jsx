import React, { useState, useEffect } from 'react';
import { useAttendance } from './context/AttendanceContext';
import { LogOut, LogIn, Play, Pause, Utensils, Coffee, User, MoreHorizontal, Clock, AlertCircle } from 'lucide-react';

// Time Card Component
const TimeCard = ({ value, unit }) => (
    <div style={{
        padding: '12px 24px',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: '70px'
    }}>
        <span style={{
            fontSize: '24px',
            fontWeight: '700',
            color: 'var(--text-primary)',
            lineHeight: '1.3'
        }}>{value}</span>
        <span style={{
            fontSize: '14px',
            fontWeight: '500',
            color: 'var(--neutral-gray)',
            lineHeight: '1.3'
        }}>{unit}</span>
    </div>
);

const ClockInCard = () => {
    const { attendanceState, clockIn, clockOut, startBreak, stopBreak } = useAttendance();
    const [showBreakModal, setShowBreakModal] = useState(false);
    const [showAttendanceModal, setShowAttendanceModal] = useState(false);
    const [modalData, setModalData] = useState({
        isClockIn: true,
        location: null,
        capturedTime: null,
        isLoading: false,
        error: null
    });

    // Local timer for UI updates
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedDate = currentTime.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    // Calculate time parts from state
    const timeParts = attendanceState.workingTimeDisplay?.split(':') || ['00', '00', '00'];
    const breakParts = attendanceState.breakTimeDisplay?.split(':') || ['00', '00', '00'];

    const getCurrentLocation = async () => {
        return new Promise(async (resolve, reject) => {
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition(
                    async (position) => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;

                        // Try to get address using reverse geocoding
                        let address = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
                        let city = 'Current Location';

                        try {
                            // Using Nominatim (OpenStreetMap) for reverse geocoding
                            const response = await fetch(
                                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
                                {
                                    headers: {
                                        'User-Agent': 'HRMS-Web-App/1.0'
                                    }
                                }
                            );

                            if (response.ok) {
                                const data = await response.json();
                                if (data && data.display_name) {
                                    address = data.display_name;
                                    city = data.address?.city || data.address?.town || data.address?.village || 'Unknown City';
                                }
                            }
                        } catch (error) {
                            console.log('Reverse geocoding failed, using coordinates');
                        }

                        const location = {
                            latitude: lat,
                            longitude: lng,
                            address: address,
                            city: city
                        };
                        resolve(location);
                    },
                    (error) => {
                        console.error("Geolocation error", error);
                        // Fallback to default location
                        const defaultLocation = {
                            latitude: 19.0760,
                            longitude: 72.8777,
                            address: 'Mumbai, Maharashtra, India',
                            city: 'Mumbai'
                        };
                        resolve(defaultLocation);
                    },
                    { timeout: 10000, enableHighAccuracy: true }
                );
            } else {
                const defaultLocation = {
                    latitude: 19.0760,
                    longitude: 72.8777,
                    address: 'Mumbai, Maharashtra, India',
                    city: 'Mumbai'
                };
                resolve(defaultLocation);
            }
        });
    };

    const handleMainAction = async () => {
        if (attendanceState.isClockedOut) return;

        const isClockIn = !attendanceState.isClockedIn;

        // Show attendance modal
        setModalData({
            isClockIn,
            location: null,
            capturedTime: null,
            isLoading: true,
            error: null
        });
        setShowAttendanceModal(true);

        try {
            // Get location
            const location = await getCurrentLocation();

            // Capture current time
            const now = new Date();
            const capturedTime = now.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });

            setModalData(prev => ({
                ...prev,
                location,
                capturedTime,
                isLoading: false
            }));

            // Auto process after showing location for 1 second
            setTimeout(async () => {
                try {
                    setModalData(prev => ({ ...prev, isLoading: true }));

                    if (isClockIn) {
                        await clockIn(location);
                    } else {
                        await clockOut(location);
                    }

                    // Success - close modal
                    setShowAttendanceModal(false);
                } catch (error) {
                    setModalData(prev => ({
                        ...prev,
                        isLoading: false,
                        error: error.message || 'Failed to mark attendance'
                    }));
                }
            }, 1500);

        } catch (error) {
            setModalData(prev => ({
                ...prev,
                isLoading: false,
                error: 'Failed to get location'
            }));
        }
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
            borderRadius: '20px',
            border: '1px solid rgba(0,0,0,0.1)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            backdropFilter: 'blur(20px)',
            padding: '32px',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            minHeight: '500px'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
            }}>
                <div>
                    <h2 style={{
                        fontSize: '24px',
                        fontWeight: '800',
                        color: 'var(--text-primary)',
                        margin: '0 0 4px 0',
                        background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Attendance Tracker
                    </h2>
                    <p style={{
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        margin: 0,
                        fontWeight: '500'
                    }}>
                        Track your working hours
                    </p>
                </div>
                <div style={{
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    fontWeight: '600',
                    background: 'rgba(0,0,0,0.05)',
                    padding: '8px 16px',
                    borderRadius: '20px'
                }}>
                    {formattedDate}
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '32px',
                flex: 1
            }}>
                {/* Time Display Section */}
                <div style={{
                    textAlign: 'center',
                    padding: '24px',
                    background: 'rgba(255,255,255,0.8)',
                    borderRadius: '16px',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0,0,0,0.05)'
                }}>
                    <div style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-secondary)',
                        marginBottom: '16px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Total Working Hours
                    </div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '16px',
                        marginBottom: '24px'
                    }}>
                        <TimeCard value={timeParts[0]} unit="Hours" />
                        <span style={{ fontSize: '32px', fontWeight: '700', color: 'var(--text-primary)' }}>:</span>
                        <TimeCard value={timeParts[1]} unit="Minutes" />
                        <span style={{ fontSize: '32px', fontWeight: '700', color: 'var(--text-primary)' }}>:</span>
                        <TimeCard value={timeParts[2]} unit="Seconds" />
                    </div>

                    {/* Progress Bar */}
                    <div style={{ width: '70%', margin: '0 auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                            <span>Daily Progress</span>
                            <span>{Math.round(Math.min(100, (attendanceState.totalWorkingTime / 28800) * 100))}%</span>
                        </div>
                        <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: '4px' }}>
                            <div style={{
                                width: `${Math.min(100, (attendanceState.totalWorkingTime / 28800) * 100)}%`,
                                height: '100%',
                                backgroundColor: (() => {
                                    const percentage = Math.min(100, (attendanceState.totalWorkingTime / 28800) * 100) / 100;
                                    // Interpolate from red (0, 100, 50) to green (120, 100, 50) in HSL
                                    const hue = 0 + (120 - 0) * percentage;
                                    return `hsl(${hue}, 100%, 50%)`;
                                })(),
                                borderRadius: '4px',
                                transition: 'width 0.3s ease, background-color 0.3s ease'
                            }}></div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                    gap: '16px'
                }}>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 16px',
                        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05))',
                        borderRadius: '12px',
                        border: '1px solid rgba(34, 197, 94, 0.2)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{ fontSize: '20px', fontWeight: '800', color: '#16A34A', marginBottom: '4px' }}>
                            {timeParts[0]}h {timeParts[1]}m
                        </div>
                        <div style={{ fontSize: '12px', color: '#16A34A', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Worked
                        </div>
                    </div>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 16px',
                        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05))',
                        borderRadius: '12px',
                        border: '1px solid rgba(245, 158, 11, 0.2)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{ fontSize: '20px', fontWeight: '800', color: '#D97706', marginBottom: '4px' }}>
                            {breakParts[0]}h {breakParts[1]}m
                        </div>
                        <div style={{ fontSize: '12px', color: '#D97706', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Break
                        </div>
                    </div>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 16px',
                        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05))',
                        borderRadius: '12px',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{ fontSize: '20px', fontWeight: '800', color: '#2563EB', marginBottom: '4px' }}>
                            {attendanceState.totalWorkingTime > 0 ? Math.round((attendanceState.totalWorkingTime / 28800) * 100) : 0}%
                        </div>
                        <div style={{ fontSize: '12px', color: '#2563EB', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Efficiency
                        </div>
                    </div>
                    <div style={{
                        textAlign: 'center',
                        padding: '20px 16px',
                        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05))',
                        borderRadius: '12px',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <div style={{ fontSize: '20px', fontWeight: '800', color: '#DC2626', marginBottom: '4px' }}>
                            {Math.max(0, 8 - (attendanceState.totalWorkingTime / 3600)).toFixed(1)}h
                        </div>
                        <div style={{ fontSize: '12px', color: '#DC2626', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Remaining
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div style={{
                marginTop: '32px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
            }}>
                {/* Main Action Button */}
                {!attendanceState.isOnBreak && (
                    <button
                        onClick={handleMainAction}
                        disabled={attendanceState.isClockedOut || attendanceState.isLoading}
                        style={{
                            width: '100%',
                            maxWidth: '300px',
                            height: '56px',
                            background: attendanceState.isClockedOut
                                ? 'var(--neutral-gray)'
                                : (attendanceState.isClockedIn
                                    ? 'linear-gradient(135deg, #F59E0B, #D97706)'
                                    : 'linear-gradient(135deg, var(--primary-color), #7C3AED)'),
                            color: 'white',
                            border: 'none',
                            borderRadius: '16px',
                            fontSize: '18px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            cursor: attendanceState.isClockedOut ? 'not-allowed' : 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: attendanceState.isClockedOut ? 'none' : '0 8px 24px rgba(108, 1, 138, 0.3)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                        onMouseOver={(e) => {
                            if (!attendanceState.isClockedOut) {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 12px 32px rgba(108, 1, 138, 0.4)';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (!attendanceState.isClockedOut) {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(108, 1, 138, 0.3)';
                            }
                        }}
                    >
                        {attendanceState.isClockedIn ? <LogOut size={24} /> : <LogIn size={24} />}
                        {attendanceState.isLoading ? 'Processing...' : (
                            attendanceState.isClockedOut ? 'Completed' : (attendanceState.isClockedIn ? 'Clock Out' : 'Clock In')
                        )}
                    </button>
                )}

                {/* Break Action Button */}
                {(attendanceState.isClockedIn || attendanceState.isOnBreak) && (
                    <button
                        onClick={() => {
                            if (attendanceState.isOnBreak) {
                                if (confirm("End Break?")) stopBreak({ latitude: 19.0760, longitude: 72.8777, address: 'Default Location' });
                            } else {
                                setShowBreakModal(true);
                            }
                        }}
                        style={{
                            width: '100%',
                            maxWidth: '300px',
                            height: '56px',
                            backgroundColor: 'rgba(255,255,255,0.9)',
                            color: attendanceState.isOnBreak ? 'var(--danger-color)' : 'var(--primary-color)',
                            border: `2px solid ${attendanceState.isOnBreak ? 'var(--danger-color)' : 'var(--primary-color)'}`,
                            borderRadius: '16px',
                            fontSize: '18px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = attendanceState.isOnBreak ? 'rgba(220, 38, 38, 0.1)' : 'rgba(108, 1, 138, 0.1)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.9)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        {attendanceState.isOnBreak ? <Play size={24} /> : <Pause size={24} />}
                        {attendanceState.isOnBreak ? 'Stop Break' : 'Take Break'}
                    </button>
                )}

                {/* Status Display */}
                {attendanceState.clockInTime && (
                    <div style={{
                        textAlign: 'center',
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        fontWeight: '500',
                        marginTop: '8px'
                    }}>
                        {attendanceState.isClockedIn
                            ? `Clocked in at ${attendanceState.lastActionDisplay}`
                            : `Last clocked in ${attendanceState.lastActionDisplay}`
                        }
                    </div>
                )}
            </div>

            {/* Attendance Modal */}
            {showAttendanceModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 3000,
                    backdropFilter: 'blur(8px)'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.95)',
                        borderRadius: '24px',
                        padding: '32px',
                        width: '90%',
                        maxWidth: '500px',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                        animation: 'modalSlideIn 0.3s ease-out'
                    }}>
                        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                background: modalData.isLoading
                                    ? 'linear-gradient(135deg, #F59E0B, #D97706)'
                                    : modalData.error
                                        ? 'linear-gradient(135deg, #EF4444, #DC2626)'
                                        : 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 16px',
                                boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
                            }}>
                                {modalData.isLoading ? (
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        border: '3px solid rgba(255,255,255,0.3)',
                                        borderTop: '3px solid white',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite'
                                    }} />
                                ) : modalData.error ? (
                                    <AlertCircle size={32} color="white" />
                                ) : (
                                    modalData.isClockIn ? <LogIn size={32} color="white" /> : <LogOut size={32} color="white" />
                                )}
                            </div>
                            <h2 style={{
                                fontSize: '24px',
                                fontWeight: '800',
                                color: 'var(--text-primary)',
                                margin: '0 0 8px 0'
                            }}>
                                {modalData.isLoading ? 'Marking Attendance...' :
                                    modalData.error ? 'Attendance Failed' :
                                        'Attendance Marked!'}
                            </h2>
                            <p style={{
                                color: 'var(--text-secondary)',
                                fontSize: '16px',
                                margin: 0
                            }}>
                                {modalData.isLoading ? 'Please wait while we process your attendance' :
                                    modalData.error ? modalData.error :
                                        'Your attendance has been recorded successfully'}
                            </p>
                        </div>

                        {/* Time Cards */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '24px',
                            marginBottom: '24px'
                        }}>
                            <div style={{
                                textAlign: 'center',
                                padding: '16px',
                                background: 'rgba(255,255,255,0.8)',
                                borderRadius: '12px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(0,0,0,0.05)',
                                minWidth: '100px'
                            }}>
                                <div style={{
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    color: 'var(--text-primary)',
                                    marginBottom: '4px'
                                }}>
                                    {modalData.isClockIn ? (modalData.capturedTime || '--:--') : (attendanceState.clockInDisplay || '--:--')}
                                </div>
                                <div style={{
                                    fontSize: '12px',
                                    color: 'var(--text-secondary)',
                                    fontWeight: '600',
                                    textTransform: 'uppercase'
                                }}>
                                    Check In
                                </div>
                            </div>
                            <div style={{
                                textAlign: 'center',
                                padding: '16px',
                                background: 'rgba(255,255,255,0.8)',
                                borderRadius: '12px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(0,0,0,0.05)',
                                minWidth: '100px'
                            }}>
                                <div style={{
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    color: 'var(--text-primary)',
                                    marginBottom: '4px'
                                }}>
                                    {!modalData.isClockIn ? (modalData.capturedTime || '--:--') : '--:--'}
                                </div>
                                <div style={{
                                    fontSize: '12px',
                                    color: 'var(--text-secondary)',
                                    fontWeight: '600',
                                    textTransform: 'uppercase'
                                }}>
                                    Check Out
                                </div>
                            </div>
                        </div>

                        {/* Location Info */}
                        {modalData.location && (
                            <div style={{
                                padding: '16px',
                                background: 'rgba(255,255,255,0.8)',
                                borderRadius: '12px',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(0,0,0,0.05)',
                                marginBottom: '16px'
                            }}>
                                <div style={{
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: 'var(--text-primary)',
                                    marginBottom: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    📍 Current Location
                                </div>
                                <div style={{
                                    fontSize: '13px',
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.4',
                                    marginBottom: '4px'
                                }}>
                                    {modalData.location.address}
                                </div>
                                <div style={{
                                    fontSize: '12px',
                                    color: 'var(--neutral-gray)',
                                    fontWeight: '500'
                                }}>
                                    📍 {modalData.location.city} • {modalData.location.latitude.toFixed(4)}, {modalData.location.longitude.toFixed(4)}
                                </div>
                            </div>
                        )}

                        {/* Map */}
                        {modalData.location && (
                            <div style={{
                                height: '200px',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                marginBottom: '24px',
                                border: '1px solid rgba(0,0,0,0.1)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                <iframe
                                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${modalData.location.longitude - 0.01},${modalData.location.latitude - 0.01},${modalData.location.longitude + 0.01},${modalData.location.latitude + 0.01}&layer=mapnik&marker=${modalData.location.latitude},${modalData.location.longitude}`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        border: 'none'
                                    }}
                                    title="Location Map"
                                />
                            </div>
                        )}

                        {/* Close Button */}
                        {!modalData.isLoading && (
                            <button
                                onClick={() => setShowAttendanceModal(false)}
                                style={{
                                    width: '100%',
                                    padding: '16px',
                                    background: modalData.error
                                        ? 'linear-gradient(135deg, #EF4444, #DC2626)'
                                        : 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(108, 1, 138, 0.3)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {modalData.error ? 'Try Again' : 'Continue'}
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Break Selection Modal (Simple Implementation) */}
            {showBreakModal && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    zIndex: 2000
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        width: '100%',
                        borderTopLeftRadius: '24px',
                        borderTopRightRadius: '24px',
                        padding: '24px',
                        animation: 'slideUp 0.3s ease-out'
                    }}>
                        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Select Break Type</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Choose your break type to continue.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                { icon: Utensils, label: 'Lunch Break', type: 'LUNCH', color: '#F59E0B' },
                                { icon: Coffee, label: 'Tea / Coffee Break', type: 'TEA', color: '#8B4513' },
                                { icon: User, label: 'Personal Break', type: 'PERSONAL', color: 'var(--primary-color)' },
                                { icon: MoreHorizontal, label: 'Other', type: 'OTHER', color: 'var(--neutral-gray)' }
                            ].map(option => (
                                <button
                                    key={option.type}
                                    onClick={() => {
                                        startBreak(option.type);
                                        setShowBreakModal(false);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '16px',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '12px',
                                        background: 'white',
                                        gap: '16px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <option.icon color={option.color} size={24} />
                                    <span style={{ fontWeight: '600', fontSize: '16px' }}>{option.label}</span>
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setShowBreakModal(false)}
                            style={{
                                width: '100%',
                                padding: '16px',
                                marginTop: '24px',
                                border: '1px solid var(--border-color)',
                                background: 'white',
                                borderRadius: '12px',
                                fontWeight: '600'
                            }}
                        >Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClockInCard;
