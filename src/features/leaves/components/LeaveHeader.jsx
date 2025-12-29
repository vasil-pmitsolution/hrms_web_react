import React from 'react';

const LeaveHeader = () => {
    return (
        <div style={{ padding: '24px 20px', backgroundColor: 'white' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '8px'
            }}>
                <h2 style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>AVAILABLE LEAVES</h2>
                <span style={{
                    fontSize: '12px',
                    color: 'var(--text-secondary)'
                }}>2025</span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
                {/* Casual Leave */}
                <div style={{
                    flex: 1,
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: '#F0F9FF', // Light Blue
                    border: '1px solid #BAE6FD'
                }}>
                    <span style={{
                        display: 'block',
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#0284C7'
                    }}>12</span>
                    <span style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: '#0369A1'
                    }}>Casual Leave</span>
                </div>

                {/* Sick Leave */}
                <div style={{
                    flex: 1,
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: '#FEF2F2', // Light Red
                    border: '1px solid #FECACA'
                }}>
                    <span style={{
                        display: 'block',
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#DC2626'
                    }}>8</span>
                    <span style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: '#B91C1C'
                    }}>Sick Leave</span>
                </div>
            </div>
        </div>
    );
};

export default LeaveHeader;
