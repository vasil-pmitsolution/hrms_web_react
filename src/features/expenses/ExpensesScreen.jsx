import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import ExpenseCard from './components/ExpenseCard';
import { expenseService } from './expenseService';

const ExpensesScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('PENDING'); // PENDING, APPROVED, REJECTED, DRAFT, CANCELLED
    const [selectedCategory, setSelectedCategory] = useState('All');

    // State for data
    const [expenses, setExpenses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [counts, setCounts] = useState({
        pending: 0,
        approved: 0,
        rejected: 0,
        draft: 0,
        cancelled: 0
    });

    const categories = [
        { label: 'All', value: 'All' },
        { label: 'Food', value: 'FOOD' },
        { label: 'Fuel', value: 'FUEL' },
        { label: 'Travel', value: 'TRAVEL' },
        { label: 'Accommodation', value: 'ACCOMMODATION' },
        { label: 'Medical', value: 'MEDICAL' },
        { label: 'Office Supplies', value: 'OFFICE_SUPPLIES' },
        { label: 'Other', value: 'OTHER' }
    ];

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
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

                setExpenses(allExpenses); // Store raw data

                // Calculate counts
                const newCounts = {
                    pending: allExpenses.filter(e => e && (e.status === 'PENDING' || e.status === 'PENDING_MANAGER_APPROVAL')).length,
                    approved: allExpenses.filter(e => e && e.status === 'APPROVED').length,
                    rejected: allExpenses.filter(e => e && e.status === 'REJECTED').length,
                    draft: allExpenses.filter(e => e && e.status === 'DRAFT').length,
                    cancelled: allExpenses.filter(e => e && e.status === 'CANCELLED').length,
                };
                setCounts(newCounts);

            } else {
                // Fallback mock data for demo
                const mockExpenses = [
                    {
                        id: 1,
                        title: 'Lunch with client',
                        amount: 450,
                        date: '2025-12-25',
                        status: 'PENDING',
                        type: 'FOOD',
                        createdAt: '2025-12-25T12:00:00Z'
                    },
                    {
                        id: 2,
                        title: 'Fuel for office visit',
                        amount: 200,
                        date: '2025-12-24',
                        status: 'APPROVED',
                        type: 'FUEL',
                        createdAt: '2025-12-24T10:00:00Z'
                    },
                    {
                        id: 3,
                        title: 'Office supplies',
                        amount: 1500,
                        date: '2025-12-23',
                        status: 'APPROVED',
                        type: 'OFFICE_SUPPLIES',
                        createdAt: '2025-12-23T14:00:00Z'
                    }
                ];
                setExpenses(mockExpenses);
                const newCounts = {
                    pending: mockExpenses.filter(e => e.status === 'PENDING').length,
                    approved: mockExpenses.filter(e => e.status === 'APPROVED').length,
                    rejected: 0,
                    draft: 0,
                    cancelled: 0,
                };
                setCounts(newCounts);
            }
        } catch (error) {
            console.error("Failed to fetch expenses", error);
            // Fallback mock data
            const mockExpenses = [
                {
                    id: 1,
                    title: 'Lunch with client',
                    amount: 450,
                    date: '2025-12-25',
                    status: 'PENDING',
                    type: 'FOOD',
                    createdAt: '2025-12-25T12:00:00Z'
                },
                {
                    id: 2,
                    title: 'Fuel for office visit',
                    amount: 200,
                    date: '2025-12-24',
                    status: 'APPROVED',
                    type: 'FUEL',
                    createdAt: '2025-12-24T10:00:00Z'
                }
            ];
            setExpenses(mockExpenses);
            const newCounts = {
                pending: mockExpenses.filter(e => e.status === 'PENDING').length,
                approved: mockExpenses.filter(e => e.status === 'APPROVED').length,
                rejected: 0,
                draft: 0,
                cancelled: 0,
            };
            setCounts(newCounts);
        } finally {
            setIsLoading(false);
        }
    };

    // Filter Logic
    const getFilteredExpenses = () => {
        return expenses.filter(expense => {
            // Status Filter
            let statusMatch = false;
            // Map tabs to statuses used in backend
            if (activeTab === 'PENDING') statusMatch = (expense.status === 'PENDING' || expense.status === 'PENDING_MANAGER_APPROVAL');
            else statusMatch = expense.status === activeTab;

            // Category Filter
            const categoryMatch = selectedCategory === 'All' || expense.type === selectedCategory;

            return statusMatch && categoryMatch;
        });
    };

    const filteredList = getFilteredExpenses();

    const tabs = [
        { id: 'PENDING', label: `Pending (${counts.pending})` },
        { id: 'APPROVED', label: `Approved (${counts.approved})` },
        { id: 'REJECTED', label: `Rejected (${counts.rejected})` },
        { id: 'DRAFT', label: `Draft (${counts.draft})` },
        { id: 'CANCELLED', label: `Cancelled (${counts.cancelled})` },
    ];

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* AppBar */}
            <div style={{
                backgroundColor: 'white',
                padding: '16px 20px',
                borderBottom: '1px solid #e2e8f0',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <button
                        onClick={() => navigate(-1)}
                        style={{
                            border: 'none',
                            backgroundColor: '#f3f4f6',
                            borderRadius: '8px',
                            padding: '8px',
                            cursor: 'pointer'
                        }}
                    >
                        <ArrowLeft size={24} color="#374151" />
                    </button>
                    <div>
                        <h1 style={{
                            fontSize: '24px',
                            fontWeight: '600',
                            margin: 0,
                            color: '#1f2937'
                        }}>Expenses</h1>
                        <p style={{
                            margin: '4px 0 0 0',
                            color: '#6b7280',
                            fontSize: '14px'
                        }}>Track and manage your expense claims</p>
                    </div>
                </div>

                {/* Tabs */}
                <div style={{
                    display: 'flex',
                    gap: '24px',
                    borderBottom: '1px solid #e2e8f0',
                    paddingBottom: '12px'
                }}>
                    {tabs.map(tab => (
                        <div
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                padding: '8px 0',
                                borderBottom: activeTab === tab.id ? '2px solid #3b82f6' : '2px solid transparent',
                                color: activeTab === tab.id ? '#3b82f6' : '#6b7280',
                                fontWeight: activeTab === tab.id ? '600' : '500',
                                fontSize: '14px',
                                cursor: 'pointer'
                            }}
                        >
                            {tab.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* Category Filter */}
            <div style={{
                padding: '16px 20px',
                backgroundColor: '#f9fafb',
                borderBottom: '1px solid #e2e8f0'
            }}>
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    overflowX: 'auto'
                }}>
                    {categories.map(cat => (
                        <div
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '20px',
                                backgroundColor: selectedCategory === cat.value ? '#3b82f6' : 'white',
                                color: selectedCategory === cat.value ? 'white' : '#374151',
                                border: '1px solid #d1d5db',
                                fontSize: '14px',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                cursor: 'pointer'
                            }}
                        >
                            {cat.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* List */}
            <div style={{
                flex: 1,
                padding: '20px'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    {isLoading ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
                            Loading expenses...
                        </div>
                    ) : filteredList.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {filteredList.map((expense, idx) => (
                                expense ? <ExpenseCard key={idx} {...expense} /> : null
                            ))}
                        </div>
                    ) : (
                        <div style={{
                            textAlign: 'center',
                            padding: '40px',
                            color: '#6b7280'
                        }}>
                            No expenses found
                        </div>
                    )}
                </div>
            </div>

            {/* FAB */}
            <button
                onClick={() => alert("New Expense Form to be implemented")}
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
                New Expense
            </button>

            <style>
                {`
                    @keyframes fadeInUp {
                        to {
                            transform: translateY(0);
                            opacity: 1;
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

export default ExpensesScreen;
