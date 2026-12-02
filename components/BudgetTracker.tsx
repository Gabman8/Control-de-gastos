import { Alert, Pressable, Text, View } from 'react-native';
import { UseBudget } from '../hooks/UseBudget';
import { formatCurrency } from '../helpers';

export default function BudgetTracker() {
  const { state, totalExpenses, remainingBudget, dispatch } = UseBudget();
  const percentage = state.budget > 0 ? Math.min((totalExpenses / state.budget) * 100, 100) : 0;
  const isOverBudget = remainingBudget < 0;
  const progressColor = isOverBudget ? '#dc2626' : percentage >= 80 ? '#f59e0b' : '#2563eb';

  const resetBudget = () => {
    Alert.alert('Empezar de nuevo', 'Se eliminarán el presupuesto y todos los gastos guardados.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar datos', style: 'destructive', onPress: () => dispatch({ type: 'reset-app' }) },
    ]);
  };

  return (
    <View>
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-3">
          <Text className="text-sm font-bold uppercase tracking-wider text-slate-400">Presupuesto mensual</Text>
          <Text className="mt-1 text-3xl font-black text-slate-900">{formatCurrency(state.budget)}</Text>
        </View>
        <Pressable onPress={resetBudget} className="rounded-xl bg-slate-100 px-3 py-2" accessibilityRole="button" accessibilityLabel="Reiniciar presupuesto">
          <Text className="text-sm font-semibold text-slate-600">Reiniciar</Text>
        </Pressable>
      </View>

      <View className="mt-6">
        <View className="mb-2 flex-row justify-between">
          <Text className="text-sm font-semibold text-slate-600">{Math.round(percentage)}% utilizado</Text>
          <Text className="text-sm font-semibold text-slate-400">100%</Text>
        </View>
        <View className="h-3 overflow-hidden rounded-full bg-slate-100">
          <View style={{ width: `${percentage}%`, backgroundColor: progressColor }} className="h-full rounded-full" />
        </View>
      </View>

      <View className="mt-6 flex-row gap-3">
        <View className="flex-1 rounded-2xl bg-blue-50 p-4">
          <Text className="text-xs font-bold uppercase tracking-wide text-blue-600">Disponible</Text>
          <Text className={`mt-2 text-xl font-black ${isOverBudget ? 'text-red-600' : 'text-slate-900'}`}>{formatCurrency(remainingBudget)}</Text>
        </View>
        <View className="flex-1 rounded-2xl bg-slate-50 p-4">
          <Text className="text-xs font-bold uppercase tracking-wide text-slate-500">Gastado</Text>
          <Text className="mt-2 text-xl font-black text-slate-900">{formatCurrency(totalExpenses)}</Text>
        </View>
      </View>
      {isOverBudget && <Text className="mt-3 text-sm font-medium text-red-600">Has superado el presupuesto por {formatCurrency(Math.abs(remainingBudget))}.</Text>}
    </View>
  );
}
