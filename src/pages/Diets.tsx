import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Utensils, Leaf, DollarSign } from "lucide-react";
import { toast } from "sonner";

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

export default function Diets() {
  const [diets, setDiets] = useState<Diet[]>(mockDiets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newDiet: Diet = {
      id: String(diets.length + 1),
      name: formData.get("name") as string,
      species: formData.get("species") as string,
      costPerDay: parseFloat(formData.get("cost") as string),
      ingredients: [],
      status: "ativo",
    };

    setDiets([...diets, newDiet]);
    setIsDialogOpen(false);
    toast.success("Dieta cadastrada com sucesso!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dietas</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie as dietas e ingredientes utilizados
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Nova Dieta
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Cadastrar Nova Dieta</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome da Dieta</Label>
                <Input id="name" name="name" placeholder="Ex: Confinamento Alta Performance" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="species">Espécie</Label>
                <Select name="species" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a espécie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bovinos">Bovinos</SelectItem>
                    <SelectItem value="Ovinos">Ovinos</SelectItem>
                    <SelectItem value="Caprinos">Caprinos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cost">Custo por dia (R$)</Label>
                <Input id="cost" name="cost" type="number" step="0.01" placeholder="12.50" required />
              </div>
              <Button type="submit" className="w-full">Cadastrar Dieta</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {diets.map((diet) => (
          <Card key={diet.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-primary" />
                  <div>
                    <CardTitle className="text-lg">{diet.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{diet.species}</p>
                  </div>
                </div>
                <Badge className="bg-success/10 text-success">
                  {diet.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold text-primary">R$ {diet.costPerDay.toFixed(2)}</span>
                  <span className="text-muted-foreground">/ dia</span>
                </div>
                
                <div className="border-t border-border pt-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Ingredientes:</span>
                  </div>
                  <div className="space-y-1">
                    {diet.ingredients.map((ingredient, idx) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{ingredient.name}</span>
                        <span className="font-medium">{ingredient.percentage}%</span>
                      </div>
                    ))}
                  </div>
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
              <p className="text-sm text-muted-foreground">Total de Dietas</p>
              <p className="text-2xl font-bold">{diets.length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Dietas Ativas</p>
              <p className="text-2xl font-bold text-success">
                {diets.filter((d) => d.status === "ativo").length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Custo Médio/Dia</p>
              <p className="text-2xl font-bold text-primary">
                R$ {(diets.reduce((acc, d) => acc + d.costPerDay, 0) / diets.length).toFixed(2)}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Custo Mais Baixo</p>
              <p className="text-2xl font-bold text-accent">
                R$ {Math.min(...diets.map((d) => d.costPerDay)).toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
