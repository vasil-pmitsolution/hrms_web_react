import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profileService } from '../profileService';

const OrganizationInfoScreen = () => {
    const navigate = useNavigate();
    const [orgInfo, setOrgInfo] = useState({
        name: '--',
        website: '--',
        phone: '--',
        email: '--',
        address: '--'
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                const response = await profileService.getOrgInfo();
                if (response.success && response.data) {
                    // Adapt to backend response structure
                    // Flutter: orgInfo.company?.name, branch?.contactInfo?.phone, branch?.location
                    // We assume response.data has these fields
                    const d = response.data;
                    setOrgInfo({
                        name: d.company?.name || d.name || '--',
                        website: d.company?.website || d.website || '--',
                        phone: d.branch?.contactInfo?.phone || d.phone || '--',
                        email: d.company?.email || d.email || '--',
                        address: d.branch?.location?.address ?
                            `${d.branch.location.address.street || ''}, ${d.branch.location.address.city || ''}, ...` : // simplified
                            (d.address || '--')
                    });
                }
            } catch (error) {
                console.error("Failed to fetch org info", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInfo();
    }, []);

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
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Organisation Information</h1>
            </div>

            {/* Content */}
            <div style={{ padding: '32px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* Logo */}
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50px',
                    background: 'var(--primary-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '32px',
                    boxShadow: '0 4px 12px rgba(108, 1, 138, 0.2)'
                }}>
                    <img
                        src="/assets/images/logos/spash_screen_icon.png"
                        alt="Logo"
                        style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                </div>

                {/* Info List */}
                <div style={{ width: '100%', maxWidth: '600px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '0 16px' }}>
                    {isLoading ? (
                        <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
                    ) : (
                        <>
                            <InfoRow label="Organisation Name" value={orgInfo.name} showDivider />
                            <InfoRow label="Website" value={orgInfo.website} showDivider />
                            <InfoRow label="Mobile Number" value={orgInfo.phone} showDivider />
                            <InfoRow label="Email" value={orgInfo.email} showDivider />
                            <InfoRow label="Address" value={orgInfo.address} isMultiline />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const InfoRow = ({ label, value, showDivider, isMultiline }) => (
    <div style={{
        padding: '16px 0',
        borderBottom: showDivider ? '1px solid var(--border-color)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>{label}</span>
        <span style={{
            fontSize: '15px',
            color: 'var(--text-primary)',
            fontWeight: '600',
            lineHeight: isMultiline ? '1.5' : '1.3'
        }}>
            {value}
        </span>
    </div>
);

export default OrganizationInfoScreen;
