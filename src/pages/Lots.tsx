import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Users, TrendingUp } from "lucide-react";
import { LotDialog } from "@/components/LotDialog";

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

export default function Lots() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [lots, setLots] = useState<Lot[]>(mockLots);

  const handleAddLot = (data: any) => {
    const today = new Date();
    const startDate = new Date(data.startDate);
    const days = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

    const newLot: Lot = {
      id: String(lots.length + 1),
      ...data,
      days: days > 0 ? days : 0,
      status: "ativo" as const,
    };
    setLots([...lots, newLot]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lotes</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie os lotes de animais da fazenda
          </p>
        </div>
        <Button className="gap-2" onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Novo Lote
        </Button>
      </div>

      <LotDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleAddLot}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lots.map((lot) => (
          <Card key={lot.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{lot.name}</CardTitle>
                  <Badge variant="outline" className="mt-2">
                    {lot.type}
                  </Badge>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    lot.status === "ativo"
                      ? "bg-success/10 text-success"
                      : "bg-muted text-muted-foreground"
                  }
                >
                  {lot.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{lot.animals}</span>
                  <span className="text-muted-foreground">animais</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{lot.avgWeight}kg</span>
                  <span className="text-muted-foreground">peso médio</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{lot.days} dias</span>
                  <span className="text-muted-foreground">em engorda</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Início: {new Date(lot.startDate).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <Button variant="outline" className="w-full mt-2">
                  Ver detalhes
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumo Geral</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Lotes Ativos</p>
              <p className="text-2xl font-bold text-primary">
                {lots.filter((l) => l.status === "ativo").length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total de Animais</p>
              <p className="text-2xl font-bold">
                {lots.reduce((acc, l) => acc + l.animals, 0)}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Peso Médio Geral</p>
              <p className="text-2xl font-bold">
                {Math.round(
                  lots.reduce((acc, l) => acc + l.avgWeight, 0) / lots.length
                )}
                kg
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Tempo Médio</p>
              <p className="text-2xl font-bold text-accent">
                {Math.round(lots.reduce((acc, l) => acc + l.days, 0) / lots.length)}{" "}
                dias
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
