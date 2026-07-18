import React from 'react';
import Card from './Card';
import { TrendingUp, InfoOutlined } from '@mui/icons-material';

const TrendingSection = () => {
  const trends = [
    { title: 'The Future of AI in Web Dev', readers: '12,453 readers' },
    { title: 'Remote Work: 2026 Trends', readers: '8,902 readers' },
    { title: 'Top 10 Tech Hubs in India', readers: '5,120 readers' },
    { title: 'MERN Stack vs Next.js in 2026', readers: '15,678 readers' },
    { title: 'Cloud Costs are Rising', readers: '3,456 readers' },
  ];

  return (
    <Card padding={3}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-gray-800 flex items-center gap-1.5 text-xs">
          Global Connect News
          <TrendingUp className="text-blue-600 !text-sm" />
        </h3>
      </div>

      <div className="space-y-2">
        {trends.map((trend, idx) => (
          <div key={idx} className="cursor-pointer group">
            <h4 className="text-[10px] font-bold text-gray-700 group-hover:text-blue-600 group-hover:underline transition-all truncate">
              • {trend.title}
            </h4>
            <p className="text-[9px] text-gray-400 ml-2">
              {trend.readers}
            </p>
          </div>
        ))}
      </div>

      <button className="mt-4 text-xs font-bold text-gray-500 hover:bg-gray-100 w-full py-1 rounded transition-all">
        Show more
      </button>
    </Card>
  );
};

export default TrendingSection;
