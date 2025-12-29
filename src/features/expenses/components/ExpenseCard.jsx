import React from 'react';
import { Calendar, MapPin, Receipt } from 'lucide-react';

const ExpenseCard = (props) => {
    const expense = props.expense || props;
    const onTap = props.onTap;
    if (!expense) return null;

    const getStatusColor = (status) => {
        switch (status?.toUpperCase()) {
            case 'APPROVED': return { bg: '#ECFDF5', text: '#10B981' };
            case 'REJECTED': return { bg: '#FEF2F2', text: '#F04438' };
            case 'PENDING': return { bg: '#FFFBEB', text: '#F59E0B' };
            default: return { bg: '#F3F4F6', text: '#6B7280' };
        }
    };

    const statusStyle = getStatusColor(expense.status);

    const getCategoryIcon = (category) => {
        const cat = category?.toLowerCase();
        if (cat === 'food') return '🍽️';
        if (cat === 'fuel') return '⛽';
        if (cat === 'travel') return '✈️';
        if (cat === 'accommodation') return '🏨';
        if (cat === 'medical') return '⚕️';
        return '💼';
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
    };

    const formatAmount = (amount) => {
        return `₹${amount?.toFixed(2) || '0.00'}`;
    };

    return (
        <div
            onClick={onTap}
            style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                padding: '16px',
                cursor: 'pointer',
                marginBottom: '12px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                transition: 'box-shadow 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'}
            onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
        >
            {/* Header row with category icon, title */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                {/* Category icon */}
                <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    backgroundColor: '#F0E6F3',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '8px'
                }}>
                    <span style={{ fontSize: '16px' }}>{getCategoryIcon(expense.expenseCategory || expense.type)}</span>
                </div>

                {/* Title */}
                <div style={{
                    flex: 1,
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#181324',
                    lineHeight: '1.375'
                }}>
                    {expense.expenseCategory || expense.type || 'Expense'} Expense
                </div>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', backgroundColor: '#E2E8F0', marginBottom: '12px' }} />

            {/* Bottom row with amount and date */}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {/* Total amount section */}
                <div>
                    <div style={{
                        fontSize: '10px',
                        fontWeight: '500',
                        color: '#95929A',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '4px'
                    }}>
                        TOTAL AMOUNT
                    </div>
                    <div style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#181324'
                    }}>
                        {formatAmount(expense.amount)}
                    </div>
                </div>

                {/* Added date section */}
                <div>
                    <div style={{
                        fontSize: '10px',
                        fontWeight: '500',
                        color: '#95929A',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '4px'
                    }}>
                        ADDED DATE
                    </div>
                    <div style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#181324'
                    }}>
                        {formatDate(expense.createdAt || expense.date)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpenseCard;
