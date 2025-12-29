import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell } from 'lucide-react';

const SettingsScreen = () => {
    const navigate = useNavigate();
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);

    const toggleNotifications = () => {
        setNotificationsEnabled(!notificationsEnabled);
    };

    return (
        <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* App Bar */}
            <div style={{
                padding: '16px',
                backgroundColor: 'white',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                position: 'sticky',
                top: 0,
                zIndex: 10
            }}>
                <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                    <ArrowLeft size={24} color="var(--text-primary)" />
                </button>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Settings</h1>
            </div>

            {/* Content */}
            <div style={{ padding: '16px' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    padding: '16px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 4px 8px rgba(23,23,23,0.05)'
                }}>
                    <Bell size={20} color="var(--text-primary)" />
                    <span style={{ flex: 1, fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>Notifications</span>

                    {/* Toggle Switch */}
                    <div
                        onClick={toggleNotifications}
                        style={{
                            width: '36px',
                            height: '20px',
                            backgroundColor: notificationsEnabled ? 'var(--primary-color)' : '#E9E9E9',
                            borderRadius: '10px',
                            position: 'relative',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                        }}
                    >
                        <div style={{
                            width: '16px',
                            height: '16px',
                            backgroundColor: notificationsEnabled ? 'white' : '#737373',
                            borderRadius: '50%',
                            position: 'absolute',
                            top: '2px',
                            left: notificationsEnabled ? '18px' : '2px',
                            transition: 'left 0.2s, background-color 0.2s'
                        }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsScreen;
