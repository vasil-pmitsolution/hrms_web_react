import React from 'react';
import TopNavigation from './components/TopNavigation';

const Layout = ({ children }) => {
    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--background-color)'
        }}>
            <TopNavigation />
            {children}
        </div>
    );
};

export default Layout;
