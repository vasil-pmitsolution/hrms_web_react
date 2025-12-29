import React from 'react';
import { useNavigate } from 'react-router-dom';

const LeaveBalancesSection = () => {
    const navigate = useNavigate();

    // Mock data - in real app, fetch from API
    const leaveBalances = [
        { type: 'Casual Leave', available: 12, total: 12, color: '#0284C7', bgColor: '#F0F9FF', borderColor: '#BAE6FD' },
        { type: 'Sick Leave', available: 8, total: 10, color: '#DC2626', bgColor: '#FEF2F2', borderColor: '#FECACA' },
        { type: 'Annual Leave', available: 15, total: 20, color: '#10B981', bgColor: '#F0FDF4', borderColor: '#BBF7D0' }
    ];

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid var(--border-color)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
            }}>
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    margin: 0
                }}>Leave Balances</h2>
                <button
                    onClick={() => navigate('/leaves')}
                    style={{
                        background: 'none',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        padding: '6px 12px',
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--neutral-light)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                    View All
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                {leaveBalances.map((leave, idx) => (
                    <div key={idx} style={{
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: leave.bgColor,
                        border: `1px solid ${leave.borderColor}`,
                        textAlign: 'center',
                        transition: 'all 0.2s'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <span style={{
                            display: 'block',
                            fontSize: '28px',
                            fontWeight: '700',
                            color: leave.color,
                            marginBottom: '4px'
                        }}>{leave.available}</span>
                        <span style={{
                            fontSize: '12px',
                            fontWeight: '600',
                            color: leave.color,
                            display: 'block',
                            marginBottom: '4px'
                        }}>{leave.type}</span>
                        <span style={{
                            fontSize: '10px',
                            color: leave.color + 'CC',
                            fontWeight: '500'
                        }}>{leave.available}/{leave.total} available</span>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '20px' }}>
                <div
                    onClick={() => navigate('/leaves')}
                    style={{
                        background: 'linear-gradient(135deg, #10B981, #059669)',
                        borderRadius: '16px',
                        padding: '20px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
                        border: '2px solid transparent'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                        e.currentTarget.style.boxShadow = '0 8px 30px rgba(16, 185, 129, 0.4)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3)';
                        e.currentTarget.style.borderColor = 'transparent';
                    }}
                >
                    <div style={{
                        fontSize: '24px',
                        marginBottom: '8px',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                    }}>
                        🏖️
                    </div>
                    <h3 style={{
                        color: 'white',
                        fontSize: '18px',
                        fontWeight: '700',
                        margin: '0 0 8px 0',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}>
                        Apply for Leave
                    </h3>
                    <p style={{
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '14px',
                        margin: '0 0 16px 0',
                        fontWeight: '500'
                    }}>
                        Request time off and manage your leave balance
                    </p>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'white',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        Apply Now
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeaveBalancesSection;