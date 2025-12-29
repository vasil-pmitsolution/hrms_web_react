import React, { useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { attendanceService } from '../attendance/attendanceService';
import { useAttendance } from '../attendance/context/AttendanceContext';
import Layout from './Layout';
import ClockInCard from '../attendance/ClockInCard';
import HeroSection from './components/HeroSection';
import RecentExpensesSection from './components/RecentExpensesSection';
import LeaveBalancesSection from './components/LeaveBalancesSection';
import HomeTaskSection from './components/HomeTaskSection';
import AnnouncementsSection from './components/AnnouncementsSection';
import ExpensesScreen from '../expenses/ExpensesScreen';
import LeavesScreen from '../leaves/LeavesScreen';

const LandingScreen = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { attendanceState } = useAttendance();
    const view = searchParams.get('view');

    // In real app, get user name from Auth Context
    const [userName, setUserName] = React.useState("Rakesh Kumar");
    const [userDesignation, setUserDesignation] = React.useState("Software Developer");
    const [userStatus, setUserStatus] = React.useState("Active Employee");
    const [userLocation, setUserLocation] = React.useState("On-site");
    const [todayStats, setTodayStats] = React.useState({
        workingHours: 0,
        breakTime: 0,
        efficiency: 0
    });
    const [monthlyStats, setMonthlyStats] = React.useState({
        totalHours: 0,
        avgDaily: 0,
        overtime: 0
    });

    React.useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserName(user.name || user.firstName || "Rakesh Kumar");
                setUserDesignation(user.designation || user.role || user.position || "Software Developer");
                setUserStatus(user.status || "Active Employee");
                setUserLocation(user.location || "On-site");
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }

        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const logs = await attendanceService.getLogs();
            if (Array.isArray(logs)) {
                calculateStats(logs);
            }
        } catch (error) {
            console.error("Failed to fetch stats", error);
        }
    };

    const calculateStats = (logs) => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        // Today's stats
        const todayLogs = logs.filter(log => {
            const logDate = new Date(log.date);
            return logDate.toDateString() === today.toDateString();
        });

        let todayWorkingHours = 0;
        let todayBreakTime = 0;

        todayLogs.forEach(log => {
            if (log.totalHours) {
                todayWorkingHours += log.totalHours;
            }
            if (log.breaks) {
                log.breaks.forEach(breakItem => {
                    if (breakItem.duration) {
                        todayBreakTime += breakItem.duration / 3600; // Convert to hours
                    }
                });
            }
        });

        const efficiency = todayWorkingHours > 0 ? Math.min(100, (todayWorkingHours / 8) * 100) : 0;

        setTodayStats({
            workingHours: todayWorkingHours,
            breakTime: todayBreakTime,
            efficiency: Math.round(efficiency)
        });

        // Monthly stats
        const monthLogs = logs.filter(log => {
            const logDate = new Date(log.date);
            return logDate.getMonth() === currentMonth && logDate.getFullYear() === currentYear;
        });

        let totalMonthHours = 0;
        let workingDays = 0;

        monthLogs.forEach(log => {
            if (log.totalHours) {
                totalMonthHours += log.totalHours;
                workingDays++;
            }
        });

        const avgDaily = workingDays > 0 ? totalMonthHours / workingDays : 0;
        const overtime = Math.max(0, totalMonthHours - (workingDays * 8));

        setMonthlyStats({
            totalHours: totalMonthHours,
            avgDaily: avgDaily,
            overtime: overtime
        });
    };

    // Render different content based on view
    if (view === 'expenses') {
        return <ExpensesScreen />;
    }

    if (view === 'leaves') {
        return (
            <Layout>
                <div style={{
                    backgroundColor: '#F8FAFC',
                    minHeight: '100vh'
                }}>
                    <div style={{ width: '100%', padding: '40px' }}>
                        <LeavesScreen />
                    </div>
                </div>
            </Layout>
        );
    }

    // Default home view
    return (
        <Layout>
            <div style={{
                backgroundColor: '#F8FAFC',
                minHeight: '100vh'
            }}>
                <div style={{ width: '100%', padding: '40px' }}>
                    {/* Main Content - 3 Column Layout */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 2fr 1fr',
                        gap: '40px',
                        alignItems: 'stretch',
                        marginTop: '40px',
                        '@media (max-width: 1024px)': {
                            gridTemplateColumns: '1fr',
                            gap: '24px'
                        }
                    }}>
                        {/* Left Column - User Info */}
                        <div style={{
                            display: 'flex',
                            height: '100%',
                            '@media (max-width: 1024px)': {
                                order: 2
                            }
                        }}>
                            <div style={{
                                background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                borderRadius: '16px',
                                padding: '24px',
                                boxShadow: '0 4px 20px rgba(108, 1, 138, 0.3)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                textAlign: 'center',
                                color: 'white',
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-start'
                            }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    backgroundColor: 'var(--primary-color)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                    color: 'white',
                                    fontSize: '32px',
                                    fontWeight: '700'
                                }}>
                                    {userName.charAt(0).toUpperCase()}
                                </div>
                                <h3 style={{
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    color: 'white',
                                    margin: '0 0 4px 0',
                                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                                }}>
                                    {userName}
                                </h3>
                                <p style={{
                                    fontSize: '14px',
                                    color: 'rgba(255,255,255,0.9)',
                                    margin: '0 0 16px 0',
                                    fontWeight: '500'
                                }}>
                                    {userDesignation}
                                </p>
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px'
                                }}>
                                    <div style={{
                                        padding: '8px 10px',
                                        backgroundColor: 'rgba(255,255,255,0.2)',
                                        borderRadius: '8px',
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        color: 'white',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        width: '120px',
                                        textAlign: 'center',
                                        alignSelf: 'center',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        🟢 {userStatus}
                                    </div>
                                    <div style={{
                                        padding: '8px 10px',
                                        backgroundColor: 'rgba(255,255,255,0.2)',
                                        borderRadius: '8px',
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        color: 'white',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        width: '120px',
                                        textAlign: 'center',
                                        alignSelf: 'center',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        📍 {userLocation}
                                    </div>
                                </div>
                                <div style={{
                                    marginTop: '16px',
                                    padding: '20px',
                                    backgroundColor: 'rgba(255,255,255,0.15)',
                                    borderRadius: '16px',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255,255,255,0.25)',
                                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '4px',
                                        background: 'linear-gradient(90deg, #10B981, #3B82F6, #8B5CF6)'
                                    }}></div>
                                    <h5 style={{
                                        fontSize: '16px',
                                        fontWeight: '700',
                                        color: 'white',
                                        margin: '0 0 16px 0',
                                        textAlign: 'center',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                                    }}>
                                        📊 Today's Overview
                                    </h5>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '8px 12px',
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '14px' }}>🕐</span>
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>Clock In</span>
                                            </div>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: 'white' }}>{attendanceState.clockInDisplay}</span>
                                        </div>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '8px 12px',
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '14px' }}>🕕</span>
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>Clock Out</span>
                                            </div>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: 'white' }}>{attendanceState.clockOutDisplay}</span>
                                        </div>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '8px 12px',
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '14px' }}>⏱️</span>
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>Working Hours</span>
                                            </div>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#3B82F6' }}>{attendanceState.workingTimeDisplay}</span>
                                        </div>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '8px 12px',
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '14px' }}>☕</span>
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>Break Time</span>
                                            </div>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#F59E0B' }}>{attendanceState.breakTimeDisplay}</span>
                                        </div>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '8px 12px',
                                            backgroundColor: 'rgba(16, 185, 129, 0.2)',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(16, 185, 129, 0.3)'
                                        }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontSize: '14px' }}>✅</span>
                                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', fontWeight: '500' }}>Status</span>
                                            </div>
                                            <span style={{
                                                fontSize: '13px',
                                                fontWeight: '600',
                                                color: '#10B981'
                                            }}>
                                                {attendanceState.status === 'clockedIn' ? 'Clocked In' :
                                                    attendanceState.status === 'onBreak' ? 'On Break' :
                                                        attendanceState.status === 'clockedOut' ? 'Clocked Out' : 'Not Clocked In'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    color: 'white',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    borderRadius: '8px',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(10px)',
                                    transition: 'all 0.2s ease',
                                    marginTop: '12px',
                                    whiteSpace: 'nowrap'
                                }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                                    onClick={() => navigate('/attendance-logs')}
                                >
                                    📊 Total Attendance Details
                                </button>
                            </div>
                        </div>

                        {/* Center Column - Clock In Card */}
                        <div style={{
                            display: 'flex',
                            height: '100%',
                            '@media (max-width: 1024px)': {
                                order: 1
                            }
                        }}>
                            <div style={{ flex: 1, display: 'flex' }}>
                                <ClockInCard />
                            </div>
                        </div>

                        {/* Right Column - Stats Cards */}
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px',
                            '@media (max-width: 1024px)': {
                                order: 3
                            }
                        }}>
                            {/* Today's Stats */}
                            <div style={{
                                backgroundColor: 'white',
                                borderRadius: '16px',
                                padding: '20px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <h4 style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: 'var(--text-primary)',
                                    margin: '0 0 16px 0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    📊 Today's Stats
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Working Hours</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>{todayStats.workingHours.toFixed(1)}h</span>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Break Time</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>{todayStats.breakTime.toFixed(1)}h</span>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Efficiency</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: '#10B981' }}>{todayStats.efficiency}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Monthly Stats */}
                            <div style={{
                                backgroundColor: 'white',
                                borderRadius: '16px',
                                padding: '20px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <h4 style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: 'var(--text-primary)',
                                    margin: '0 0 16px 0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    📈 Monthly Overview
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Total Hours</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>{monthlyStats.totalHours.toFixed(1)}h</span>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Avg Daily</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>{monthlyStats.avgDaily.toFixed(1)}h</span>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Overtime</span>
                                        <span style={{ fontSize: '16px', fontWeight: '600', color: '#F59E0B' }}>{monthlyStats.overtime.toFixed(1)}h</span>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div style={{
                                backgroundColor: 'white',
                                borderRadius: '16px',
                                padding: '20px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <h4 style={{
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: 'var(--text-primary)',
                                    margin: '0 0 16px 0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}>
                                    ⚡ Quick Actions
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <button style={{
                                        width: '100%',
                                        padding: '10px 16px',
                                        backgroundColor: 'var(--primary-color)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5A0178'}
                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                                    >
                                        📝 Submit Report
                                    </button>
                                    <button style={{
                                        width: '100%',
                                        padding: '10px 16px',
                                        backgroundColor: 'white',
                                        color: 'var(--primary-color)',
                                        border: '1px solid var(--primary-color)',
                                        borderRadius: '8px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--primary-color)';
                                            e.currentTarget.style.color = 'white';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.backgroundColor = 'white';
                                            e.currentTarget.style.color = 'var(--primary-color)';
                                        }}
                                    >
                                        📅 Schedule Meeting
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section - Tasks */}
                    <div style={{
                        marginTop: '40px'
                    }}>
                        <HomeTaskSection />
                    </div>

                    {/* Bottom Section - Expenses and Leaves */}
                    <div style={{
                        marginTop: '40px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                        gap: '40px'
                    }}>
                        <RecentExpensesSection />
                        <LeaveBalancesSection />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default LandingScreen;
