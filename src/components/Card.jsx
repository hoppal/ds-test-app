import React from 'react';

const Card = ({ children, className = '' }) => {
    return (
        <div className={`bg-white shadow-md rounded-lg ${className}`}>
            {children}
        </div>
    );
};

export const CardHeader = ({ className = '', children }) => (
    <div className={`px-6 py-4 border-b border-gray-100 flex items-center ${className}`}>
        {children}
    </div>
);

export const CardTitle = ({ className = '', children }) => (
    <h3 className={`font-bold text-lg text-neutral-900 ${className}`}>
        {children}
    </h3>
);

export const CardContent = ({ className = '', children }) => (
    <div className={`p-6 ${className}`}>
        {children}
    </div>
);

export default Card;
