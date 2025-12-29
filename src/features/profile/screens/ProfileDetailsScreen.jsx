import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Image as ImageIcon, X } from 'lucide-react';

const ProfileDetailsScreen = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [name, setName] = useState("Rakesh Kumar");
    const [image, setImage] = useState(null); // URL or File object
    const [showEditName, setShowEditName] = useState(false);
    const [showImagePicker, setShowImagePicker] = useState(false);

    // Temp state for editing name
    const [tempName, setTempName] = useState(name);

    const handleImagePick = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
            setShowImagePicker(false);
        }
    };

    const saveName = () => {
        setName(tempName);
        setShowEditName(false);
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
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Profile Details</h1>
            </div>

            <div style={{ padding: '32px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* Profile Photo */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
                    <div
                        onClick={() => setShowImagePicker(true)}
                        style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50px',
                            backgroundColor: '#D1D5DB', // Avatar Gray
                            position: 'relative',
                            cursor: 'pointer',
                            overflow: 'hidden'
                        }}
                    >
                        {image ? (
                            <img src={image} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <div style={{
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: 'rgba(0,0,0,0.3)'
                            }}>
                                <ImageIcon size={32} color="white" />
                            </div>
                        )}
                    </div>
                    <span
                        onClick={() => setShowImagePicker(true)}
                        style={{
                            marginTop: '12px',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer'
                        }}
                    >
                        Change Photo
                    </span>
                </div>

                {/* Info List */}
                <div style={{ width: '100%', maxWidth: '600px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '0 16px' }}>
                    <InfoRow
                        label="Name"
                        value={name}
                        showDivider
                        onTap={() => { setTempName(name); setShowEditName(true); }}
                        isEditable
                    />
                    <InfoRow label="Phone Number" value="+91 9876543210" showDivider />
                    <InfoRow label="Email" value="Rakesh@pmit.com" showDivider />
                    <InfoRow
                        label="Address"
                        value="Karthika, Society Rd, Shastri Nagar, Maradu, Kochi, Ernakulam, Kerala 682304"
                        isMultiline
                    />
                </div>
            </div>

            {/* Edit Name Modal (Bottom Sheet style) */}
            {showEditName && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'flex-end' // Bottom sheet
                }}>
                    <div style={{
                        width: '100%',
                        backgroundColor: 'white',
                        borderTopLeftRadius: '16px',
                        borderTopRightRadius: '16px',
                        padding: '24px 16px',
                        animation: 'slideUp 0.3s ease-out'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <span style={{ fontSize: '16px', fontWeight: '600' }}>Enter your name</span>
                            <X size={20} color="var(--text-secondary)" onClick={() => setShowEditName(false)} style={{ cursor: 'pointer' }} />
                        </div>

                        <input
                            type="text"
                            value={tempName}
                            onChange={(e) => setTempName(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)',
                                fontSize: '14px',
                                marginBottom: '20px'
                            }}
                        />

                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button
                                onClick={saveName}
                                style={{
                                    padding: '8px 24px',
                                    borderRadius: '10px',
                                    background: 'var(--primary-gradient)',
                                    color: 'white',
                                    border: 'none',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Image Picker Modal */}
            {showImagePicker && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'flex-end'
                }}>
                    <div style={{
                        width: '100%',
                        backgroundColor: 'white',
                        borderTopLeftRadius: '16px',
                        borderTopRightRadius: '16px',
                        padding: '24px 16px',
                    }}>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <div
                                onClick={() => fileInputRef.current.click()}
                                style={{
                                    flex: 1,
                                    padding: '16px',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                <ImageIcon size={24} color="var(--primary-color)" />
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>Gallery</span>
                            </div>
                            <div
                                onClick={() => alert("Camera not supported in web browser for this demo. Use Gallery.")}
                                style={{
                                    flex: 1,
                                    padding: '16px',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                <Camera size={24} color="var(--primary-color)" />
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>Camera</span>
                            </div>
                        </div>
                        <div style={{ marginTop: '16px', textAlign: 'center' }}>
                            <span
                                onClick={() => setShowImagePicker(false)}
                                style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-secondary)', cursor: 'pointer' }}
                            >
                                Cancel
                            </span>
                        </div>
                    </div>
                </div>
            )}

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/*"
                onChange={handleImagePick}
            />
        </div>
    );
};

const InfoRow = ({ label, value, showDivider, isMultiline, onTap, isEditable }) => (
    <div
        onClick={isEditable ? onTap : undefined}
        style={{
            padding: '16px 0',
            borderBottom: showDivider ? '1px solid var(--border-color)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            cursor: isEditable ? 'pointer' : 'default'
        }}
    >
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

export default ProfileDetailsScreen;
