import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bottomNavItems } from '../config/navigationConfig';

const BottomNavigation = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Simple logic to determine active tab based on path
    const getActiveIndex = () => {
        const path = location.pathname;
        if (path.includes('/tasks')) return 1;
        if (path.includes('/leaves')) return 2;
        if (path.includes('/profile')) return 3;
        return 0; // Default to Home
    };

    const currentIndex = getActiveIndex();

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'white',
            borderTop: '1px solid var(--divider-color)',
            paddingBottom: 'env(safe-area-inset-bottom)',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
            zIndex: 1000
        }}>
            {/* Active Indicator Line - Simplified for web */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: `${currentIndex * 25}%`,
                width: '25%',
                display: 'flex',
                justifyContent: 'center',
                transition: 'left 0.3s ease-in-out'
            }}>
                <div style={{
                    width: '60%',
                    height: '3px',
                    background: 'var(--primary-gradient)',
                    borderBottomLeftRadius: '3px',
                    borderBottomRightRadius: '3px'
                }} />
            </div>

            {bottomNavItems.map((item, index) => {
                const isActive = index === currentIndex;
                const Icon = item.icon;

                return (
                    <button
                        key={item.id}
                        onClick={() => navigate(item.path)}
                        style={{
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 1,
                            height: '100%',
                            cursor: 'pointer',
                            color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)'
                        }}
                    >
                        <Icon
                            size={24}
                            strokeWidth={isActive ? 2.5 : 2}
                            style={{ marginBottom: '4px' }}
                        />
                        <span style={{
                            fontSize: '12px',
                            fontWeight: isActive ? '600' : '500'
                        }}>
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default BottomNavigation;
