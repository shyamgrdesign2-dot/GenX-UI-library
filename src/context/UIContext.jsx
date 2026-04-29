import React, { createContext, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';

/**
 * @file UIContext.jsx
 * @description Minimal context for UI Library configuration (basename, theme, etc.)
 */

const UIContext = createContext(null);

export const UIProvider = ({ children, basename }) => {
    // Use provided basename, or pick up from Vite's BASE_URL / VITE_BASENAME
    const value = useMemo(() => ({
        basename: basename || import.meta.env.VITE_BASENAME || import.meta.env.BASE_URL || '/',
    }), [basename]);

    return (
        <UIContext.Provider value={value}>
            {children}
        </UIContext.Provider>
    );
};

UIProvider.propTypes = {
    children: PropTypes.node.isRequired,
    basename: PropTypes.string,
};


export const useUI = () => {
    const context = useContext(UIContext);
    if (!context) {
        return {
            basename: import.meta.env.VITE_BASENAME || import.meta.env.BASE_URL || '/',
        };
    }
    return context;
};

export default UIContext;
