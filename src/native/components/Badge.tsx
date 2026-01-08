import { Text, type TextProps } from "react-native";
import { cn } from "@/lib/utils";

interface BadgeProps extends TextProps {
  className?: string;
}

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <Text
      className={cn("rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700", className)}
      {...props}
    />
  );
}
