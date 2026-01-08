import { ScrollView, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface Diet {
  id: string;
  name: string;
  species: string;
  costPerDay: number;
  ingredients: Array<{ name: string; percentage: number }>;
  status: "ativo" | "inativo";
}

const mockDiets: Diet[] = [
  {
    id: "1",
    name: "Confinamento Alta Performance",
    species: "Bovinos",
    costPerDay: 12.5,
    ingredients: [
      { name: "Milho moído", percentage: 45 },
      { name: "Farelo de soja", percentage: 20 },
      { name: "Silagem de milho", percentage: 25 },
      { name: "Suplemento mineral", percentage: 10 },
    ],
    status: "ativo",
  },
  {
    id: "2",
    name: "Terminação Pasto",
    species: "Bovinos",
    costPerDay: 8.3,
    ingredients: [
      { name: "Pasto", percentage: 70 },
      { name: "Ração concentrada", percentage: 20 },
      { name: "Sal mineral", percentage: 10 },
    ],
    status: "ativo",
  },
  {
    id: "3",
    name: "Recria Econômica",
    species: "Bovinos",
    costPerDay: 5.8,
    ingredients: [
      { name: "Silagem de milho", percentage: 50 },
      { name: "Feno", percentage: 30 },
      { name: "Concentrado proteico", percentage: 15 },
      { name: "Mineral", percentage: 5 },
    ],
    status: "ativo",
  },
];

export default function DietsScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Dietas</Text>
        <Text className="mt-2 text-sm text-slate-500">Gerencie as dietas e ingredientes utilizados</Text>
      </View>

      <Card className="mb-6">
        <Button title="Nova Dieta" onPress={() => {}} />
      </Card>

      <View className="gap-4">
        {mockDiets.map((diet) => (
          <Card key={diet.id}>
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-900">{diet.name}</Text>
                <Text className="mt-1 text-xs text-slate-500">{diet.species}</Text>
              </View>
              <Badge className="bg-emerald-100 text-emerald-700">{diet.status}</Badge>
            </View>
            <Text className="mt-3 text-sm text-slate-600">Custo diário: R$ {diet.costPerDay.toFixed(2)}</Text>
            <View className="mt-3">
              <Text className="text-xs font-semibold text-slate-500">Ingredientes</Text>
              <View className="mt-2 gap-1">
                {diet.ingredients.map((ingredient) => (
                  <Text key={ingredient.name} className="text-xs text-slate-500">
                    {ingredient.name} • {ingredient.percentage}%
                  </Text>
                ))}
              </View>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}
