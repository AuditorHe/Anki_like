import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Deck } from '../types';

interface StatsProps {
  decks: Deck[];
}

export const Stats: React.FC<StatsProps> = ({ decks }) => {
  
  const reviewData = [
    { name: 'Mon', reviews: 120 },
    { name: 'Tue', reviews: 145 },
    { name: 'Wed', reviews: 80 },
    { name: 'Thu', reviews: 210 },
    { name: 'Fri', reviews: 160 },
    { name: 'Sat', reviews: 90 },
    { name: 'Sun', reviews: 45 },
  ];

  const pieData = [
    { name: 'Mature', value: 400 },
    { name: 'Young', value: 300 },
    { name: 'Learning', value: 150 },
    { name: 'New', value: 200 },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 pb-12">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Statistics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart 1: Reviews */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium mb-4 text-gray-700">Reviews (Past 7 Days)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reviewData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                <Bar dataKey="reviews" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Card Breakdown */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium mb-4 text-gray-700">Card Types</h3>
           <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
             <h3 className="text-lg font-medium mb-4 text-gray-700">Overview</h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 uppercase font-semibold">Total Cards</div>
                    <div className="text-2xl font-bold text-slate-800 mt-1">1,050</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 uppercase font-semibold">Average Ease</div>
                    <div className="text-2xl font-bold text-slate-800 mt-1">250%</div>
                </div>
                 <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 uppercase font-semibold">Daily Average</div>
                    <div className="text-2xl font-bold text-slate-800 mt-1">124</div>
                </div>
                 <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-500 uppercase font-semibold">Days Studied</div>
                    <div className="text-2xl font-bold text-slate-800 mt-1">85%</div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};
