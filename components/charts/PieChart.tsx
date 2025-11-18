import React from 'react';

interface PieChartProps {
  data: { name:string; value: number }[];
}

const PieChart: React.FC<PieChartProps> = ({ data }) => {
  const colors = ['#00A79D', '#00857B', '#F0F7F7', '#34D399', '#A7F3D0'];
  const total = data.reduce((sum, item) => sum + item.value, 0);

  let cumulativePercent = 0;

  if (total === 0) {
      return <div className="flex items-center justify-center h-full text-gray-500">No data to display</div>;
  }
  
  return (
    <div className="flex items-center justify-center">
      <svg width="200" height="200" viewBox="0 0 100 100">
        {data.map((item, index) => {
          const percent = (item.value / total) * 100;
          const angle = (percent / 100) * 360;
          const startAngle = (cumulativePercent / 100) * 360;
          cumulativePercent += percent;

          const x1 = 50 + 40 * Math.cos(startAngle * Math.PI / 180);
          const y1 = 50 + 40 * Math.sin(startAngle * Math.PI / 180);
          const x2 = 50 + 40 * Math.cos((startAngle + angle) * Math.PI / 180);
          const y2 = 50 + 40 * Math.sin((startAngle + angle) * Math.PI / 180);
          const largeArcFlag = angle > 180 ? 1 : 0;

          return (
            <path
              key={index}
              d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
              fill={colors[index % colors.length]}
            />
          );
        })}
        <circle cx="50" cy="50" r="25" fill="white" />
      </svg>
      <div className="ml-6">
        <ul>
          {data.map((item, index) => (
            <li key={index} className="flex items-center text-sm mb-1">
              <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: colors[index % colors.length] }}></span>
              {item.name}: {item.value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PieChart;
