import { format } from "date-fns";
import { 
  Tooltip, 
  XAxis, 
  YAxis,
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  CartesianGrid
} from "recharts";

import { CustomTooltip } from "@/components/custom-tooltip";

type Props = {
  data: {
    date: string;
    income: number;
    expenses: number;
  }[];
};

export const BarVariant = ({ data }: Props) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} maxBarSize={36} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis
          axisLine={false}
          tickLine={false}
          dataKey="date"
          tickFormatter={(value) => format(value, "dd MMM")}
          style={{ fontSize: "12px" }}
          tickMargin={16}
          minTickGap={12}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          width={64}
          style={{ fontSize: "12px" }}
          tickFormatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} className="drop-shadow-sm" />
        <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} className="drop-shadow-sm" />
      </BarChart>
    </ResponsiveContainer>
  );
};