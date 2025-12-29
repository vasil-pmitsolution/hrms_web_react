import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ClockInCard from '../../attendance/ClockInCard';

const HeroSection = () => {
    const [searchParams] = useSearchParams();
    const view = searchParams.get('view');

    // In real app, get user name from Auth Context
    const [userName, setUserName] = React.useState("Rakesh Kumar");
    const [currentTime, setCurrentTime] = React.useState(new Date());

    React.useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserName(user.name || user.firstName || "Rakesh Kumar");
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }

        // Update time every minute for date display
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const formattedDate = currentTime.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'short'
    });

    // Only show hero on main landing page
    if (view) return null;

    return (
        <div style={{
            background: 'var(--primary-gradient)',
            borderRadius: '24px',
            padding: '32px',
            color: 'white',
            marginBottom: '40px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            animation: 'fadeInUp 0.8s ease-out',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Enhanced Background Pattern */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                right: '-100px',
                width: '250px',
                height: '250px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '50%',
                filter: 'blur(40px)'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-80px',
                left: '-80px',
                width: '200px',
                height: '200px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '50%',
                filter: 'blur(30px)'
            }} />

            {/* Unified Header & Clock Section */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '40px',
                alignItems: 'center',
                position: 'relative',
                zIndex: 1,
                animation: 'fadeInUp 1s ease-out 0.2s both'
            }}>
                {/* Left Side - Welcome & Stats */}
                <div>
                    <div style={{ marginBottom: '24px' }}>
                        <h1 style={{
                            fontSize: '36px',
                            fontWeight: '800',
                            margin: '0 0 8px 0',
                            lineHeight: '1.1',
                            background: 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 50%, #E0E7FF 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textShadow: '0 2px 10px rgba(0,0,0,0.1)'
                        }}>
                            Welcome back, {userName}
                        </h1>
                        <p style={{
                            fontSize: '18px',
                            opacity: 0.9,
                            margin: 0,
                            fontWeight: '400',
                            color: 'rgba(255,255,255,0.95)',
                            lineHeight: '1.4'
                        }}>
                            {formattedDate} • Ready to track your attendance
                        </p>
                    </div>

                    {/* Quick Stats Row */}
                    <div style={{
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                        marginBottom: '20px'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 20px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#34D399',
                                borderRadius: '50%',
                                boxShadow: '0 0 12px rgba(52, 211, 153, 0.4)'
                            }} />
                            <div>
                                <div style={{ fontSize: '20px', fontWeight: '700', color: '#34D399', lineHeight: '1' }}>
                                    8.5h
                                </div>
                                <div style={{ fontSize: '12px', opacity: 0.8, color: 'rgba(255,255,255,0.9)' }}>
                                    Today
                                </div>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 20px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#8B5CF6',
                                borderRadius: '50%',
                                boxShadow: '0 0 12px rgba(139, 92, 246, 0.4)'
                            }} />
                            <div>
                                <div style={{ fontSize: '20px', fontWeight: '700', color: '#8B5CF6', lineHeight: '1' }}>
                                    168.5h
                                </div>
                                <div style={{ fontSize: '12px', opacity: 0.8, color: 'rgba(255,255,255,0.9)' }}>
                                    Monthly
                                </div>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 20px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{
                                width: '12px',
                                height: '12px',
                                backgroundColor: '#FBBF24',
                                borderRadius: '50%',
                                boxShadow: '0 0 12px rgba(251, 191, 36, 0.4)'
                            }} />
                            <div>
                                <div style={{ fontSize: '20px', fontWeight: '700', color: '#FBBF24', lineHeight: '1' }}>
                                    12
                                </div>
                                <div style={{ fontSize: '12px', opacity: 0.8, color: 'rgba(255,255,255,0.9)' }}>
                                    Leave Days
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Clock In Card */}
                <div style={{
                    animation: 'slideInRight 1s ease-out 0.4s both'
                }}>
                    <ClockInCard />
                </div>
            </div>

            {/* Bottom Section - Additional Info */}
            <div style={{
                marginTop: '32px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                position: 'relative',
                zIndex: 1,
                animation: 'fadeInUp 1s ease-out 0.6s both'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px'
                }}>
                    {/* Quick Actions */}
                    <div style={{
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '16px',
                        padding: '20px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            margin: '0 0 16px 0',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            ⚡ Quick Actions
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '12px'
                        }}>
                            <button style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px',
                                backgroundColor: 'rgba(52, 211, 153, 0.1)',
                                border: '1px solid rgba(52, 211, 153, 0.2)',
                                borderRadius: '12px',
                                color: '#34D399',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(52, 211, 153, 0.2)';
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(52, 211, 153, 0.1)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <span>💼</span>
                                Apply Leave
                            </button>
                            <button style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px',
                                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                                border: '1px solid rgba(139, 92, 246, 0.2)',
                                borderRadius: '12px',
                                color: '#C084FC',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.2)';
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <span>📊</span>
                                View Reports
                            </button>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div style={{
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '16px',
                        padding: '20px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            margin: '0 0 16px 0',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            📋 Recent Activity
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '8px 0'
                            }}>
                                <div style={{
                                    width: '6px',
                                    height: '6px',
                                    backgroundColor: '#34D399',
                                    borderRadius: '50%'
                                }} />
                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)' }}>
                                    Clocked in at 9:00 AM
                                </span>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '8px 0'
                            }}>
                                <div style={{
                                    width: '6px',
                                    height: '6px',
                                    backgroundColor: '#FBBF24',
                                    borderRadius: '50%'
                                }} />
                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)' }}>
                                    Lunch break 1 hour ago
                                </span>
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '8px 0'
                            }}>
                                <div style={{
                                    width: '6px',
                                    height: '6px',
                                    backgroundColor: '#8B5CF6',
                                    borderRadius: '50%'
                                }} />
                                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)' }}>
                                    Task completed 30 min ago
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;