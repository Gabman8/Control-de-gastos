import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Página no encontrada' }} />
      <View className="flex-1 items-center justify-center bg-slate-50 p-8">
        <Text className="text-5xl">🧭</Text>
        <Text className="mt-5 text-2xl font-black text-slate-900">No encontramos esta página</Text>
        <Text className="mt-2 text-center leading-6 text-slate-500">Vuelve al inicio para continuar con tu presupuesto.</Text>
        <Link href="/" className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white">Ir al inicio</Link>
      </View>
    </>
  );
}
