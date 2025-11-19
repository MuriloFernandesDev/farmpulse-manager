import { Card, CardContent } from "@/components/ui/card";
import { Construction } from "lucide-react";

interface ComingSoonProps {
  title: string;
  description: string;
}

export default function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <Construction className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">Em desenvolvimento</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Este módulo está sendo desenvolvido e estará disponível em breve.
            Continue explorando as outras funcionalidades do sistema.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
