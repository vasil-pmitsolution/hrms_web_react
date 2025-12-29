import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileHeader = () => {
    const navigate = useNavigate();
    const [user, setUser] = React.useState({
        name: 'Rakesh Kumar',
        designation: 'Senior Developer',
        avatarUrl: null
    });

    React.useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const u = JSON.parse(userStr);
                setUser({
                    name: u.name || u.firstName || 'Rakesh Kumar',
                    designation: u.designation || u.role || 'Employee',
                    avatarUrl: u.avatar || null
                });
            } catch (e) {
                console.error("Profile parse error", e);
            }
        }
    }, []);

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '24px 20px',
            backgroundColor: 'white'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: '#F3F4F6',
                    backgroundImage: user.avatarUrl ? `url(${user.avatarUrl})` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                    {!user.avatarUrl && (
                        <span style={{ fontSize: '24px', color: '#9CA3AF' }}>👤</span>
                    )}
                </div>

                <div>
                    <h2 style={{
                        margin: '0 0 4px 0',
                        fontSize: '18px',
                        fontWeight: '700',
                        color: 'var(--text-primary)'
                    }}>
                        {user.name}
                    </h2>
                    <p style={{
                        margin: 0,
                        fontSize: '14px',
                        color: 'var(--text-secondary)'
                    }}>
                        {user.designation}
                    </p>
                </div>
            </div>

            <button style={{
                padding: '8px 16px',
                borderRadius: '20px',
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer'
            }} onClick={() => navigate('/profile-details')}>
                Edit
            </button>
        </div>
    );
};

export default ProfileHeader;
