import { View, Text } from "react-native";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  icon?: React.ComponentType<{ size?: number; color?: string }>;
  trend?: { value: number; isPositive: boolean };
  className?: string;
}

export function MetricCard({ title, value, description, icon: Icon, trend, className }: MetricCardProps) {
  return (
    <View className={cn("rounded-2xl border border-slate-200 bg-white p-4 shadow-sm", className)}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-sm font-semibold text-slate-500">{title}</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{value}</Text>
        </View>
        {Icon ? (
          <View className="rounded-full bg-slate-100 p-3">
            <Icon size={20} color="#0f172a" />
          </View>
        ) : null}
      </View>
      <Text className="mt-2 text-xs text-slate-500">{description}</Text>
      {trend ? (
        <Text
          className={cn(
            "mt-3 text-xs font-semibold",
            trend.isPositive ? "text-emerald-600" : "text-rose-600"
          )}
        >
          {trend.isPositive ? "+" : "-"}
          {trend.value}% em relação ao mês anterior
        </Text>
      ) : null}
    </View>
  );
}
