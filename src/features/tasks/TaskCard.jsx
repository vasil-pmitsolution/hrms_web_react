import React from 'react';

const TaskCard = ({
    title,
    description,
    assignedTo,
    dueDate,
    location,
    priority = 'High Priority',
    avatarUrl,
    onTap,
    onMenuTap
}) => {

    // Helpers for priority badge styles
    const getBadgeStyles = (p) => {
        const base = {
            padding: '4px 8px',
            borderRadius: '16px',
            fontSize: '12px',
            fontWeight: '600',
            display: 'inline-block'
        };

        switch (p?.toLowerCase()) {
            case 'high priority':
                return { ...base, backgroundColor: '#FEF2F2', color: '#F04438' };
            case 'medium priority':
                return { ...base, backgroundColor: '#FFFBEB', color: '#F59E0B' };
            case 'low priority':
            default:
                return { ...base, backgroundColor: '#ECFDF5', color: '#10B981' };
        }
    };

    return (
        <div
            onClick={onTap}
            style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                padding: '16px',
                marginBottom: '16px',
                boxShadow: '0 4px 8px -2px rgba(23, 23, 23, 0.05)',
                cursor: 'pointer'
            }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={getBadgeStyles(priority)}>{priority}</span>
                <div
                    onClick={(e) => { e.stopPropagation(); onMenuTap && onMenuTap(); }}
                    style={{ padding: '4px', cursor: 'pointer', transform: 'rotate(90deg)' }}
                >
                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>...</span>
                </div>
            </div>

            {/* Title & Desc */}
            <div style={{ marginBottom: '12px' }}>
                <h3 style={{
                    margin: '0 0 4px 0',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    lineHeight: '1.3'
                }}>{title}</h3>
                <p style={{
                    margin: 0,
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.3'
                }}>{description}</p>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', marginBottom: '16px' }}></div>

            {/* Details Grid */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                {/* Assigned To */}
                <div style={{ width: '48%' }}>
                    <p style={{
                        fontSize: '12px',
                        fontWeight: '500',
                        color: 'var(--text-secondary)',
                        marginBottom: '4px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase'
                    }}>Assigned To</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--text-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                        }}>{assignedTo}</span>
                        <div style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            backgroundColor: avatarUrl ? 'transparent' : '#D1D5DB',
                            backgroundImage: avatarUrl ? `url(${avatarUrl})` : 'none',
                            backgroundSize: 'cover'
                        }}></div>
                    </div>
                </div>

                {/* Due Date */}
                <div style={{ width: '48%' }}>
                    <p style={{
                        fontSize: '12px',
                        fontWeight: '500',
                        color: 'var(--text-secondary)',
                        marginBottom: '4px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase'
                    }}>Due Date</p>
                    <span style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-primary)'
                    }}>{dueDate}</span>
                </div>
            </div>

            {/* Location */}
            <div>
                <p style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: 'var(--text-secondary)',
                    marginBottom: '4px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase'
                }}>Assigned Location</p>
                <p style={{
                    margin: 0,
                    fontSize: '14px',
                    fontWeight: '600',
                    color: 'var(--text-primary)'
                }}>{location}</p>
            </div>
        </div>
    );
};

export default TaskCard;
