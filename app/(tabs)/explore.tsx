import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UseBudget } from '../../hooks/UseBudget';
import { formatCurrency } from '../../helpers';

const tips = [
  { icon: '🎯', title: 'Define un objetivo', text: 'Empieza con un presupuesto realista para el mes y ajústalo cuando lo necesites.' },
  { icon: '🧾', title: 'Anota cada gasto', text: 'Registrar los movimientos al momento te ayuda a entender en qué se va tu dinero.' },
  { icon: '🔎', title: 'Revisa tus categorías', text: 'Filtra los gastos para detectar hábitos y encontrar oportunidades de ahorro.' },
];

export default function InsightsScreen() {
  const { state, totalExpenses, remainingBudget } = UseBudget();
  const hasBudget = state.budget > 0;

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
        <Text className="text-sm font-bold uppercase tracking-widest text-blue-600">Tu dinero, con perspectiva</Text>
        <Text className="mt-2 text-3xl font-black text-slate-900">Resumen</Text>
        <Text className="mt-2 text-base leading-6 text-slate-500">Una mirada rápida a tu presupuesto y algunas ideas para sacarle más partido.</Text>

        <View className="mt-7 rounded-3xl bg-blue-700 p-6">
          <Text className="text-sm font-semibold text-blue-100">{hasBudget ? 'DISPONIBLE ESTE MES' : 'EMPIEZA POR TU PRESUPUESTO'}</Text>
          <Text className="mt-2 text-4xl font-black text-white">{hasBudget ? formatCurrency(remainingBudget) : 'A tu ritmo'}</Text>
          {hasBudget ? (
            <Text className="mt-3 text-sm text-blue-100">Has registrado {formatCurrency(totalExpenses)} de {formatCurrency(state.budget)}.</Text>
          ) : (
            <Text className="mt-3 text-sm leading-5 text-blue-100">Cuando definas un presupuesto, aquí verás cuánto te queda.</Text>
          )}
        </View>

        <Text className="mb-3 mt-8 text-xl font-extrabold text-slate-900">Pequeños hábitos, grandes cambios</Text>
        {tips.map((tip) => (
          <View key={tip.title} className="mb-3 flex-row rounded-2xl border border-slate-100 bg-white p-4">
            <Text className="mr-4 text-2xl">{tip.icon}</Text>
            <View className="flex-1">
              <Text className="font-bold text-slate-900">{tip.title}</Text>
              <Text className="mt-1 text-sm leading-5 text-slate-500">{tip.text}</Text>
            </View>
          </View>
        ))}
        <Text className="mt-5 text-center text-xs text-slate-400">Tus datos permanecen guardados en este dispositivo.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
