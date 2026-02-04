import React from 'react';
import Card from './Card';

const DataTable = ({ title, columns, data, variant = 'card' }) => {
    const Wrapper = variant === 'plain' ? 'div' : Card;
    const wrapperClasses = variant === 'plain' ? 'overflow-hidden' : 'p-0 overflow-hidden';

    return (
        <Wrapper className={wrapperClasses}>
            {/* Header */}
            {title && (
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-bold text-lg text-neutral-900">{title}</h3>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className="px-6 py-3 font-medium tracking-wider">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.map((row, i) => (
                            <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                {columns.map((col) => {
                                    const isNumber = typeof row[col.key] === 'number';
                                    return (
                                        <td
                                            key={col.key}
                                            className={`px-6 py-4 font-medium text-neutral-900 ${isNumber ? 'text-right font-mono' : ''}`}
                                        >
                                            {row[col.key]}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Wrapper>
    );
};

export default DataTable;
