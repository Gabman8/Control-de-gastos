import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { UseBudget } from '../hooks/UseBudget';
import { formatCurrency } from '../helpers';

export default function BudgetForm() {
  const [budgetText, setBudgetText] = useState('');
  const { dispatch } = UseBudget();
  const budget = Number(budgetText.replace(',', '.'));
  const isValid = Number.isFinite(budget) && budget > 0;

  return (
    <View>
      <View className="mb-5 h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
        <Text className="text-2xl">🎯</Text>
      </View>
      <Text className="text-2xl font-black text-slate-900">Define tu presupuesto</Text>
      <Text className="mt-2 text-sm leading-5 text-slate-500">Elige cuánto quieres gastar este mes. Podrás cambiarlo cuando quieras.</Text>

      <View className="mt-6 flex-row items-center rounded-2xl border border-slate-200 bg-slate-50 px-4">
        <Text className="mr-3 text-xl font-bold text-slate-400">€</Text>
        <TextInput
          className="flex-1 py-4 text-lg font-semibold text-slate-900"
          keyboardType="decimal-pad"
          placeholder="0,00"
          placeholderTextColor="#94a3b8"
          value={budgetText}
          onChangeText={setBudgetText}
          accessibilityLabel="Importe del presupuesto en euros"
        />
      </View>
      {isValid && <Text className="mt-2 text-sm text-slate-400">Presupuesto: {formatCurrency(budget)}</Text>}

      <Pressable
        disabled={!isValid}
        onPress={() => dispatch({ type: 'add-budget', payload: { budget } })}
        className={`mt-5 rounded-2xl py-4 ${isValid ? 'bg-blue-600' : 'bg-slate-300'}`}
        accessibilityRole="button"
      >
        <Text className="text-center text-base font-bold text-white">Empezar mi plan</Text>
      </Pressable>
    </View>
  );
}
