import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const ChartComponent = ({ id, type, labels, data, label, backgroundColors, borderColor, fill }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const existingChart = Chart.getChart(chartRef.current);
      if (existingChart) existingChart.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    new Chart(ctx, {
      type,
      data: {
        labels,
        datasets: [
          {
            label,
            data,
            backgroundColor: backgroundColors,
            borderColor: borderColor || '#3b82f6',
            fill: fill || false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }, [id, type, labels, data, label, backgroundColors, borderColor, fill]);

  return <canvas id={id} ref={chartRef} style={{ width: '100%', height: '100%',padding:"20px" }}></canvas>;
};

export default ChartComponent;
