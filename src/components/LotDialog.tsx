import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface LotDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
}

export function LotDialog({ isOpen, onOpenChange, onSubmit }: LotDialogProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get("name") as string,
      type: formData.get("type") as string,
      animals: parseInt(formData.get("animals") as string),
      avgWeight: parseFloat(formData.get("avgWeight") as string),
      startDate: formData.get("startDate") as string,
    };

    onSubmit(data);
    onOpenChange(false);
    toast.success("Lote cadastrado com sucesso!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Cadastrar Novo Lote</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome do Lote</Label>
            <Input id="name" name="name" placeholder="Ex: Lote E - Confinamento" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Tipo</Label>
            <Select name="type" required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Confinamento">Confinamento</SelectItem>
                <SelectItem value="Terminação">Terminação</SelectItem>
                <SelectItem value="Recria">Recria</SelectItem>
                <SelectItem value="Cria">Cria</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="animals">Nº de Animais</Label>
              <Input id="animals" name="animals" type="number" placeholder="250" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="avgWeight">Peso Médio (kg)</Label>
              <Input id="avgWeight" name="avgWeight" type="number" step="0.1" placeholder="450" required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="startDate">Data de Início</Label>
            <Input id="startDate" name="startDate" type="date" required />
          </div>
          <Button type="submit" className="w-full">Cadastrar Lote</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
