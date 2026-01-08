import { ScrollView, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface Transaction {
  id: string;
  description: string;
  category: string;
  value: number;
  date: string;
  type: "receita" | "despesa";
  status: "pago" | "pendente" | "recebido";
}

const mockTransactions: Transaction[] = [
  { id: "1", description: "Venda Lote A", category: "Venda de animais", value: 125000, date: "2024-03-15", type: "receita", status: "recebido" },
  { id: "2", description: "Compra de ração", category: "Alimentação", value: 8500, date: "2024-03-10", type: "despesa", status: "pago" },
  { id: "3", description: "Veterinário", category: "Sanidade", value: 3200, date: "2024-03-12", type: "despesa", status: "pago" },
  { id: "4", description: "Manutenção cercas", category: "Infraestrutura", value: 5800, date: "2024-03-08", type: "despesa", status: "pendente" },
  { id: "5", description: "Combustível", category: "Operacional", value: 2100, date: "2024-03-14", type: "despesa", status: "pago" },
  { id: "6", description: "Venda Lote B", category: "Venda de animais", value: 98000, date: "2024-03-20", type: "receita", status: "pendente" },
];

const statusStyles: Record<Transaction["status"], string> = {
  pago: "bg-emerald-100 text-emerald-700",
  recebido: "bg-emerald-100 text-emerald-700",
  pendente: "bg-amber-100 text-amber-700",
};

export default function FinancialScreen() {
  const totalReceitas = mockTransactions
    .filter((t) => t.type === "receita" && t.status === "recebido")
    .reduce((acc, t) => acc + t.value, 0);
  const totalDespesas = mockTransactions
    .filter((t) => t.type === "despesa" && t.status === "pago")
    .reduce((acc, t) => acc + t.value, 0);
  const saldo = totalReceitas - totalDespesas;

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Financeiro</Text>
        <Text className="mt-2 text-sm text-slate-500">Controle de contas a pagar e receber</Text>
      </View>

      <Card className="mb-6">
        <Button title="Nova Transação" onPress={() => {}} />
      </Card>

      <View className="gap-4">
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Total Receitas</Text>
          <Text className="mt-2 text-2xl font-semibold text-emerald-600">
            R$ {totalReceitas.toLocaleString("pt-BR")}
          </Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Total Despesas</Text>
          <Text className="mt-2 text-2xl font-semibold text-rose-600">
            R$ {totalDespesas.toLocaleString("pt-BR")}
          </Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Saldo Atual</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">
            R$ {saldo.toLocaleString("pt-BR")}
          </Text>
        </Card>
      </View>

      <View className="mt-6 gap-4">
        {mockTransactions.map((transaction) => (
          <Card key={transaction.id}>
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-900">{transaction.description}</Text>
                <Text className="mt-1 text-xs text-slate-500">{transaction.category}</Text>
              </View>
              <Badge className={statusStyles[transaction.status]}>{transaction.status}</Badge>
            </View>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="text-sm text-slate-600">{transaction.date}</Text>
              <Text
                className={
                  transaction.type === "receita" ? "text-sm font-semibold text-emerald-600" : "text-sm font-semibold text-rose-600"
                }
              >
                {transaction.type === "receita" ? "+" : "-"} R$ {transaction.value.toLocaleString("pt-BR")}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}
