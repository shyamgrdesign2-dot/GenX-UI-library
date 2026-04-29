/**
 * @file SkeletonLoader.jsx
 * @description Skeleton loading placeholder component with wave/shimmer animation
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import React from 'react';

// Shimmer wave animation styles
const shimmerStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite ease-in-out',
};

const SkeletonLoader = ({ rows = 4, columns = 3 }) => {
    return (
        <>
            {/* Keyframes for shimmer animation */}
            <style>
                {`
                    @keyframes shimmer {
                        0% { background-position: 200% 0; }
                        100% { background-position: -200% 0; }
                    }
                `}
            </style>
            <div className="flex flex-col gap-4 p-2">
                {/* Form fields skeleton */}
                {[...Array(rows)].map((_, rowIndex) => (
                    <div key={rowIndex} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                        {[...Array(columns)].map((_, colIndex) => (
                            <div key={colIndex} className="flex flex-col gap-1">
                                <div className="h-3 w-20 rounded" style={shimmerStyle}></div>
                                <div className="h-8 rounded" style={shimmerStyle}></div>
                            </div>
                        ))}
                    </div>
                ))}
                {/* Checkboxes skeleton */}
                <div className="flex gap-4 mt-2">
                    {[...Array(4)].map((_, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded" style={shimmerStyle}></div>
                            <div className="h-3 w-16 rounded" style={shimmerStyle}></div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default SkeletonLoader;

