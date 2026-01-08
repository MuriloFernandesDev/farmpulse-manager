import { useMemo, useState } from "react";
import { FlatList, ScrollView, Text, TextInput, View } from "react-native";
import { Search } from "lucide-react-native";

import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface Animal {
  id: string;
  tag: string;
  name: string;
  breed: string;
  sex: "M" | "F";
  weight: number;
  lot: string;
  status: "ativo" | "vendido" | "morto";
}

const mockAnimals: Animal[] = [
  { id: "1", tag: "BR-001", name: "Boi Alpha", breed: "Nelore", sex: "M", weight: 485, lot: "Lote A", status: "ativo" },
  { id: "2", tag: "BR-002", name: "Vaca Beta", breed: "Angus", sex: "F", weight: 420, lot: "Lote B", status: "ativo" },
  { id: "3", tag: "BR-003", name: "Boi Gamma", breed: "Nelore", sex: "M", weight: 512, lot: "Lote A", status: "ativo" },
  { id: "4", tag: "BR-004", name: "Vaca Delta", breed: "Brahman", sex: "F", weight: 395, lot: "Lote C", status: "ativo" },
  { id: "5", tag: "BR-005", name: "Boi Epsilon", breed: "Angus", sex: "M", weight: 498, lot: "Lote D", status: "ativo" },
];

const statusStyles: Record<Animal["status"], string> = {
  ativo: "bg-emerald-100 text-emerald-700",
  vendido: "bg-blue-100 text-blue-700",
  morto: "bg-rose-100 text-rose-700",
};

export default function AnimalsScreen() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAnimals = useMemo(() => {
    if (!searchTerm) return mockAnimals;
    return mockAnimals.filter((animal) =>
      `${animal.tag} ${animal.name} ${animal.breed}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const averageWeight = Math.round(
    mockAnimals.reduce((total, animal) => total + animal.weight, 0) / mockAnimals.length
  );

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Animais</Text>
        <Text className="mt-2 text-sm text-slate-500">Gerencie o cadastro dos animais da fazenda</Text>
      </View>

      <Card className="mb-6">
        <View className="flex-row items-center rounded-full border border-slate-200 bg-white px-4 py-2">
          <Search size={18} color="#64748b" />
          <TextInput
            className="ml-3 flex-1 text-sm text-slate-900"
            placeholder="Buscar por brinco, nome ou raça..."
            placeholderTextColor="#94a3b8"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>
        <View className="mt-4">
          <Button title="Novo Animal" onPress={() => {}} />
        </View>
      </Card>

      <Card>
        <Text className="text-base font-semibold text-slate-900">Animais cadastrados</Text>
        <FlatList
          data={filteredAnimals}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerClassName="mt-4 gap-3"
          renderItem={({ item }) => (
            <View className="rounded-2xl border border-slate-200 bg-white p-4">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-sm font-semibold text-slate-900">{item.name}</Text>
                  <Text className="mt-1 text-xs text-slate-500">
                    {item.breed} • {item.sex === "M" ? "Macho" : "Fêmea"} • {item.weight}kg
                  </Text>
                </View>
                <Badge className={statusStyles[item.status]}>{item.status}</Badge>
              </View>
              <View className="mt-3 flex-row items-center justify-between">
                <Badge className="bg-slate-100 text-slate-600">{item.tag}</Badge>
                <Text className="text-xs font-semibold text-slate-500">{item.lot}</Text>
              </View>
            </View>
          )}
        />
      </Card>

      <View className="mt-6 gap-4">
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Total de Animais</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{mockAnimals.length}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Peso Médio</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{averageWeight}kg</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Ativos</Text>
          <Text className="mt-2 text-2xl font-semibold text-emerald-600">
            {mockAnimals.filter((animal) => animal.status === "ativo").length}
          </Text>
        </Card>
      </View>
    </ScrollView>
  );
}
