import { ScrollView, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";

interface Task {
  id: string;
  title: string;
  description: string;
  responsible: string;
  priority: "baixa" | "média" | "alta";
  status: "pendente" | "em_andamento" | "concluido";
  dueDate: string;
  lot?: string;
}

const mockTasks: Task[] = [
  { id: "1", title: "Vacinação Lote A", description: "Aplicar vacina contra aftosa", responsible: "João Silva", priority: "alta", status: "pendente", dueDate: "2024-03-25", lot: "Lote A" },
  { id: "2", title: "Pesagem mensal", description: "Realizar pesagem de todos os animais do confinamento", responsible: "Maria Santos", priority: "média", status: "em_andamento", dueDate: "2024-03-20", lot: "Lote A" },
  { id: "3", title: "Manutenção de cercas", description: "Reparar cercas do pasto sul", responsible: "Pedro Costa", priority: "média", status: "pendente", dueDate: "2024-03-22" },
  { id: "4", title: "Limpeza de bebedouros", description: "Limpeza e sanitização de todos os bebedouros", responsible: "Ana Lima", priority: "baixa", status: "concluido", dueDate: "2024-03-15", lot: "Lote B" },
  { id: "5", title: "Aplicar vermífugo", description: "Vermifugação do Lote C", responsible: "João Silva", priority: "alta", status: "pendente", dueDate: "2024-03-18", lot: "Lote C" },
];

const priorityStyles: Record<Task["priority"], string> = {
  alta: "bg-rose-100 text-rose-700",
  média: "bg-amber-100 text-amber-700",
  baixa: "bg-emerald-100 text-emerald-700",
};

const statusStyles: Record<Task["status"], string> = {
  pendente: "bg-slate-100 text-slate-600",
  em_andamento: "bg-blue-100 text-blue-700",
  concluido: "bg-emerald-100 text-emerald-700",
};

export default function TasksScreen() {
  const pendingTasks = mockTasks.filter((task) => task.status === "pendente").length;
  const inProgressTasks = mockTasks.filter((task) => task.status === "em_andamento").length;
  const completedTasks = mockTasks.filter((task) => task.status === "concluido").length;

  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerClassName="px-5 pb-12 pt-6">
      <View className="mb-6">
        <Text className="text-3xl font-semibold text-slate-900">Tarefas</Text>
        <Text className="mt-2 text-sm text-slate-500">Planejamento e acompanhamento de atividades</Text>
      </View>

      <Card className="mb-6">
        <Button title="Nova Tarefa" onPress={() => {}} />
      </Card>

      <View className="gap-4">
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Pendentes</Text>
          <Text className="mt-2 text-2xl font-semibold text-slate-900">{pendingTasks}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Em andamento</Text>
          <Text className="mt-2 text-2xl font-semibold text-blue-600">{inProgressTasks}</Text>
        </Card>
        <Card>
          <Text className="text-xs font-semibold text-slate-500">Concluídas</Text>
          <Text className="mt-2 text-2xl font-semibold text-emerald-600">{completedTasks}</Text>
        </Card>
      </View>

      <View className="mt-6 gap-4">
        {mockTasks.map((task) => (
          <Card key={task.id}>
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-slate-900">{task.title}</Text>
                <Text className="mt-1 text-xs text-slate-500">{task.description}</Text>
              </View>
              <Badge className={statusStyles[task.status]}>{task.status.replace("_", " ")}</Badge>
            </View>
            <View className="mt-3 flex-row flex-wrap items-center gap-2">
              <Badge className={priorityStyles[task.priority]}>{task.priority}</Badge>
              <Badge className="bg-slate-100 text-slate-600">{task.dueDate}</Badge>
              {task.lot ? <Badge className="bg-slate-100 text-slate-600">{task.lot}</Badge> : null}
            </View>
            <Text className="mt-2 text-xs text-slate-500">Responsável: {task.responsible}</Text>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}
