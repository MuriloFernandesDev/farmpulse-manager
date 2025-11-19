import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface AnimalDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
}

export function AnimalDialog({ isOpen, onOpenChange, onSubmit }: AnimalDialogProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const data = {
      tag: formData.get("tag") as string,
      name: formData.get("name") as string,
      breed: formData.get("breed") as string,
      sex: formData.get("sex") as "M" | "F",
      weight: parseFloat(formData.get("weight") as string),
      lot: formData.get("lot") as string,
      purchaseValue: parseFloat(formData.get("purchaseValue") as string),
    };

    onSubmit(data);
    onOpenChange(false);
    toast.success("Animal cadastrado com sucesso!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Cadastrar Novo Animal</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tag">Número do Brinco</Label>
              <Input id="tag" name="tag" placeholder="BR-001" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" name="name" placeholder="Boi Alpha" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="breed">Raça</Label>
              <Select name="breed" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nelore">Nelore</SelectItem>
                  <SelectItem value="Angus">Angus</SelectItem>
                  <SelectItem value="Brahman">Brahman</SelectItem>
                  <SelectItem value="Senepol">Senepol</SelectItem>
                  <SelectItem value="Mestiço">Mestiço</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sex">Sexo</Label>
              <Select name="sex" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Macho</SelectItem>
                  <SelectItem value="F">Fêmea</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Peso (kg)</Label>
              <Input id="weight" name="weight" type="number" step="0.1" placeholder="485" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lot">Lote</Label>
              <Select name="lot" required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Lote A">Lote A</SelectItem>
                  <SelectItem value="Lote B">Lote B</SelectItem>
                  <SelectItem value="Lote C">Lote C</SelectItem>
                  <SelectItem value="Lote D">Lote D</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="purchaseValue">Valor de Compra (R$)</Label>
            <Input id="purchaseValue" name="purchaseValue" type="number" step="0.01" placeholder="2500.00" />
          </div>
          <Button type="submit" className="w-full">Cadastrar Animal</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
