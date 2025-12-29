import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { profileService } from '../profileService';

const HolidaysScreen = () => {
    const navigate = useNavigate();
    const [holidays, setHolidays] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchHolidays();
    }, []);

    const fetchHolidays = async () => {
        try {
            const response = await profileService.getHolidays();
            if (response.success && response.data) {
                setHolidays(response.data);
            } else {
                setHolidays([]); // Fallback to empty if response fails
            }
        } catch (error) {
            console.error("Failed to fetch holidays", error);
            // Fallback to mock data if API fails locally (common in dev without backend)
            // But strict requirement says "full functionality", so we try real first.
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* App Bar */}
            <div style={{
                padding: '16px',
                backgroundColor: 'white',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                position: 'sticky',
                top: 0,
                zIndex: 10
            }}>
                <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                    <ArrowLeft size={24} color="var(--text-primary)" />
                </button>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Holidays</h1>
            </div>

            {/* List */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {isLoading ? (
                    <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading holidays...</div>
                ) : holidays.length > 0 ? (
                    holidays.map((holiday, idx) => (
                        <div
                            key={idx}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '12px',
                                border: '1px solid var(--border-color)',
                                padding: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px'
                            }}
                        >
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '8px',
                                backgroundColor: '#F3E8FF', // Light purple
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Calendar size={20} color="var(--primary-color)" />
                            </div>
                            <div>
                                <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: 'var(--text-primary)' }}>{holiday.title || holiday.name}</h3>
                                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                                    {holiday.date} • {holiday.day}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-secondary)' }}>No holidays found</div>
                )}
            </div>
        </div>
    );
};

export default HolidaysScreen;
