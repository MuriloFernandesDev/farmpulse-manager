import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, CheckCircle2, Clock, AlertCircle, Calendar } from "lucide-react";
import { toast } from "sonner";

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

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newTask: Task = {
      id: String(tasks.length + 1),
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      responsible: formData.get("responsible") as string,
      priority: formData.get("priority") as "baixa" | "média" | "alta",
      status: "pendente",
      dueDate: formData.get("dueDate") as string,
      lot: formData.get("lot") as string || undefined,
    };

    setTasks([...tasks, newTask]);
    setIsDialogOpen(false);
    toast.success("Tarefa cadastrada com sucesso!");
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "alta":
        return "bg-destructive/10 text-destructive";
      case "média":
        return "bg-warning/10 text-warning";
      case "baixa":
        return "bg-accent/10 text-accent";
    }
  };

  const getStatusIcon = (status: Task["status"]) => {
    switch (status) {
      case "concluido":
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case "em_andamento":
        return <Clock className="h-5 w-5 text-warning" />;
      case "pendente":
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusLabel = (status: Task["status"]) => {
    switch (status) {
      case "concluido":
        return "Concluído";
      case "em_andamento":
        return "Em andamento";
      case "pendente":
        return "Pendente";
    }
  };

  const pendingTasks = tasks.filter((t) => t.status === "pendente").length;
  const inProgressTasks = tasks.filter((t) => t.status === "em_andamento").length;
  const completedTasks = tasks.filter((t) => t.status === "concluido").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tarefas</h1>
          <p className="text-muted-foreground mt-1">
            Planejamento e acompanhamento de atividades
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nova Tarefa
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Cadastrar Nova Tarefa</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" name="title" placeholder="Ex: Vacinação Lote A" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" name="description" placeholder="Descreva a tarefa..." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsible">Responsável</Label>
                <Input id="responsible" name="responsible" placeholder="Nome do responsável" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Prioridade</Label>
                  <Select name="priority" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="baixa">Baixa</SelectItem>
                      <SelectItem value="média">Média</SelectItem>
                      <SelectItem value="alta">Alta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Data prevista</Label>
                  <Input id="dueDate" name="dueDate" type="date" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lot">Lote (opcional)</Label>
                <Input id="lot" name="lot" placeholder="Ex: Lote A" />
              </div>
              <Button type="submit" className="w-full">Cadastrar Tarefa</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-l-4 border-l-muted">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pendentes
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingTasks}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Em Andamento
            </CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{inProgressTasks}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-success">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Concluídas
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{completedTasks}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Todas</TabsTrigger>
          <TabsTrigger value="pendente">Pendentes</TabsTrigger>
          <TabsTrigger value="em_andamento">Em Andamento</TabsTrigger>
          <TabsTrigger value="concluido">Concluídas</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-2">
          {tasks.map((task) => (
            <Card key={task.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(task.status)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{task.title}</h3>
                        <Badge className={getPriorityColor(task.priority)} variant="secondary">
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>👤 {task.responsible}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(task.dueDate).toLocaleDateString("pt-BR")}
                        </span>
                        {task.lot && <Badge variant="outline">{task.lot}</Badge>}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="ml-2">
                    {getStatusLabel(task.status)}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {["pendente", "em_andamento", "concluido"].map((status) => (
          <TabsContent key={status} value={status} className="space-y-2">
            {tasks.filter((t) => t.status === status).map((task) => (
              <Card key={task.id} className="transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {getStatusIcon(task.status)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{task.title}</h3>
                          <Badge className={getPriorityColor(task.priority)} variant="secondary">
                            {task.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>👤 {task.responsible}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(task.dueDate).toLocaleDateString("pt-BR")}
                          </span>
                          {task.lot && <Badge variant="outline">{task.lot}</Badge>}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
