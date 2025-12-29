import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, X } from 'lucide-react';
import { attendanceService } from '../attendanceService';

const AttendanceLogsScreen = () => {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(null);
    const [records, setRecords] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        setIsLoading(true);
        try {
            const data = await attendanceService.getLogs();
            if (Array.isArray(data)) {
                const mappedRecords = data.map(r => ({
                    date: new Date(r.date),
                    clockIn: r.clockIn && r.clockIn.time ? new Date(r.clockIn.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-',
                    clockOut: r.clockOut && r.clockOut.time ? new Date(r.clockOut.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-',
                    status: r.status || 'ABSENT'
                }));
                setRecords(mappedRecords);
            } else {
                setRecords([]);
            }
        } catch (err) {
            console.error(err);
            setError('Failed to fetch logs');
            setRecords([]);
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (date) => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
    };

    const getStatusColor = (status) => {
        if (!status) return 'var(--danger-color)';
        switch (status.toUpperCase()) {
            case 'PRESENT': return '#10B981'; // Green
            case 'LATE': return '#F59E0B'; // Orange
            case 'ON_TIME': return '#3B82F6'; // Blue
            case 'HALF_DAY': return '#9333EA'; // Purple
            case 'ABSENT': return '#EF4444'; // Red
            default: return 'var(--text-primary)';
        }
    };

    const getStatusText = (status) => {
        return status ? status.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase()) : '-';
    };

    const filteredRecords = selectedDate
        ? records.filter(r => r.date.toDateString() === selectedDate.toDateString())
        : records;

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* AppBar */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
                backdropFilter: 'blur(20px)',
                padding: '20px 24px 0 24px',
                borderBottom: '1px solid rgba(0,0,0,0.1)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            border: 'none',
                            background: 'rgba(0,0,0,0.05)',
                            borderRadius: '12px',
                            padding: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
                    >
                        <ArrowLeft size={24} color="var(--text-primary)" />
                    </button>
                    <div>
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: '800',
                            margin: 0,
                            background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            {selectedDate ? `Logs - ${formatDate(selectedDate)}` : 'Attendance Logs'}
                        </h1>
                        <p style={{
                            margin: '4px 0 0 0',
                            color: 'var(--text-secondary)',
                            fontSize: '16px',
                            fontWeight: '500'
                        }}>
                            Track your attendance history
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '16px'
                }}>
                    {selectedDate && (
                        <button
                            onClick={() => setSelectedDate(null)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                background: 'rgba(239, 68, 68, 0.1)',
                                color: '#ef4444',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                        >
                            Clear Filter
                        </button>
                    )}
                    <button
                        onClick={() => alert('Date Picker not implemented')}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            background: 'var(--primary-color)',
                            color: 'white',
                            border: 'none',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 8px rgba(108, 1, 138, 0.2)'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(108, 1, 138, 0.3)'}
                        onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(108, 1, 138, 0.2)'}
                    >
                        Select Date
                    </button>
                </div>
            </div>

            {/* List */}
            <div style={{
                flex: 1,
                padding: '24px',
                background: 'transparent'
            }}>
                <div style={{
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {isLoading ? (
                        <div style={{
                            textAlign: 'center',
                            marginTop: '40px',
                            padding: '40px',
                            background: 'rgba(255,255,255,0.8)',
                            borderRadius: '16px',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                border: '3px solid var(--primary-color)',
                                borderTop: '3px solid transparent',
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite',
                                margin: '0 auto 16px'
                            }} />
                            Loading attendance records...
                        </div>
                    ) : filteredRecords.length > 0 ? (
                        <div style={{
                            background: 'rgba(255,255,255,0.8)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                        }}>
                            {/* Table Header */}
                            <div style={{
                                background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                                padding: '16px 20px',
                                display: 'flex',
                                borderBottom: '1px solid rgba(0,0,0,0.05)'
                            }}>
                                <div style={{ flex: 1, fontSize: '14px', fontWeight: '700', color: '#374151' }}>📅 Date</div>
                                <div style={{ flex: 1, fontSize: '14px', fontWeight: '700', color: '#374151' }}>🕐 Clock In</div>
                                <div style={{ flex: 1, fontSize: '14px', fontWeight: '700', color: '#374151' }}>🕕 Clock Out</div>
                                <div style={{ flex: 1, fontSize: '14px', fontWeight: '700', color: '#374151' }}>📊 Status</div>
                            </div>

                            {/* Records */}
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                {filteredRecords.map((record, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            display: 'flex',
                                            padding: '20px',
                                            backgroundColor: idx % 2 === 0 ? 'rgba(255,255,255,0.6)' : 'rgba(248,250,252,0.6)',
                                            borderBottom: idx < filteredRecords.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
                                            transition: 'all 0.2s ease',
                                            animation: `fadeInUp 0.5s ease-out ${idx * 0.05}s both`,
                                            transform: 'translateY(10px)',
                                            opacity: 0
                                        }}
                                    >
                                        <div style={{ flex: 1, fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                                            {formatDate(record.date)}
                                        </div>
                                        <div style={{ flex: 1, fontSize: '14px', color: '#374151' }}>
                                            {record.clockIn}
                                        </div>
                                        <div style={{ flex: 1, fontSize: '14px', color: '#374151' }}>
                                            {record.clockOut}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <span style={{
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                color: 'white',
                                                backgroundColor: getStatusColor(record.status),
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                                boxShadow: `0 2px 8px ${getStatusColor(record.status)}40`
                                            }}>
                                                {getStatusText(record.status)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: '400px',
                            background: 'rgba(255,255,255,0.8)',
                            borderRadius: '20px',
                            backdropFilter: 'blur(10px)',
                            padding: '40px',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                        }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
                                borderRadius: '50%',
                                marginBottom: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '48px',
                                boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
                            }}>
                                📊
                            </div>
                            <h3 style={{
                                margin: '0 0 8px 0',
                                color: 'var(--text-primary)',
                                fontSize: '24px',
                                fontWeight: '700'
                            }}>No attendance records</h3>
                            <p style={{
                                margin: 0,
                                color: 'var(--text-secondary)',
                                fontSize: '16px',
                                textAlign: 'center',
                                maxWidth: '300px'
                            }}>Your attendance history will appear here</p>
                        </div>
                    )}
                </div>
            </div>

            <style>
                {`
                    @keyframes fadeInUp {
                        to {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
};

export default AttendanceLogsScreen;
