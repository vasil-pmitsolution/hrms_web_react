import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bottomNavItems } from '../config/navigationConfig';

const TopNavigation = () => {
    const location = useLocation();
    console.log('location is ', location.pathname);
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);

    // Simple logic to determine active tab based on path and search params
    const getActiveIndex = () => {
        const path = location.pathname;
        const searchParams = new URLSearchParams(location.search);
        const view = searchParams.get('view');

        if (path.includes('/tasks')) return 1;
        if (path === '/landing' && view === 'expenses') return 2;
        if (path === '/landing' && view === 'leaves') return 3;
        if (path.includes('/profile')) return 4;
        return 0; // Default to Home
    };

    const currentIndex = getActiveIndex();

    return (
        <nav style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(0,0,0,0.1)',
            padding: '0 40px',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '64px'
            }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        // background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '12px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                    }}>
                        <img
                            src="/assets/images/logos/loginToplogo.png"
                            alt="Logo"
                            style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                        />
                    </div>
                    <span style={{
                        fontSize: '22px',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        HRMS
                    </span>
                </div>

                {/* Navigation Links */}
                <div style={{ display: 'flex', gap: '32px' }}>
                    {bottomNavItems.map((item, index) => {
                        const isActive = index === currentIndex;
                        const Icon = item.icon;

                        const handleClick = () => {
                            if (item.id === 'expenses') {
                                navigate('/landing?view=expenses');
                            } else if (item.id === 'leaves') {
                                navigate('/landing?view=leaves');
                            } else {
                                navigate(item.path);
                            }
                        };

                        return (
                            <button
                                key={item.id}
                                onClick={handleClick}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '8px 16px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                                    fontWeight: isActive ? '600' : '500',
                                    transition: 'all 0.2s ease',
                                    position: 'relative'
                                }}
                                onMouseOver={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'var(--neutral-light)';
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }
                                }}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                                {isActive && (
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        width: '60%',
                                        height: '3px',
                                        background: 'var(--primary-gradient)',
                                        borderRadius: '2px'
                                    }} />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* User Menu */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px'
                }}>
                    {/* Notification Bell */}
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '8px',
                            borderRadius: '8px',
                            transition: 'all 0.2s',
                            position: 'relative'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--neutral-light)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        {/* Notification dot */}
                        <div style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            width: '8px',
                            height: '8px',
                            backgroundColor: '#EF4444',
                            borderRadius: '50%',
                            border: '2px solid white'
                        }}></div>
                    </button>

                    {/* Company Name */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                        padding: '6px 12px',
                        borderRadius: '12px',
                        transition: 'all 0.2s'
                    }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--neutral-light)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                            color: 'white',
                            fontWeight: '600',
                            fontSize: '14px'
                        }}>
                            🏢
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>PM IT Solution</span>
                            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>HRMS System</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notifications Popup */}
            {showNotifications && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: '40px',
                    width: '320px',
                    maxHeight: '400px',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    border: '1px solid #e2e8f0',
                    zIndex: 1001,
                    overflow: 'hidden'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '16px 20px',
                        borderBottom: '1px solid #e2e8f0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <h3 style={{
                            margin: 0,
                            fontSize: '16px',
                            fontWeight: '600',
                            color: '#1f2937'
                        }}>
                            Notifications
                        </h3>
                        <button
                            onClick={() => setShowNotifications(false)}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '4px',
                                borderRadius: '4px'
                            }}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    {/* Notifications List */}
                    <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                        {/* Sample notifications - replace with real data */}
                        <div style={{
                            padding: '16px 20px',
                            borderBottom: '1px solid #f3f4f6',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px'
                            }}>
                                <div style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: '#3b82f6',
                                    marginTop: '6px',
                                    flexShrink: 0
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{
                                        margin: '0 0 4px 0',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        color: '#1f2937',
                                        lineHeight: '1.4'
                                    }}>
                                        Welcome to HRMS! Your account has been activated.
                                    </p>
                                    <p style={{
                                        margin: 0,
                                        fontSize: '12px',
                                        color: '#6b7280'
                                    }}>
                                        2 hours ago
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div style={{
                            padding: '16px 20px',
                            borderBottom: '1px solid #f3f4f6',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px'
                            }}>
                                <div style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: '#10b981',
                                    marginTop: '6px',
                                    flexShrink: 0
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{
                                        margin: '0 0 4px 0',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        color: '#1f2937',
                                        lineHeight: '1.4'
                                    }}>
                                        Your expense claim has been approved.
                                    </p>
                                    <p style={{
                                        margin: 0,
                                        fontSize: '12px',
                                        color: '#6b7280'
                                    }}>
                                        1 day ago
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div style={{
                            padding: '16px 20px',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px'
                            }}>
                                <div style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: '#f59e0b',
                                    marginTop: '6px',
                                    flexShrink: 0
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{
                                        margin: '0 0 4px 0',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        color: '#1f2937',
                                        lineHeight: '1.4'
                                    }}>
                                        Reminder: Submit your timesheet for this week.
                                    </p>
                                    <p style={{
                                        margin: 0,
                                        fontSize: '12px',
                                        color: '#6b7280'
                                    }}>
                                        3 days ago
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div style={{
                        padding: '12px 20px',
                        borderTop: '1px solid #e2e8f0',
                        textAlign: 'center'
                    }}>
                        <button
                            onClick={() => setShowNotifications(false)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#3b82f6',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer'
                            }}
                        >
                            View All Notifications
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default TopNavigation; 