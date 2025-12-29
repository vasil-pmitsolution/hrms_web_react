import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../home/Layout';
import ProfileHeader from './components/ProfileHeader';
import {
    MapPin,
    Receipt,
    Wallet,
    Calendar,
    Building2,
    Settings,
    LogOut,
    ChevronRight
} from 'lucide-react';
import { useAttendance } from '../attendance/context/AttendanceContext'; // For mock logout if needed

const ProfileScreen = () => {
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const menuItems = [
        { icon: MapPin, label: 'Attendance History', path: '/attendance-logs' },
        { icon: Receipt, label: 'Expenses', path: '/expenses' },
        { icon: Wallet, label: 'Payroll', path: '/payroll' },
        { icon: Calendar, label: 'Holidays', path: '/holidays' },
        { icon: Building2, label: 'Organisation information', path: '/organization-info' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const handleLogout = () => {
        // Implement logout logic here (clear token, local storage, context)
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <Layout>
            <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                minHeight: '100vh',
                paddingBottom: '90px'
            }}>
                {/* AppBar */}
                <div style={{
                    padding: '20px 24px',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
                    backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(0,0,0,0.1)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        }}>
                            👤
                        </div>
                        <div>
                            <h1 style={{
                                fontSize: '28px',
                                fontWeight: '800',
                                margin: 0,
                                background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>Profile</h1>
                            <p style={{
                                margin: '4px 0 0 0',
                                color: 'var(--text-secondary)',
                                fontSize: '16px',
                                fontWeight: '500'
                            }}>Manage your account and preferences</p>
                        </div>
                    </div>
                </div>

                <ProfileHeader />

                {/* Menu */}
                <div style={{
                    margin: '24px',
                    background: 'rgba(255,255,255,0.9)',
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.1)',
                    overflow: 'hidden',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    {menuItems.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => navigate(item.path)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '20px 24px',
                                borderBottom: idx < menuItems.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
                                transform: 'translateY(20px)',
                                opacity: 0
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(108, 1, 138, 0.05)';
                                e.currentTarget.style.transform = 'translateY(-2px) translateX(4px)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.transform = 'translateY(0) translateX(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, rgba(108, 1, 138, 0.1), rgba(124, 58, 237, 0.1))',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '16px'
                            }}>
                                <item.icon size={20} color="var(--primary-color)" />
                            </div>
                            <span style={{
                                flex: 1,
                                fontSize: '16px',
                                fontWeight: '600',
                                color: 'var(--text-primary)'
                            }}>
                                {item.label}
                            </span>
                            <ChevronRight size={20} color="var(--neutral-gray)" style={{ transition: 'transform 0.2s' }} />
                        </div>
                    ))}
                </div>

                {/* Logout */}
                <div style={{ padding: '0 24px' }}>
                    <button
                        onClick={() => setShowLogoutModal(true)}
                        style={{
                            width: '100%',
                            maxWidth: '600px',
                            margin: '0 auto',
                            display: 'block',
                            padding: '20px',
                            background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                            border: '1px solid #fecaca',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            color: '#dc2626',
                            fontSize: '16px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.1)'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(220, 38, 38, 0.2)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.1)';
                        }}
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                    <div style={{
                        textAlign: 'center',
                        marginTop: '24px',
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}>
                        v1.20
                    </div>
                </div>

                {/* Logout Modal */}
                {showLogoutModal && (
                    <div style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0,0,0,0.6)',
                        zIndex: 2000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px',
                        backdropFilter: 'blur(8px)',
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.95)',
                            borderRadius: '20px',
                            padding: '32px',
                            width: '100%',
                            maxWidth: '380px',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0,0,0,0.1)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                            animation: 'modalSlideIn 0.3s ease-out'
                        }}>
                            <div style={{
                                textAlign: 'center',
                                marginBottom: '24px'
                            }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 16px',
                                    boxShadow: '0 8px 24px rgba(220, 38, 38, 0.2)'
                                }}>
                                    <LogOut size={32} color="#dc2626" />
                                </div>
                                <h3 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    marginBottom: '8px',
                                    color: 'var(--text-primary)'
                                }}>Confirm Logout</h3>
                                <p style={{
                                    color: 'var(--text-secondary)',
                                    marginBottom: 0,
                                    fontSize: '16px'
                                }}>Are you sure you want to logout?</p>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '16px'
                            }}>
                                <button
                                    onClick={() => setShowLogoutModal(false)}
                                    style={{
                                        border: '1px solid var(--border-color)',
                                        background: 'white',
                                        color: 'var(--text-secondary)',
                                        padding: '12px 24px',
                                        borderRadius: '12px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontSize: '16px'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.backgroundColor = 'var(--neutral-light)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.backgroundColor = 'white';
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        border: '1px solid #DC2626',
                                        background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                                        color: 'white',
                                        padding: '12px 24px',
                                        borderRadius: '12px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontSize: '16px',
                                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(220, 38, 38, 0.4)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.3)';
                                    }}
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style>
                {`
                    @keyframes fadeInUp {
                        to {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                    @keyframes fadeIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    @keyframes modalSlideIn {
                        from {
                            transform: translateY(20px) scale(0.95);
                            opacity: 0;
                        }
                        to {
                            transform: translateY(0) scale(1);
                            opacity: 1;
                        }
                    }
                `}
            </style>
        </Layout>
    );
};

export default ProfileScreen;
