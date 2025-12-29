import React from 'react';
import { useNavigate } from 'react-router-dom';
import TaskCard from '../../tasks/TaskCard'; // Reusing the card we made

const HomeTaskSection = () => {
    const navigate = useNavigate();

    // Mock Data
    const tasks = [
        {
            title: 'Merchandise & Poster Distribution',
            description: 'Print and distribute posters, T-shirts, and film merchandise.',
            assignedTo: 'Rajesh Raj',
            dueDate: '20/02/2025',
            location: 'Kukkatpally, Hyderabad',
            priority: 'High Priority'
        },
        {
            title: 'Event Setup',
            description: 'Coordinate with local vendors for the movie premiere.',
            assignedTo: 'Priya',
            dueDate: '25/02/2025',
            location: 'Jubilee Hills',
            priority: 'Medium Priority'
        }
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
            <h2 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: 'var(--text-primary)',
                marginBottom: '24px'
            }}>Upcoming Tasks</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '20px'
            }}>
                {tasks.map((task, idx) => (
                    <TaskCard key={idx} {...task} onTap={() => navigate('/task-detail', { state: { task } })} />
                ))}
            </div>
        </div>
    );
};

export default HomeTaskSection;
