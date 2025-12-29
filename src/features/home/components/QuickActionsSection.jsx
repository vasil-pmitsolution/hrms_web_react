import React from 'react';
import { useNavigate } from 'react-router-dom';

const QuickActionsSection = () => {
    const navigate = useNavigate();

    const actions = [
        { image: '/assets/images/exp_icons/exp_miscellaneous_icon.png', label: 'Expenses', path: '/expenses', bgColor: '#F3E8FF' },
        { image: '/assets/images/ui_icons/calendar.png', label: 'Holidays', path: '/holidays', bgColor: '#FEF3C7' },
        { image: '/assets/images/ui_icons/salary_slip_icon.png', label: 'Payroll', path: '/payroll', bgColor: '#D1FAE5' },
        { image: '/assets/images/logos/AppLogo.png', label: 'Company', path: '/organization-info', bgColor: '#DBEAFE' },
    ];

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid var(--border-color)'
        }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '24px' }}>
                Quick Actions
            </h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '20px'
            }}>
                {actions.map((action, index) => (
                    <div
                        key={index}
                        onClick={() => navigate(action.path)}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '20px',
                            backgroundColor: action.bgColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            overflow: 'hidden'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05) translateY(-2px) rotate(2deg)';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'scale(1) translateY(0) rotate(0deg)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            }}
                        >
                            <img
                                src={action.image}
                                alt={action.label}
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    objectFit: 'contain',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            />
                        </div>
                        <span style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--text-secondary)',
                            textAlign: 'center'
                        }}>
                            {action.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuickActionsSection;
