import { useEffect, useState } from 'react';
import { Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { categories } from '../data/categories';
import { UseBudget } from '../hooks/UseBudget';
import type { DraftExpense } from '../Types';
import { formatDate } from '../helpers';
import ErrorMessage from './ErrorMessage';

const emptyExpense = (): DraftExpense => ({ amount: 0, expenseName: '', category: '', date: new Date() });

export default function ExpenseForm() {
  const { dispatch, state } = UseBudget();
  const [expense, setExpense] = useState<DraftExpense>(emptyExpense);
  const [amountText, setAmountText] = useState('');
  const [error, setError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (!state.editingId) {
      setExpense(emptyExpense());
      setAmountText('');
      setError('');
      return;
    }
    const saved = state.expenses.find((item) => item.id === state.editingId);
    if (saved) {
      setExpense({ ...saved, date: saved.date ? new Date(saved.date as string) : new Date() });
      setAmountText(String(saved.amount));
      setError('');
    }
  }, [state.editingId, state.expenses]);

  const handleSubmit = () => {
    const amount = Number(amountText.replace(',', '.'));
    if (!expense.expenseName.trim() || !expense.category || !Number.isFinite(amount) || amount <= 0) {
      setError('Añade un nombre, un importe válido y una categoría.');
      return;
    }
    Keyboard.dismiss();
    const nextExpense = { ...expense, expenseName: expense.expenseName.trim(), amount };
    if (state.editingId) {
      dispatch({ type: 'update-expense', payload: { expense: { id: state.editingId, ...nextExpense } } });
    } else {
      dispatch({ type: 'add-expense', payload: { expense: nextExpense } });
    }
    setExpense(emptyExpense());
    setAmountText('');
    setError('');
  };

  return (
    <View>
      <Text className="text-xl font-black text-slate-900">{state.editingId ? 'Editar movimiento' : 'Nuevo movimiento'}</Text>
      <Text className="mt-1 text-sm text-slate-500">Guarda los detalles para mantener tu presupuesto al día.</Text>
      {error ? <View className="mt-4"><ErrorMessage>{error}</ErrorMessage></View> : null}

      <View className="mt-5 gap-4">
        <View>
          <Text className="mb-2 text-sm font-bold text-slate-700">Concepto</Text>
          <TextInput className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" placeholder="Ej. Compra semanal" placeholderTextColor="#94a3b8" value={expense.expenseName} onChangeText={(expenseName) => setExpense({ ...expense, expenseName })} returnKeyType="next" />
        </View>
        <View>
          <Text className="mb-2 text-sm font-bold text-slate-700">Importe</Text>
          <View className="flex-row items-center rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Text className="mr-2 font-bold text-slate-400">€</Text>
            <TextInput className="flex-1 py-3 text-slate-900" keyboardType="decimal-pad" placeholder="0,00" placeholderTextColor="#94a3b8" value={amountText} onChangeText={setAmountText} />
          </View>
        </View>
        <View>
          <Text className="mb-2 text-sm font-bold text-slate-700">Categoría</Text>
          <View className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <Picker selectedValue={expense.category} onValueChange={(category: string) => setExpense({ ...expense, category })}>
              <Picker.Item label="Elige una categoría" value="" />
              {categories.map((category) => <Picker.Item label={category.name} value={category.id} key={category.id} />)}
            </Picker>
          </View>
        </View>
        <View>
          <Text className="mb-2 text-sm font-bold text-slate-700">Fecha</Text>
          <Pressable className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3" onPress={() => setShowDatePicker(true)}>
            <Text className="font-medium text-slate-700">{formatDate(expense.date)}</Text>
          </Pressable>
          {showDatePicker && <DateTimePicker value={expense.date instanceof Date ? expense.date : new Date()} mode="date" display="default" maximumDate={new Date()} onChange={(_event, selectedDate) => { setShowDatePicker(false); if (selectedDate) setExpense({ ...expense, date: selectedDate }); }} />}
        </View>
      </View>

      <Pressable onPress={handleSubmit} className="mt-6 rounded-xl bg-blue-600 py-4" accessibilityRole="button">
        <Text className="text-center font-bold text-white">{state.editingId ? 'Guardar cambios' : 'Añadir gasto'}</Text>
      </Pressable>
    </View>
  );
}
