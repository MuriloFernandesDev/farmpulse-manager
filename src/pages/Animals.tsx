import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter } from "lucide-react";
import { AnimalDialog } from "@/components/AnimalDialog";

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

export default function Animals() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [animals, setAnimals] = useState<Animal[]>(mockAnimals);

  const handleAddAnimal = (data: any) => {
    const newAnimal: Animal = {
      id: String(animals.length + 1),
      ...data,
      status: "ativo" as const,
    };
    setAnimals([...animals, newAnimal]);
  };

  const filteredAnimals = animals.filter(
    (animal) =>
      animal.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.breed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Animal["status"]) => {
    switch (status) {
      case "ativo":
        return "bg-success text-success-foreground";
      case "vendido":
        return "bg-accent text-accent-foreground";
      case "morto":
        return "bg-destructive text-destructive-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Animais</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie o cadastro dos animais da fazenda
          </p>
        </div>
        <Button className="gap-2" onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Novo Animal
        </Button>
      </div>

      <AnimalDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleAddAnimal}
      />

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por brinco, nome ou raça..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredAnimals.map((animal) => (
              <div
                key={animal.id}
                className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                    {animal.tag.slice(-2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{animal.name}</p>
                      <Badge variant="outline" className="text-xs">
                        {animal.tag}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {animal.breed} • {animal.sex === "M" ? "Macho" : "Fêmea"} • {animal.weight}kg
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium">{animal.lot}</p>
                    <Badge className={getStatusColor(animal.status)} variant="secondary">
                      {animal.status}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    Ver detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total de Animais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{animals.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Peso Médio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {Math.round(animals.reduce((acc, a) => acc + a.weight, 0) / animals.length)}kg
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ativos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-success">
              {animals.filter((a) => a.status === "ativo").length}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
