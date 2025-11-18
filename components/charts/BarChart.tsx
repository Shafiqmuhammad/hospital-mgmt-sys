import React from 'react';

interface BarChartProps {
  data: { name: string; value: number }[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const chartHeight = 200;

  return (
    <div className="flex justify-around items-end h-full w-full pt-4" style={{ height: `${chartHeight}px` }}>
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center w-full">
          <div
            className="w-3/4 bg-primary rounded-t-md"
            style={{
              height: `${maxValue > 0 ? (item.value / maxValue) * chartHeight : 0}px`,
              transition: 'height 0.5s ease-in-out',
            }}
          ></div>
          <div className="text-xs text-center text-gray-500 mt-2 truncate">{item.name}</div>
        </div>
      ))}
    </div>
  );
};

export default BarChart;
