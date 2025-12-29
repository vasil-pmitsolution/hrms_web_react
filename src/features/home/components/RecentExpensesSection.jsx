import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { expenseService } from '../../expenses/expenseService';
import ExpenseCard from '../../expenses/components/ExpenseCard';

const RecentExpensesSection = () => {
    const navigate = useNavigate();
    const [recentExpenses, setRecentExpenses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchRecentExpenses();
    }, []);

    const fetchRecentExpenses = async () => {
        setIsLoading(true);
        try {
            const response = await expenseService.getExpenses();
            if (response.success && response.data) {
                // Handle different response structures
                let allExpenses = [];
                if (Array.isArray(response.data)) {
                    allExpenses = response.data;
                } else if (response.data && Array.isArray(response.data.data)) {
                    allExpenses = response.data.data;
                } else if (response.data && Array.isArray(response.data.expenses)) {
                    allExpenses = response.data.expenses;
                } else {
                    console.log('Unexpected response structure:', response);
                    allExpenses = [];
                }

                // Take only the first 3 recent expenses, sorted by date descending
                const sortedExpenses = allExpenses.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
                const recentOnes = sortedExpenses.slice(0, 3);
                setRecentExpenses(recentOnes);
            } else {
                // Fallback mock data
                const mockExpenses = [
                    {
                        id: 1,
                        title: 'Lunch with client',
                        amount: 450,
                        date: '2025-12-25',
                        status: 'APPROVED',
                        type: 'FOOD',
                        createdAt: '2025-12-25T12:00:00Z'
                    },
                    {
                        id: 2,
                        title: 'Fuel for office visit',
                        amount: 200,
                        date: '2025-12-24',
                        status: 'PENDING',
                        type: 'FUEL',
                        createdAt: '2025-12-24T10:00:00Z'
                    }
                ];
                setRecentExpenses(mockExpenses);
            }
        } catch (error) {
            console.error("Failed to fetch recent expenses", error);
            setRecentExpenses([]);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'APPROVED': return '#10B981';
            case 'REJECTED': return '#EF4444';
            case 'PENDING': case 'PENDING_MANAGER_APPROVAL': return '#F59E0B';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid var(--border-color)'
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
                }}>Recent Expenses</h2>
                <span style={{
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    fontWeight: '500'
                }}>
                    Recent 3 expenses
                </span>
            </div>

            {isLoading ? (
                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                    Loading expenses...
                </div>
            ) : recentExpenses.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {recentExpenses.map((expense, idx) => (
                        <ExpenseCard key={idx} expense={expense} />
                    ))}
                </div>
            ) : (
                <div style={{ marginTop: '20px' }}>
                    <div
                        onClick={() => navigate('/expenses')}
                        style={{
                            background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                            borderRadius: '16px',
                            padding: '20px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
                            border: '2px solid transparent'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(139, 92, 246, 0.4)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            e.currentTarget.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.3)';
                            e.currentTarget.style.borderColor = 'transparent';
                        }}
                    >
                        <div style={{
                            fontSize: '24px',
                            marginBottom: '8px',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                        }}>
                            💰
                        </div>
                        <h3 style={{
                            color: 'white',
                            fontSize: '18px',
                            fontWeight: '700',
                            margin: '0 0 8px 0',
                            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                        }}>
                            View All Expenses
                        </h3>
                        <p style={{
                            color: 'rgba(255,255,255,0.9)',
                            fontSize: '14px',
                            margin: '0 0 16px 0',
                            fontWeight: '500'
                        }}>
                            Track and manage your expense claims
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
                            View Now
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RecentExpensesSection;