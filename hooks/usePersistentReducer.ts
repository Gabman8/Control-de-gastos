import React, { useReducer, useEffect, Reducer } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function usePersistentReducer<S, A>(
  reducer: Reducer<S, A>,
  initialState: S,
  storageKey: string
): [S, React.Dispatch<A>, boolean] {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [rehydrated, setRehydrated] = React.useState(false);

  // cargar estado desde AsyncStorage al iniciar
  useEffect(() => {
    const loadState = async () => {
      try {
        const storedState = await AsyncStorage.getItem(storageKey);
        if (storedState) {
          const parsed = JSON.parse(storedState);
          dispatch({ type: "__INIT_FROM_STORAGE__", payload: parsed } as any);
        }
      } catch (err) {
        console.error("Error loading state:", err);
      } finally {
        setRehydrated(true);
      }
    };
    loadState();
  }, [storageKey]);

  // guardar estado en AsyncStorage cada vez que cambie
  useEffect(() => {
    if (rehydrated) {
      AsyncStorage.setItem(storageKey, JSON.stringify(state)).catch((err) =>
        console.error("Error saving state:", err)
      );
    }
  }, [state, storageKey, rehydrated]);

  return [state, dispatch, rehydrated];
}
