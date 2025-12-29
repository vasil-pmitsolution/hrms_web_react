import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from './authService';
import { Eye, EyeOff } from 'lucide-react';

const LoginScreen = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (phone.length < 10) {
            setError('Please enter a valid phone number');
            return;
        }
        if (!password) {
            setError('Password is required');
            return;
        }

        setIsLoading(true);
        try {
            const response = await login(phone, password);

            if (response.success && response.data) {
                // Store tokens
                if (response.data.tokens?.accessToken) {
                    localStorage.setItem('token', response.data.tokens.accessToken);
                    localStorage.setItem('refreshToken', response.data.tokens.refreshToken);
                }

                // Store user details
                if (response.data.user) {
                    const userData = {
                        id: response.data.user.id,
                        email: response.data.user.email,
                        firstName: response.data.user.firstName,
                        lastName: response.data.user.lastName,
                        name: `${response.data.user.firstName} ${response.data.user.lastName}`,
                        role: response.data.user.role,
                        panel: response.data.user.panel,
                        companyId: response.data.user.companyId,
                        employeeId: response.data.user.employeeId
                    };
                    localStorage.setItem('user', JSON.stringify(userData));
                }

                // Check for password change requirement
                if (response.data.requiresPasswordChange) {
                    navigate('/change-password'); // Warning: Route not implemented yet
                } else {
                    navigate('/landing');
                }
            } else {
                setError(response.message || 'Login failed');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--background-color)',
            fontFamily: 'var(--font-family)'
        }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px' }}>
                <div style={{
                    maxWidth: '400px',
                    width: '100%',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '48px'
                }}>
                    {/* Top Logo */}
                    <img
                        src="/assets/images/logos/loginToplogo.png"
                        alt="Logo"
                        style={{ width: '48px', height: '48px', marginBottom: '16px' }}
                        onError={(e) => { e.target.style.display = 'none' }}
                    />

                    <h1 style={{
                        fontSize: '32px',
                        fontWeight: 'bold',
                        color: 'var(--text-primary)',
                        marginBottom: '8px'
                    }}>
                        Welcome Back
                    </h1>
                    <p style={{
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        marginBottom: '32px'
                    }}>
                        Effortlessly manage your daily operations
                    </p>

                    <form onSubmit={handleLogin}>
                        {/* Phone Input */}
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'none' }}>Phone Number</label>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                padding: '12px 16px',
                                backgroundColor: 'white'
                            }}>
                                <span style={{ marginRight: '8px', fontWeight: '500' }}>+91</span>
                                <div style={{ width: '1px', height: '20px', backgroundColor: 'var(--border-color)', marginRight: '8px' }}></div>
                                <input
                                    type="tel"
                                    placeholder="Enter phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    style={{
                                        border: 'none',
                                        outline: 'none',
                                        fontSize: '16px',
                                        width: '100%',
                                        color: 'var(--text-primary)'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div style={{ marginBottom: '24px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                padding: '12px 16px',
                                backgroundColor: 'white'
                            }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{
                                        border: 'none',
                                        outline: 'none',
                                        fontSize: '16px',
                                        width: '100%',
                                        color: 'var(--text-primary)'
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div style={{
                                color: 'var(--danger-color)',
                                marginBottom: '16px',
                                fontSize: '14px'
                            }}>
                                {error}
                            </div>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                background: 'var(--primary-gradient)',
                                color: 'var(--primary-foreground)',
                                border: 'none',
                                borderRadius: '8px',
                                padding: '16px',
                                fontSize: '16px',
                                fontWeight: '600',
                                opacity: isLoading ? 0.7 : 1,
                                cursor: isLoading ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {isLoading ? 'Logging in...' : 'Continue'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom Illustration */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                paddingBottom: '16px'
            }}>
                <img
                    src="/assets/images/other_images/loginImage.png"
                    alt="Login Illustration"
                    style={{
                        maxWidth: '100%',
                        maxHeight: '35vh',
                        objectFit: 'contain'
                    }}
                    onError={(e) => { e.target.style.display = 'none' }}
                />
            </div>
        </div>
    );
};

export default LoginScreen;
