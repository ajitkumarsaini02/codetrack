import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useTheme } from "../../hooks/useTheme";
import { getActivityChartTheme, emptyWeekData } from "./chartTheme";

const ActivityChart = ({ data }) => {
  const { theme } = useTheme();
  const c = getActivityChartTheme(theme);
  const chartData = data && data.length > 0 ? data : emptyWeekData;

  return (
    <div className="panel activity-panel">
      <div className="panel-heading">
        <div>
          <h3>Activity Overview</h3>
          <p>Your coding practice this week</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 4 }}>
            <defs>
              <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c.accentColor} stopOpacity={c.isLight ? 0.22 : 0.3} />
                <stop offset="100%" stopColor={c.accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={c.gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" stroke={c.gridColor} tickLine={false} axisLine={false} tick={{ fill: c.textColor, fontSize: 11.5 }} />
            <YAxis allowDecimals={false} stroke={c.gridColor} tickLine={false} axisLine={false} tick={{ fill: c.textColor, fontSize: 11.5 }} />
            <Tooltip
              contentStyle={{
                background: c.cardBg,
                border: `1px solid ${c.borderColor}`,
                borderRadius: "8px",
                color: c.headingColor,
                boxShadow: c.isLight ? "0 4px 12px rgba(41, 40, 33, 0.08)" : "0 8px 24px rgba(0, 0, 0, 0.5)",
                padding: "8px 12px",
                fontSize: "12px",
              }}
              labelStyle={{ color: c.headingColor, fontWeight: 600, marginBottom: 2 }}
              itemStyle={{ color: c.accentColor, fontWeight: 600, padding: 0 }}
            />
            <Area
              type="monotone"
              dataKey="solved"
              name="Problems Solved"
              stroke={c.accentColor}
              strokeWidth={2.4}
              fill="url(#activityGradient)"
              dot={{ r: 3.5, fill: c.accentColor, stroke: c.cardBg, strokeWidth: 1.5 }}
              activeDot={{ r: 5.5, fill: c.terracottaColor, stroke: c.cardBg, strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActivityChart;
