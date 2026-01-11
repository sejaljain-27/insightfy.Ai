import React, { createContext, useContext, useState } from 'react';
import { platformData } from '../data/mockData';

const PlatformContext = createContext();

export function PlatformProvider({ children }) {
    const [platform, setPlatform] = useState('instagram'); // Default to Instagram

    const currentData = platformData[platform];

    const value = {
        platform,
        setPlatform,
        currentData,
        colors: currentData.color,
        icon: currentData.icon
    };

    return (
        <PlatformContext.Provider value={value}>
            {children}
        </PlatformContext.Provider>
    );
}

export function usePlatform() {
    const context = useContext(PlatformContext);
    if (context === undefined) {
        throw new Error('usePlatform must be used within a PlatformProvider');
    }
    return context;
}
