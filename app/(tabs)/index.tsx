import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BudgetForm from '../../components/BudgetForm';
import BudgetTracker from '../../components/BudgetTracker';
import ExpenseList from '../../components/ExpenseList';
import ExpenseModal from '../../components/ExpenseModal';
import FilterByCategory from '../../components/FilterByCategory';
import { UseBudget } from '../../hooks/UseBudget';

export default function HomeScreen() {
  const { state, rehydrated } = UseBudget();
  const hasBudget = useMemo(() => state.budget > 0, [state.budget]);

  if (!rehydrated) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-50">
        <Text className="text-base font-medium text-slate-500">Preparando tu espacio…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 36 }} keyboardShouldPersistTaps="handled">
        <View className="mb-6 mt-2">
          <Text className="text-sm font-bold uppercase tracking-widest text-blue-600">Control de gastos</Text>
          <Text className="mt-2 text-3xl font-black text-slate-900">Tu mes, bajo control</Text>
          <Text className="mt-2 text-base leading-6 text-slate-500">Planifica con calma. Cada pequeño registro cuenta.</Text>
        </View>

        <View className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          {hasBudget ? <BudgetTracker /> : <BudgetForm />}
        </View>

        {hasBudget && (
          <View className="mt-7">
            <View className="mb-4">
              <Text className="text-xl font-extrabold text-slate-900">Movimientos</Text>
              <Text className="mt-1 text-sm text-slate-500">Consulta y organiza tus gastos recientes.</Text>
            </View>
            <FilterByCategory />
            <ExpenseList />
            <ExpenseModal />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
