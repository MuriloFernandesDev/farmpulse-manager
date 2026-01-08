import { ScrollView, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface Lot {
  id: string;
  name: string;
  type: string;
  animals: number;
  avgWeight: number;
  startDate: string;
  days: number;
  status: "ativo" | "encerrado";
}

const mockLots: Lot[] = [
  {
    id: "1",
    name: "Lote A - Confinamento",
    type: "Confinamento",
    animals: 320,
    avgWeight: 485,
    startDate: "2024-01-15",
    days: 45,
    status: "ativo",
  },
  {
    id: "2",
    name: "Lote B - Terminação",
    type: "Terminação",
    animals: 280,
    avgWeight: 512,
    startDate: "2024-02-01",
    days: 60,
    status: "ativo",
  },
  {
    id: "3",
    name: "Lote C - Recria",
    type: "Recria",
    animals: 450,
    avgWeight: 312,
    startDate: "2024-03-10",
    days: 30,
    status: "ativo",
  },
  {
    id: "4",
    name: "Lote D - Confinamento",
    type: "Confinamento",
    animals: 197,
    avgWeight: 498,
    startDate: "2024-02-20",
    days: 52,
    status: "ativo",
  },
];

const statusStyles: Record<Lot["status"], string> = {
  ativo: "bg-emerald-100 text-emerald-700",
  encerrado: "bg-slate-200 text-slate-600",
};

export default function LotsScreen() {
  const activeLots = mockLots.filter((lot) => lot.status === "ativo");
  const totalAnimals = mockLots.reduce((total, lot) => total + lot.animals, 0);
  const avgWeight = Math.round(mockLots.reduce((total, lot) => total + lot.avgWeight, 0) / mockLots.length);

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Lotes</Text>
        <Text className="mt-2 text-sm text-slate-500">Gerencie os lotes de animais da fazenda</Text>
      </View>

      <Card className="mb-6">
        <Button title="Novo Lote" onPress={() => {}} />
      </Card>

      <View className="gap-4">
        {mockLots.map((lot) => (
          <Card key={lot.id}>
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-base font-semibold text-slate-900">{lot.name}</Text>
                <Badge className="mt-2 bg-slate-100 text-slate-600">{lot.type}</Badge>
              </View>
              <Badge className={statusStyles[lot.status]}>{lot.status}</Badge>
            </View>
            <View className="mt-4 gap-2">
              <Text className="text-sm text-slate-600">Animais: {lot.animals}</Text>
              <Text className="text-sm text-slate-600">Peso médio: {lot.avgWeight}kg</Text>
              <Text className="text-sm text-slate-600">Dias em engorda: {lot.days}</Text>
              <Text className="text-xs text-slate-400">
                Início: {new Date(lot.startDate).toLocaleDateString("pt-BR")}
              </Text>
            </View>
          </Card>
        ))}
      </View>

      <View className="mt-6 gap-4">
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Lotes Ativos</Text>
          <Text className="mt-2 text-2xl font-semibold text-emerald-600">{activeLots.length}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Total de Animais</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{totalAnimals}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Peso Médio Geral</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{avgWeight}kg</Text>
        </Card>
      </View>
    </ScrollView>
  );
}
