import { Text, View } from 'react-native';
import { UseBudget } from '../hooks/UseBudget';
import ExpenseDetail from './ExpenseDetail';

export default function ExpenseList() {
  const { state } = UseBudget();
  const expenses = state.currentCategory
    ? state.expenses.filter((item) => item.category === state.currentCategory)
    : state.expenses;
  const sortedExpenses = [...expenses].sort((a, b) => new Date(String(b.date)).getTime() - new Date(String(a.date)).getTime());

  if (!sortedExpenses.length) {
    return (
      <View className="mt-4 items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10">
        <Text className="text-3xl">🪴</Text>
        <Text className="mt-3 text-base font-bold text-slate-800">Aún no hay movimientos</Text>
        <Text className="mt-1 text-center text-sm leading-5 text-slate-500">Añade tu primer gasto con el botón de abajo y aparecerá aquí.</Text>
      </View>
    );
  }

  return (
    <View className="mt-4">
      <Text className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">{sortedExpenses.length} {sortedExpenses.length === 1 ? 'movimiento' : 'movimientos'}</Text>
      {sortedExpenses.map((expense) => <ExpenseDetail key={expense.id} expense={expense} />)}
    </View>
  );
}
