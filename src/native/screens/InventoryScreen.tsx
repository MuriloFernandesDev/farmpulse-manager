import { ScrollView, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  minStock: number;
  costPerUnit: number;
}

const mockInventory: InventoryItem[] = [
  { id: "1", name: "Milho moído", category: "Ração", quantity: 5000, unit: "kg", minStock: 1000, costPerUnit: 1.2 },
  { id: "2", name: "Farelo de soja", category: "Ração", quantity: 800, unit: "kg", minStock: 500, costPerUnit: 2.5 },
  { id: "3", name: "Silagem de milho", category: "Volumoso", quantity: 15000, unit: "kg", minStock: 3000, costPerUnit: 0.4 },
  { id: "4", name: "Sal mineral", category: "Suplemento", quantity: 450, unit: "kg", minStock: 200, costPerUnit: 3.8 },
  { id: "5", name: "Ivermectina", category: "Medicamento", quantity: 25, unit: "un", minStock: 10, costPerUnit: 45.0 },
  { id: "6", name: "Vacina aftosa", category: "Medicamento", quantity: 8, unit: "un", minStock: 15, costPerUnit: 85.0 },
  { id: "7", name: "Ração concentrada", category: "Ração", quantity: 3200, unit: "kg", minStock: 800, costPerUnit: 1.8 },
];

export default function InventoryScreen() {
  const lowStockItems = mockInventory.filter((item) => item.quantity <= item.minStock);
  const totalValue = mockInventory.reduce((acc, item) => acc + item.quantity * item.costPerUnit, 0);

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Estoque</Text>
        <Text className="mt-2 text-sm text-slate-500">Controle de insumos e produtos</Text>
      </View>

      <Card className="mb-6">
        <Button title="Novo Item" onPress={() => {}} />
      </Card>

      <View className="gap-4">
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Total de Itens</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{mockInventory.length}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Estoque Baixo</Text>
          <Text className="mt-2 text-2xl font-semibold text-rose-600">{lowStockItems.length}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Valor Total em Estoque</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">
            R$ {totalValue.toLocaleString("pt-BR")}
          </Text>
        </Card>
      </View>

      <View className="mt-6 gap-4">
        {mockInventory.map((item) => (
          <Card key={item.id}>
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-900">{item.name}</Text>
                <Text className="mt-1 text-xs text-slate-500">{item.category}</Text>
              </View>
              <Badge className={item.quantity <= item.minStock ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}>
                {item.quantity <= item.minStock ? "baixo" : "normal"}
              </Badge>
            </View>
            <View className="mt-3">
              <Text className="text-sm text-slate-600">
                {item.quantity} {item.unit} • mínimo {item.minStock} {item.unit}
              </Text>
              <Text className="mt-1 text-xs text-slate-500">Custo unitário: R$ {item.costPerUnit.toFixed(2)}</Text>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}
