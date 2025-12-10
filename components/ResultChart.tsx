import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ConstitutionResult, Language } from '../types';
import { CONSTITUTION_NAMES } from '../constants';

interface ResultChartProps {
  results: ConstitutionResult[];
  lang: Language;
}

const ResultChart: React.FC<ResultChartProps> = ({ results, lang }) => {
  // Transform data for Recharts
  const data = results.map(r => ({
    // Use the translated name
    subject: CONSTITUTION_NAMES[r.type][lang],
    originalType: r.type,
    A: r.score,
    fullMark: 100,
  }));

  return (
    <div className="w-full h-[300px] sm:h-[400px] bg-white rounded-2xl shadow-sm border border-tcm-200 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#dcdccf" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#5e5e50', fontSize: lang === 'zh' ? 12 : 10 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#78866b"
            strokeWidth={3}
            fill="#78866b"
            fillOpacity={0.4}
          />
          <Tooltip 
            formatter={(value: number) => [value.toFixed(1), lang === 'zh' ? "得分" : "Score"]}
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e5e5' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultChart;
