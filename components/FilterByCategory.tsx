import { Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { categories } from '../data/categories';
import { UseBudget } from '../hooks/UseBudget';

export default function FilterByCategory() {
  const { dispatch, state } = UseBudget();
  return (
    <View className="rounded-2xl border border-slate-100 bg-white p-4">
      <Text className="mb-1 text-sm font-bold text-slate-700">Filtrar por categoría</Text>
      <View className="-ml-3 -mr-2 -my-2">
        <Picker
          selectedValue={state.currentCategory}
          onValueChange={(id) => dispatch({ type: 'add-filter-category', payload: { id } })}
        >
          <Picker.Item label="Todas las categorías" value="" />
          {categories.map((category) => <Picker.Item label={category.name} value={category.id} key={category.id} />)}
        </Picker>
      </View>
    </View>
  );
}
