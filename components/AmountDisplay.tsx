import { Text } from "react-native";
import { formatCurrency } from "../helpers";

type AmountDisplayProps = {
  label?: string;
  amount: number;
};

export default function AmountDisplay({ label, amount }: AmountDisplayProps) {
  return (
    <Text className="text-base font-extrabold text-slate-900">
      {label ? `${label}: ` : ''}{formatCurrency(amount)}
    </Text>
  );
}
