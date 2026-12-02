import {
  createContext,
  type Dispatch,
  type ReactNode,
  useMemo,
} from "react";
import {
  budgetReducer,
  initialState,
  type budgetState,
  type BudgetActions,
} from "../reducers/budget-reducer";
import { usePersistentReducer } from "../hooks/usePersistentReducer";

type BudgetContextProps = {
  state: budgetState;
  dispatch: Dispatch<BudgetActions>;
  totalExpenses: number;
  remainingBudget: number;
  rehydrated: boolean;
};

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetContext = createContext<BudgetContextProps>(
  {} as BudgetContextProps
);

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch, rehydrated] = usePersistentReducer(
    budgetReducer,
    initialState,
    "budget-app"
  );

  const totalExpenses = useMemo(
    () => state.expenses.reduce((total, e) => e.amount + total, 0),
    [state.expenses]
  );
  const remainingBudget = state.budget - totalExpenses;

  return (
    <BudgetContext.Provider
      value={{ state, dispatch, totalExpenses, remainingBudget, rehydrated }}
    >
      {children}
    </BudgetContext.Provider>
  );
};
