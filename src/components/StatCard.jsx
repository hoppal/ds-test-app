import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import Card from './Card';

const StatCard = ({ title, value, trend, trendDirection, data }) => {
    const isUp = trendDirection === 'up';
    // Use success color for up if positive metric, error for down? 
    // Spec: Success: positive trends (up), Error: negative trends (down).
    const trendColor = isUp ? 'text-success' : 'text-error';
    const TrendIcon = isUp ? ArrowUpRight : ArrowDownRight;

    // Format data for Recharts
    const chartData = data ? data.map((val, i) => ({ value: val })) : [];

    return (
        <Card className="flex flex-col gap-1 overflow-hidden relative p-6">
            <h3 className="text-xs font-medium uppercase text-neutral-500 tracking-wider">
                {title}
            </h3>

            <div className="flex items-end justify-between mt-2">
                <div>
                    <span className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                        {value}
                    </span>
                    {(trend) && (
                        <div className={`flex items-center gap-1 mt-1 text-sm font-bold ${trendColor}`}>
                            <TrendIcon className="w-4 h-4" />
                            <span>{trend}</span>
                        </div>
                    )}
                </div>

                {/* Tiny Sparkline */}
                {data && data.length > 0 && (
                    <div className="w-24 h-12 -mb-2 -mr-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={isUp ? '#16a34a' : '#dc2626'} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={isUp ? '#16a34a' : '#dc2626'} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke={isUp ? '#16a34a' : '#dc2626'}
                                    fill={`url(#gradient-${title})`}
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </Card>
    );
};

export default StatCard;
