import React from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
};

const styles = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    error: 'bg-red-50 text-red-800 border-red-200',
};

const Alert = ({ variant = 'info', title, children, className = '' }) => {
    const Icon = icons[variant] || Info;
    const variantStyles = styles[variant] || styles.info;

    return (
        <div className={`flex items-start gap-3 p-4 rounded-lg border ${variantStyles} ${className}`}>
            <Icon className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
                {title && <h5 className="font-bold mb-1">{title}</h5>}
                <div className="text-sm">{children}</div>
            </div>
        </div>
    );
};

export default Alert;
