import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Users, AlertCircle, Package, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const weightGainData = [
  { month: "Jan", gain: 0.85 },
  { month: "Fev", gain: 0.92 },
  { month: "Mar", gain: 0.88 },
  { month: "Abr", gain: 0.95 },
  { month: "Mai", gain: 0.91 },
  { month: "Jun", gain: 0.97 },
];

const profitabilityData = [
  { lote: "Lote A", profit: 12500 },
  { lote: "Lote B", profit: 15200 },
  { lote: "Lote C", profit: 9800 },
  { lote: "Lote D", profit: 18300 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral da sua propriedade rural
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="GMD Médio"
          value="0.95 kg"
          description="Ganho médio diário"
          icon={TrendingUp}
          trend={{ value: 5.2, isPositive: true }}
          variant="success"
        />
        <MetricCard
          title="Custo por @"
          value="R$ 185,00"
          description="Arroba produzida"
          icon={DollarSign}
          trend={{ value: 2.1, isPositive: false }}
          variant="warning"
        />
        <MetricCard
          title="Total de Animais"
          value="1.247"
          description="Ativos na fazenda"
          icon={Users}
          variant="default"
        />
        <MetricCard
          title="Taxa de Mortalidade"
          value="0.8%"
          description="Últimos 6 meses"
          icon={AlertCircle}
          trend={{ value: 0.3, isPositive: false }}
          variant="success"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Evolução do GMD
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weightGainData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="gain"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-accent" />
              Rentabilidade por Lote
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={profitabilityData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="lote" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Bar dataKey="profit" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumo de Lotes Ativos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "Lote A - Confinamento", animals: 320, avgWeight: 485, days: 45 },
              { name: "Lote B - Terminação", animals: 280, avgWeight: 512, days: 60 },
              { name: "Lote C - Recria", animals: 450, avgWeight: 312, days: 30 },
              { name: "Lote D - Confinamento", animals: 197, avgWeight: 498, days: 52 },
            ].map((lot) => (
              <div
                key={lot.name}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="space-y-1">
                  <p className="font-medium">{lot.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {lot.animals} animais • Peso médio: {lot.avgWeight}kg • {lot.days} dias
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">Em progresso</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
