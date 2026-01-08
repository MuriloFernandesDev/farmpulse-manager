import { Pressable, Text, type PressableProps } from "react-native";
import { cn } from "@/lib/utils";

interface ButtonProps extends PressableProps {
  title: string;
  className?: string;
  textClassName?: string;
}

export function Button({ title, className, textClassName, ...props }: ButtonProps) {
  return (
    <Pressable
      className={cn(
        "items-center justify-center rounded-full bg-slate-900 px-4 py-2",
        props.disabled && "opacity-60",
        className
      )}
      {...props}
    >
      <Text className={cn("text-sm font-semibold text-white", textClassName)}>{title}</Text>
    </Pressable>
  );
}
