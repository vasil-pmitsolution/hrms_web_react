import React from 'react';

const DashboardStatsSection = () => {
    const stats = [
        {
            title: 'Total Working Hours',
            value: '168.5',
            unit: 'hrs',
            change: '+12.5',
            changeType: 'positive',
            icon: '⏰',
            bgColor: '#E0F2FE',
            color: '#0369A1'
        },
        {
            title: 'Tasks Completed',
            value: '24',
            unit: '',
            change: '+8',
            changeType: 'positive',
            icon: '✅',
            bgColor: '#F0FDF4',
            color: '#166534'
        },
        {
            title: 'Pending Approvals',
            value: '3',
            unit: '',
            change: '-2',
            changeType: 'negative',
            icon: '⏳',
            bgColor: '#FEF3C7',
            color: '#92400E'
        },
        {
            title: 'Team Members',
            value: '12',
            unit: '',
            change: '+1',
            changeType: 'positive',
            icon: '👥',
            bgColor: '#F3E8FF',
            color: '#7C3AED'
        }
    ];

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid var(--border-color)',
            marginBottom: '40px'
        }}>
            <h2 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '20px'
            }}>Dashboard Overview</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px'
            }}>
                {stats.map((stat, index) => (
                    <div key={index} style={{
                        backgroundColor: stat.bgColor,
                        borderRadius: '12px',
                        padding: '20px',
                        border: `1px solid ${stat.color}20`,
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ fontSize: '24px' }}>{stat.icon}</span>
                            <div style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                color: stat.changeType === 'positive' ? '#10B981' : '#EF4444',
                                backgroundColor: 'white',
                                padding: '4px 8px',
                                borderRadius: '12px',
                                border: `1px solid ${stat.changeType === 'positive' ? '#10B981' : '#EF4444'}30`
                            }}>
                                {stat.change}
                            </div>
                        </div>

                        <div style={{ marginBottom: '8px' }}>
                            <span style={{
                                fontSize: '28px',
                                fontWeight: '700',
                                color: stat.color
                            }}>
                                {stat.value}
                            </span>
                            {stat.unit && (
                                <span style={{
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    color: stat.color,
                                    marginLeft: '4px'
                                }}>
                                    {stat.unit}
                                </span>
                            )}
                        </div>

                        <div style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: stat.color,
                            opacity: 0.8
                        }}>
                            {stat.title}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardStatsSection;