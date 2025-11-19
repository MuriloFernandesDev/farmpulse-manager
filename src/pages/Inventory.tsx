import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Package, AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";
import { toast } from "sonner";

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

export default function Inventory() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const lowStockItems = inventory.filter((item) => item.quantity <= item.minStock);
  const totalValue = inventory.reduce((acc, item) => acc + item.quantity * item.costPerUnit, 0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newItem: InventoryItem = {
      id: String(inventory.length + 1),
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      quantity: parseFloat(formData.get("quantity") as string),
      unit: formData.get("unit") as string,
      minStock: parseFloat(formData.get("minStock") as string),
      costPerUnit: parseFloat(formData.get("cost") as string),
    };

    setInventory([...inventory, newItem]);
    setIsDialogOpen(false);
    toast.success("Item cadastrado no estoque!");
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity <= item.minStock) {
      return { label: "Baixo", color: "bg-destructive/10 text-destructive", icon: AlertTriangle };
    }
    return { label: "Normal", color: "bg-success/10 text-success", icon: Package };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Estoque</h1>
          <p className="text-muted-foreground mt-1">
            Controle de insumos e produtos
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Novo Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Cadastrar Item no Estoque</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Item</Label>
                <Input id="name" name="name" placeholder="Ex: Milho moído" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Select name="category" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ração">Ração</SelectItem>
                    <SelectItem value="Volumoso">Volumoso</SelectItem>
                    <SelectItem value="Suplemento">Suplemento</SelectItem>
                    <SelectItem value="Medicamento">Medicamento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantidade</Label>
                  <Input id="quantity" name="quantity" type="number" step="0.01" placeholder="1000" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unidade</Label>
                  <Select name="unit" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Un" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="un">un</SelectItem>
                      <SelectItem value="L">L</SelectItem>
                      <SelectItem value="sc">sc</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="minStock">Estoque Mínimo</Label>
                <Input id="minStock" name="minStock" type="number" step="0.01" placeholder="500" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cost">Custo por Unidade (R$)</Label>
                <Input id="cost" name="cost" type="number" step="0.01" placeholder="1.20" required />
              </div>
              <Button type="submit" className="w-full">Cadastrar Item</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total de Itens
            </CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Estoque Baixo
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{lowStockItems.length}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-success">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valor Total
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              R$ {totalValue.toLocaleString("pt-BR")}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Categorias
            </CardTitle>
            <Package className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(inventory.map((i) => i.category)).size}
            </div>
          </CardContent>
        </Card>
      </div>

      {lowStockItems.length > 0 && (
        <Card className="border-l-4 border-l-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Itens com Estoque Baixo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-destructive/20 bg-destructive/5 p-3"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-destructive">
                      {item.quantity} {item.unit}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Mínimo: {item.minStock} {item.unit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Todos os Itens</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {inventory.map((item) => {
              const status = getStockStatus(item);
              const StatusIcon = status.icon;
              
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          R$ {item.costPerUnit.toFixed(2)}/{item.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">
                      {item.quantity} {item.unit}
                    </p>
                    <Badge className={status.color} variant="secondary">
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {status.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
