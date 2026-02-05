import { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryTotal } from '@/types/finance';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

interface SpendingPieChartProps {
  categoryTotals: CategoryTotal[];
}

// Chart colors matching our design system
const CHART_COLORS = [
  'hsl(173, 58%, 39%)',  // Primary teal
  'hsl(38, 92%, 50%)',   // Orange
  'hsl(262, 83%, 58%)',  // Purple
  'hsl(199, 89%, 48%)',  // Blue
  'hsl(0, 72%, 51%)',    // Red
  'hsl(142, 71%, 45%)',  // Green
];

export const SpendingPieChart = ({ categoryTotals }: SpendingPieChartProps) => {
  const chartData = useMemo(() => ({
    labels: categoryTotals.map(c => c.category),
    datasets: [
      {
        data: categoryTotals.map(c => c.total),
        backgroundColor: CHART_COLORS.slice(0, categoryTotals.length),
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  }), [categoryTotals]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.raw;
            const percentage = categoryTotals[context.dataIndex]?.percentage.toFixed(1);
            return `$${value.toFixed(2)} (${percentage}%)`;
          },
        },
      },
    },
  };

  if (categoryTotals.length === 0) {
    return (
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg">Spending by Category</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">No expense data to display</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-card animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <Pie data={chartData} options={options} />
        </div>
      </CardContent>
    </Card>
  );
};