import { Text } from "react-native";
import type { ReactNode } from "react";

type ErrorMessageProps = { children: ReactNode };

export default function ErrorMessage({ children }: ErrorMessageProps) {
  if (!children) return null;
  return (
    <Text className="bg-red-600 p-2 text-white font-bold text-sm text-center rounded">
      {children}
    </Text>
  );
}
