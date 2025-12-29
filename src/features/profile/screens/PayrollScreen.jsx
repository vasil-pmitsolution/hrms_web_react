import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Wallet } from 'lucide-react';

const PayrollScreen = () => {
    const navigate = useNavigate();

    // Mock Data from Flutter code
    const salarySlips = [
        { month: 'October', year: '2023', amount: '₹ 26,807.00', startDate: '01 Oct 2023', endDate: '31 Oct 2023' },
        { month: 'September', year: '2023', amount: '₹ 26,807.00', startDate: '01 Sep 2023', endDate: '30 Sep 2023' },
        { month: 'August', year: '2023', amount: '₹ 26,807.00', startDate: '01 Aug 2023', endDate: '31 Aug 2023' },
        { month: 'July', year: '2023', amount: '₹ 26,807.00', startDate: '01 Jul 2023', endDate: '31 Jul 2023' },
        { month: 'June', year: '2023', amount: '₹ 26,807.00', startDate: '01 Jun 2023', endDate: '30 Jun 2023' },
    ];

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
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Salary Slip</h1>
            </div>

            {/* List */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {salarySlips.map((slip, idx) => (
                    <div
                        key={idx}
                        style={{
                            backgroundColor: 'white',
                            borderRadius: '12px',
                            border: '1px solid var(--border-color)',
                            padding: '16px',
                            boxShadow: '0 4px 8px -2px rgba(23, 23, 23, 0.05)',
                            display: 'flex',
                            gap: '14px'
                        }}
                    >
                        {/* Icon */}
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '30px',
                            backgroundColor: '#F3E8FF', // Light purple
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Wallet size={24} color="var(--primary-color)" />
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{ fontSize: '15px', fontWeight: '500', color: 'black' }}>
                                    {slip.month}, {slip.year}
                                </span>
                                <span style={{ fontSize: '15px', fontWeight: '500', color: 'black' }}>
                                    {slip.amount}
                                </span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '12px', color: '#9198A4' }}>
                                    {slip.startDate} - {slip.endDate}
                                </span>

                                <button
                                    onClick={() => alert(`Downloading ${slip.month}...`)}
                                    style={{
                                        border: 'none',
                                        background: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        cursor: 'pointer',
                                        color: 'var(--primary-color)',
                                        fontSize: '12px',
                                        fontWeight: '400'
                                    }}
                                >
                                    <Download size={14} />
                                    Download
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PayrollScreen;
