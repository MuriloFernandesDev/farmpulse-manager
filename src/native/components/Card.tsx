import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface CardProps extends ViewProps {
  className?: string;
}

export function Card({ className, ...props }: CardProps) {
  return (
    <View
      className={cn("rounded-2xl border border-slate-200 bg-white p-4 shadow-sm", className)}
      {...props}
    />
  );
}
