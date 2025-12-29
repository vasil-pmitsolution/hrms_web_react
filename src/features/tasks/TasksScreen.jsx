import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../home/Layout';
import TaskCard from './TaskCard';

const TasksScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(0);

    // Mock Data from Flutter file
    const pendingTasks = [
        {
            title: 'Merchandise & Poster Distribution',
            description: 'Print and distribute posters, T-shirts, and film merchandise to fans and theaters.',
            assignedTo: 'Rajesh Raj',
            dueDate: '20/02/2025',
            location: '3-12, Sagar nagar, Kukkatpally ,Hyderabad , India',
            priority: 'High Priority',
            avatarUrl: null,
        },
    ];

    const inProgressTasks = [
        {
            title: 'Event Setup & Coordination',
            description: 'Coordinate with local vendors and set up promotional materials for the movie premiere.',
            assignedTo: 'Priya Sharma',
            dueDate: '25/02/2025',
            location: 'PVR Cinemas, Jubilee Hills, Hyderabad, India',
            priority: 'Medium Priority',
            avatarUrl: null,
        },
    ];

    const completedTasks = [
        {
            title: 'Social Media Campaign',
            description: 'Create and manage social media posts for the upcoming movie release.',
            assignedTo: 'Amit Kumar',
            dueDate: '28/02/2025',
            location: 'Remote',
            priority: 'Low Priority',
            avatarUrl: null,
        },
    ];

    const tabs = [
        { title: 'Pending', count: pendingTasks.length, data: pendingTasks },
        { title: 'Inprogress', count: inProgressTasks.length, data: inProgressTasks },
        { title: 'Completed', count: completedTasks.length, data: completedTasks },
    ];

    return (
        <Layout>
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
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        marginBottom: '8px'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                        }}>
                            📋
                        </div>
                        <div>
                            <h1 style={{
                                fontSize: '28px',
                                fontWeight: '800',
                                margin: 0,
                                background: 'linear-gradient(135deg, var(--primary-color), #7C3AED)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>Your Tasks</h1>
                            <p style={{
                                margin: '4px 0 0 0',
                                color: 'var(--text-secondary)',
                                fontSize: '16px',
                                fontWeight: '500'
                            }}>Manage and track your tasks effectively</p>
                        </div>
                    </div>
                </div>

                {/* Tab Selector */}
                <div style={{
                    position: 'relative',
                    background: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex' }}>
                        {tabs.map((tab, index) => {
                            const isActive = activeTab === index;
                            return (
                                <div
                                    key={index}
                                    onClick={() => setActiveTab(index)}
                                    style={{
                                        flex: 1,
                                        textAlign: 'center',
                                        padding: '16px 20px',
                                        cursor: 'pointer',
                                        color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                                        fontWeight: isActive ? '700' : '500',
                                        fontSize: '16px',
                                        transition: 'all 0.3s ease',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseOver={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.backgroundColor = 'rgba(108, 1, 138, 0.05)';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }
                                    }}
                                >
                                    {tab.title} ({tab.count})
                                    {isActive && (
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
                            );
                        })}
                    </div>
                </div>

                {/* Task List */}
                <div style={{
                    flex: 1,
                    padding: '24px',
                    background: 'transparent'
                }}>
                    <div style={{
                        display: 'grid',
                        gap: '16px',
                        maxWidth: '800px',
                        margin: '0 auto'
                    }}>
                        {tabs[activeTab].data.map((task, idx) => (
                            <div key={idx} style={{
                                animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
                                transform: 'translateY(20px)',
                                opacity: 0
                            }}>
                                <TaskCard
                                    {...task}
                                    onTap={() => navigate('/task-detail', { state: { task } })}
                                    onMenuTap={() => { alert('Menu clicked for ' + task.title) }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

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
                `}
            </style>
        </Layout>
    );
};

export default TasksScreen;
