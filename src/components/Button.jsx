import React from 'react';

const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
    const baseStyles = "font-medium transition-colors duration-200 rounded-lg";

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-lg"
    };

    const variants = {
        primary: "bg-teal text-white hover:bg-teal/90",
        secondary: "bg-neutral-50 text-neutral-900 border border-neutral-200 hover:bg-neutral-100",
        outline: "border-2 border-teal text-teal hover:bg-teal/10",
        ghost: "text-teal hover:bg-teal/10",
        danger: "bg-error text-white hover:bg-error/90",
    };

    return (
        <button
            className={`${baseStyles} ${sizes[size]} ${variants[variant] || variants.primary}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
