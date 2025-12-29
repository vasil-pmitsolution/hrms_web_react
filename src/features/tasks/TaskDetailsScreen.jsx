import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, User, Calendar, AlertCircle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const TaskDetailsScreen = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [task, setTask] = useState(null);

    useEffect(() => {
        if (location.state && location.state.task) {
            setTask(location.state.task);
        } else {
            // Fallback or redirect if no task passed
            console.warn("No task data passed to details");
        }
    }, [location]);

    if (!task) return <div style={{ padding: '20px' }}>Loading task details...</div>;

    // Parse location if it's a string, or mock coordinates if we don't have lat/long
    // In Flutter, TaskLocationService returns specific coords.
    // We'll mock coordinates for the map if not present.
    const mapCenter = [17.4924, 78.3984]; // Default Hyderabad

    return (
        <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* AppBar */}
            <div style={{
                padding: '16px',
                backgroundColor: 'white',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                position: 'sticky',
                top: 0,
                zIndex: 1000
            }}>
                <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                    <ArrowLeft size={24} color="var(--text-primary)" />
                </button>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Task Details</h1>
            </div>

            <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
                {/* Title and Badge */}
                <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <span style={{
                            fontSize: '12px',
                            fontWeight: '600',
                            color: task.priority === 'High Priority' ? '#EF4444' : (task.priority === 'Medium Priority' ? '#F59E0B' : '#10B981'),
                            backgroundColor: task.priority === 'High Priority' ? '#FEE2E2' : (task.priority === 'Medium Priority' ? '#FEF3C7' : '#D1FAE5'),
                            padding: '4px 8px',
                            borderRadius: '4px'
                        }}>
                            {task.priority || 'Medium Priority'}
                        </span>
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
                        {task.title}
                    </h2>
                </div>

                {/* Description */}
                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '8px' }}>Description</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        {task.description}
                    </p>
                </div>

                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                    <InfoBox icon={Calendar} label="Due Date" value={task.dueDate} />
                    <InfoBox icon={User} label="Assigned To" value={task.assignedTo} />
                </div>

                {/* Location Map */}
                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={18} /> Location
                    </h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                        {task.location}
                    </p>
                    <div style={{ height: '200px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                        <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />
                            <Marker position={mapCenter}>
                                <Popup>
                                    Task Location
                                </Popup>
                            </Marker>
                        </MapContainer>
                    </div>
                </div>

                {/* Status Bar / Actions */}
                <div style={{
                    backgroundColor: '#EFF6FF',
                    borderRadius: '12px',
                    padding: '16px',
                    border: '1px solid #DBEAFE',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#1E40AF' }}>
                        <AlertCircle size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Task Status</span>
                    </div>
                    {/* Slider Button Mock */}
                    <button
                        onClick={() => alert("Task Started!")}
                        style={{
                            width: '100%',
                            padding: '14px',
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '30px',
                            fontWeight: '600',
                            fontSize: '16px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                    >
                        Slide to Start Task
                    </button>
                    <p style={{ fontSize: '12px', color: '#6B7280', textAlign: 'center' }}>
                        You need to be within 100m of location
                    </p>
                </div>
            </div>
        </div>
    );
};

const InfoBox = ({ icon: Icon, label, value }) => (
    <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Icon size={16} color="var(--text-secondary)" />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</span>
        </div>
        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{value}</span>
    </div>
);

export default TaskDetailsScreen;
