import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import LeaveHeader from './components/LeaveHeader';
import { leaveService } from './leaveService';

const LeavesScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(0); // 0: Approvals, 1: History
    const [leaves, setLeaves] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        setIsLoading(true);
        try {
            const response = await leaveService.getLeaves();
            if (response.success && response.data) {
                setLeaves(response.data);
            } else {
                setLeaves([]);
            }
        } catch (error) {
            console.error("Failed to fetch leaves", error);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) { // Assuming backend returns uppercase
            case 'APPROVED': return '#10B981';
            case 'REJECTED': return '#EF4444';
            case 'PENDING': return '#F59E0B';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* AppBar */}
            <div style={{
                padding: '20px 24px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(0,0,0,0.1)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            border: 'none',
                            background: 'rgba(0,0,0,0.05)',
                            borderRadius: '12px',
                            padding: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
                    >
                        <ArrowLeft size={24} color="var(--text-primary)" />
                    </button>
                    <div>
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: '800',
                            margin: 0,
                            background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>Leaves</h1>
                        <p style={{
                            margin: '4px 0 0 0',
                            color: 'var(--text-secondary)',
                            fontSize: '16px',
                            fontWeight: '500'
                        }}>Manage your leave requests and history</p>
                    </div>
                </div>
            </div>

            {/* Header Cards (Balances) */}
            <LeaveHeader />

            {/* Tabs */}
            <div style={{
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(10px)',
                marginTop: '16px',
                borderBottom: '1px solid rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex' }}>
                    {['Approvals', 'Leave History'].map((tab, index) => (
                        <div
                            key={index}
                            onClick={() => setActiveTab(index)}
                            style={{
                                flex: 1,
                                textAlign: 'center',
                                padding: '16px 20px',
                                cursor: 'pointer',
                                borderBottom: activeTab === index ? '3px solid var(--primary-color)' : '3px solid transparent',
                                color: activeTab === index ? 'var(--primary-color)' : 'var(--text-secondary)',
                                fontWeight: activeTab === index ? '700' : '500',
                                fontSize: '16px',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onMouseOver={(e) => {
                                if (activeTab !== index) {
                                    e.currentTarget.style.backgroundColor = 'rgba(108, 1, 138, 0.05)';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (activeTab !== index) {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }
                            }}
                        >
                            {tab}
                            {activeTab === index && (
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '60%',
                                    height: '3px',
                                    background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                    borderRadius: '2px',
                                    animation: 'slideIn 0.3s ease-out'
                                }} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* List Content */}
            <div style={{
                padding: '24px',
                flex: 1,
                background: 'transparent'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    {activeTab === 1 && ( // Leave History
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {isLoading ? (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '40px',
                                    background: 'rgba(255,255,255,0.8)',
                                    borderRadius: '16px',
                                    backdropFilter: 'blur(10px)'
                                }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        border: '3px solid var(--primary-color)',
                                        borderTop: '3px solid transparent',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite',
                                        margin: '0 auto 16px'
                                    }} />
                                    Loading leave history...
                                </div>
                            ) : leaves.length > 0 ? (
                                leaves.map((leave, idx) => (
                                    <div key={idx} style={{
                                        background: 'rgba(255,255,255,0.9)',
                                        padding: '20px',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        backdropFilter: 'blur(10px)',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                        animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
                                        transform: 'translateY(20px)',
                                        opacity: 0,
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer'
                                    }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <span style={{
                                                fontWeight: '700',
                                                fontSize: '18px',
                                                color: 'var(--text-primary)'
                                            }}>{leave.leaveType || 'Leave'}</span>
                                            <span style={{
                                                fontSize: '12px',
                                                fontWeight: '700',
                                                color: getStatusColor(leave.status),
                                                backgroundColor: getStatusColor(leave.status) + '20',
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {leave.status}
                                            </span>
                                        </div>
                                        <div style={{
                                            fontSize: '14px',
                                            color: 'var(--text-secondary)',
                                            marginBottom: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                            📅 {leave.startDate} - {leave.endDate}
                                        </div>
                                        <div style={{
                                            fontSize: '14px',
                                            color: 'var(--text-secondary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                            📝 {leave.reason}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div style={{
                                    textAlign: 'center',
                                    padding: '60px 40px',
                                    background: 'rgba(255,255,255,0.8)',
                                    borderRadius: '20px',
                                    backdropFilter: 'blur(10px)',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                                }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
                                        borderRadius: '50%',
                                        margin: '0 auto 20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '36px',
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
                                    }}>
                                        🏖️
                                    </div>
                                    <h3 style={{
                                        margin: '0 0 8px 0',
                                        color: 'var(--text-primary)',
                                        fontSize: '20px',
                                        fontWeight: '700'
                                    }}>No leave history</h3>
                                    <p style={{
                                        margin: 0,
                                        color: 'var(--text-secondary)',
                                        fontSize: '16px'
                                    }}>Your approved and rejected leaves will appear here</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 0 && ( // Approvals
                        <div style={{
                            textAlign: 'center',
                            padding: '60px 40px',
                            background: 'rgba(255,255,255,0.8)',
                            borderRadius: '20px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                            maxWidth: '500px',
                            margin: '0 auto'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
                                borderRadius: '50%',
                                margin: '0 auto 20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '36px',
                                boxShadow: '0 8px 24px rgba(59, 130, 246, 0.2)'
                            }}>
                                ✅
                            </div>
                            <h3 style={{
                                margin: '0 0 8px 0',
                                color: 'var(--text-primary)',
                                fontSize: '20px',
                                fontWeight: '700'
                            }}>All caught up!</h3>
                            <p style={{
                                margin: 0,
                                color: 'var(--text-secondary)',
                                fontSize: '16px'
                            }}>No pending leave approvals at the moment</p>
                        </div>
                    )}
                </div>
            </div>

            {/* FAB */}
            <button
                onClick={() => alert("Apply Leave Form to be implemented")}
                style={{
                    position: 'fixed',
                    bottom: '32px',
                    right: '32px',
                    background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '20px',
                    padding: '16px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 8px 24px rgba(108, 1, 138, 0.4)',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '700',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(108, 1, 138, 0.5)';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(108, 1, 138, 0.4)';
                }}
            >
                <Plus size={20} />
                Apply Leave
            </button>

            <style>
                {`
                    @keyframes fadeInUp {
                        to {
                            transform: translateY(0);
                            opacity: 1;
                        }
                    }
                    @keyframes slideIn {
                        from {
                            width: 0;
                        }
                        to {
                            width: 60%;
                        }
                    }
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
};

export default LeavesScreen;
