import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const ChartComponent = ({
  id,
  type,
  labels,
  data,
  label,
  backgroundColors,
  borderColor,
  fill
}) => {
  const chartRef = useRef(null);

  // Helper: Check if data is valid (not empty and not all 0)
  const hasValidData = Array.isArray(data) && data.some((val) => val > 0);

  useEffect(() => {
    if (chartRef.current) {
      const existingChart = Chart.getChart(chartRef.current);
      if (existingChart) existingChart.destroy();
    }

    const ctx = chartRef.current.getContext('2d');

    const chart = new Chart(ctx, {
      type,
      data: {
        labels: hasValidData ? labels : ['No Data'],
        datasets: [
          {
            label: hasValidData ? label : '',
            data: hasValidData ? data : [1], // dummy value to show chart
            backgroundColor: hasValidData ? backgroundColors : ['#e5e7eb'], // gray for placeholder
            borderColor: borderColor || '#3b82f6',
            fill: fill || false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: hasValidData,
          },
          tooltip: {
            enabled: hasValidData,
          },
        },
      },
    });

    return () => {
      chart.destroy();
    };
  }, [id, type, labels, data, label, backgroundColors, borderColor, fill, hasValidData]);

  return (
    <canvas
      id={id}
      ref={chartRef}
      style={{ width: '100%', height: '100%', padding: '20px' }}
    ></canvas>
  );
};

export default ChartComponent;
