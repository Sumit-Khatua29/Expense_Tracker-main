import React from 'react';

const ThemeToggle = ({ theme, toggleTheme }) => {
    return (
        <button
            onClick={toggleTheme}
            className={`btn btn-secondary ${theme === 'light' ? 'glass-strong' : ''}`}
            style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                zIndex: 10
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            {theme === 'dark' ? (
                <span style={{ fontSize: '1.2rem' }}>☀️</span>
            ) : (
                <span style={{ fontSize: '1.2rem' }}>🌙</span>
            )}
        </button>
    );
};

export default ThemeToggle;
