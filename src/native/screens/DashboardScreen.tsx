import { ScrollView, Text, View } from "react-native";
import { TrendingUp, DollarSign, Users, AlertCircle } from "lucide-react-native";

import { MetricCard } from "../components/MetricCard";
import { Card } from "../components/Card";

const summaryItems = [
  { label: "GMD Médio", value: "0.95 kg", description: "Ganho médio diário", icon: TrendingUp, trend: { value: 5.2, isPositive: true } },
  { label: "Custo por @", value: "R$ 185,00", description: "Arroba produzida", icon: DollarSign, trend: { value: 2.1, isPositive: false } },
  { label: "Total de Animais", value: "1.247", description: "Ativos na fazenda", icon: Users },
  { label: "Taxa de Mortalidade", value: "0.8%", description: "Últimos 6 meses", icon: AlertCircle, trend: { value: 0.3, isPositive: false } },
];

export default function DashboardScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-10 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Dashboard</Text>
        <Text className="mt-2 text-sm text-slate-500">Visão geral da sua propriedade rural</Text>
      </View>

      <View className="gap-4">
        {summaryItems.map((item) => (
          <MetricCard
            key={item.label}
            title={item.label}
            value={item.value}
            description={item.description}
            icon={item.icon}
            trend={item.trend}
          />
        ))}
      </View>

      <View className="mt-6 gap-4">
        <Card>
          <Text className="text-base font-semibold text-slate-900">Evolução do GMD</Text>
          <Text className="mt-2 text-sm text-slate-500">
            Os gráficos detalhados estão disponíveis na versão web. No mobile, acompanhe os indicadores resumidos.
          </Text>
        </Card>
        <Card>
          <Text className="text-base font-semibold text-slate-900">Rentabilidade por Lote</Text>
          <Text className="mt-2 text-sm text-slate-500">
            Veja rapidamente a performance geral dos lotes e acompanhe o histórico completo na web.
          </Text>
        </Card>
      </View>
    </ScrollView>
  );
}
