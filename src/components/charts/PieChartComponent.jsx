import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import CustomTooltip from './CustomTooltip';

const COLORS = ['#8b5cf6', '#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];

const PieChartComponent = ({ data }) => (
    <ResponsiveContainer width="100%" height="100%">
        <PieChart>
            <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={75}
                outerRadius={105}
                paddingAngle={3}
                dataKey="value"
                animationDuration={1500}
                animationEasing="ease-out"
                stroke="none"
            >
                {data.map((entry, index) => (
                    <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        style={{ filter: `drop-shadow(0px 4px 6px rgba(0,0,0,0.05))` }}
                    />
                ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
                verticalAlign="bottom"
                height={40}
                iconType="circle"
                iconSize={10}
                wrapperStyle={{ paddingTop: '20px' }}
                formatter={(value) => <span className="text-slate-600 font-medium text-sm ml-1">{value}</span>}
            />
        </PieChart>
    </ResponsiveContainer>
);

export default PieChartComponent;