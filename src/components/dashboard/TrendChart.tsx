import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTrendData } from '../../hooks/useTrendData';

function formatDollar(value: number): string {
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
}

export function TrendChart() {
  const data = useTrendData();

  return (
    <div className="bg-[var(--color-bg-card)] rounded-xl p-4">
      <h3 className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide mb-4">
        6 Month Trend
      </h3>
      <div className="h-[200px] lg:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={2}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8888A0', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8888A0', fontSize: 12 }}
              tickFormatter={formatDollar}
              width={50}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E1E2E',
                border: '1px solid #2A2A3C',
                borderRadius: '8px',
                color: '#F0F0F5',
              }}
              formatter={(value: any, name: any) => [
                `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                name === 'income' ? 'Income' : 'Expenses',
              ]}
              labelStyle={{ color: '#8888A0' }}
            />
            <Bar dataKey="income" fill="#34D399" radius={[4, 4, 0, 0]} maxBarSize={32} />
            <Bar dataKey="expense" fill="#F87171" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
