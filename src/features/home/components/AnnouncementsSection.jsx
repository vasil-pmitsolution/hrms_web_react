import React from 'react';

const AnnouncementsSection = () => {
    const announcements = [
        {
            title: 'New Office Policy Update',
            message: 'Please review the updated remote work policy effective from next month.',
            date: '2025-01-15',
            priority: 'high',
            icon: '📋'
        },
        {
            title: 'Team Building Event',
            message: 'Join us for the annual team building event this Saturday at 10 AM.',
            date: '2025-01-18',
            priority: 'medium',
            icon: '🎉'
        },
        {
            title: 'System Maintenance',
            message: 'Scheduled maintenance on Sunday 2-4 AM. System will be unavailable.',
            date: '2025-01-19',
            priority: 'low',
            icon: '🔧'
        }
    ];

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return '#EF4444';
            case 'medium': return '#F59E0B';
            case 'low': return '#10B981';
            default: return '#6B7280';
        }
    };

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
                }}>Company Announcements</h2>
                <button style={{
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {announcements.map((announcement, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '16px',
                        padding: '16px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '12px',
                        backgroundColor: 'var(--neutral-light)',
                        transition: 'all 0.2s'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = 'white';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--neutral-light)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div style={{
                            fontSize: '24px',
                            flexShrink: 0,
                            marginTop: '2px'
                        }}>
                            {announcement.icon}
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginBottom: '4px'
                            }}>
                                <h3 style={{
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    color: 'var(--text-primary)',
                                    margin: 0
                                }}>
                                    {announcement.title}
                                </h3>
                                <div style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: getPriorityColor(announcement.priority)
                                }} />
                            </div>

                            <p style={{
                                fontSize: '14px',
                                color: 'var(--text-secondary)',
                                margin: '4px 0',
                                lineHeight: '1.4'
                            }}>
                                {announcement.message}
                            </p>

                            <span style={{
                                fontSize: '12px',
                                color: 'var(--text-placeholder)',
                                fontWeight: '500'
                            }}>
                                {new Date(announcement.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AnnouncementsSection;