import React from 'react';

const Input = React.forwardRef(({ className = '', label, ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal transition-all duration-200 placeholder:text-gray-400 text-neutral-900 ${className}`}
                {...props}
            />
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
