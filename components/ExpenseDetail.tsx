import { Alert, Pressable, Text, View } from 'react-native';
import { categories } from '../data/categories';
import { formatDate } from '../helpers';
import type { Expense } from '../Types';
import { UseBudget } from '../hooks/UseBudget';
import AmountDisplay from './AmountDisplay';

const categoryEmoji: Record<string, string> = {
  ahorro: '🐷', comida: '🥑', casa: '🏠', gastos: '🧾', ocio: '🎟️', salud: '💚', suscripciones: '📱',
};

export default function ExpenseDetail({ expense }: { expense: Expense }) {
  const { dispatch } = UseBudget();
  const category = categories.find((item) => item.id === expense.category);

  const confirmRemove = () => Alert.alert('Eliminar gasto', `¿Quieres eliminar «${expense.expenseName}»?`, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: () => dispatch({ type: 'remove-expense', payload: { id: expense.id } }) },
  ]);

  return (
    <View className="mb-3 flex-row items-center rounded-2xl border border-slate-100 bg-white p-4">
      <View className="mr-3 h-12 w-12 items-center justify-center rounded-2xl bg-slate-50">
        <Text className="text-2xl">{categoryEmoji[category?.icon ?? ''] ?? '🧾'}</Text>
      </View>
      <View className="flex-1">
        <Text className="font-bold text-slate-900" numberOfLines={1}>{expense.expenseName}</Text>
        <Text className="mt-1 text-xs text-slate-500">{category?.name ?? 'Sin categoría'} · {formatDate(expense.date)}</Text>
      </View>
      <View className="items-end pl-2">
        <AmountDisplay amount={expense.amount} />
        <View className="mt-2 flex-row gap-3">
          <Pressable onPress={() => dispatch({ type: 'get-expense-by-id', payload: { id: expense.id } })} accessibilityRole="button" accessibilityLabel={`Editar ${expense.expenseName}`}>
            <Text className="text-xs font-bold text-blue-600">Editar</Text>
          </Pressable>
          <Pressable onPress={confirmRemove} accessibilityRole="button" accessibilityLabel={`Eliminar ${expense.expenseName}`}>
            <Text className="text-xs font-bold text-red-500">Borrar</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
