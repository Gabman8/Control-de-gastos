import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { UseBudget } from '../hooks/UseBudget';
import ExpenseForm from './ExpenseForm';

export default function ExpenseModal() {
  const { state, dispatch } = UseBudget();
  return (
    <>
      <Pressable onPress={() => dispatch({ type: 'show-modal' })} className="mt-5 flex-row items-center justify-center rounded-2xl bg-blue-600 py-4" accessibilityRole="button">
        <Text className="mr-2 text-xl font-bold text-white">＋</Text>
        <Text className="font-bold text-white">Añadir gasto</Text>
      </Pressable>
      <Modal visible={state.modal} transparent animationType="slide" onRequestClose={() => dispatch({ type: 'close-modal' })}>
        <KeyboardAvoidingView className="flex-1 justify-end bg-black/50" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable className="absolute inset-0" onPress={() => dispatch({ type: 'close-modal' })} accessibilityLabel="Cerrar formulario" />
          <View className="max-h-[92%] rounded-t-3xl bg-white px-5 pb-8 pt-5">
            <View className="mb-5 flex-row items-center justify-between">
              <View className="h-1 w-10 rounded-full bg-slate-200" />
              <Pressable onPress={() => dispatch({ type: 'close-modal' })} className="rounded-full bg-slate-100 px-3 py-1" accessibilityRole="button" accessibilityLabel="Cerrar">
                <Text className="font-bold text-slate-600">Cerrar</Text>
              </Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <ExpenseForm />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}
