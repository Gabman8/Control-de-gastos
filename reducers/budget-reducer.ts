import { v4 as uuidv4 } from "uuid";
import 'react-native-get-random-values';
import type { Category, DraftExpense, Expense } from "../Types";

export type BudgetActions =
  | { type: "add-budget"; payload: { budget: number } }
  | { type: "show-modal" }
  | { type: "close-modal" }
  | { type: "add-expense"; payload: { expense: DraftExpense } }
  | { type: "remove-expense"; payload: { id: Expense["id"] } }
  | { type: "get-expense-by-id"; payload: { id: Expense["id"] } }
  | { type: "update-expense"; payload: { expense: Expense } }
  | { type: "reset-app" }
  | { type: "add-filter-category"; payload: { id: Category["id"] } }
  | { type: "__INIT_FROM_STORAGE__"; payload: budgetState };

export type budgetState = {
  budget: number;
  modal: boolean;
  expenses: Expense[];
  editingId: Expense["id"];
  currentCategory: Category["id"];
};

export const initialState: budgetState = {
  budget: 0,
  modal: false,
  expenses: [],
  editingId: "",
  currentCategory: "",
};

const createExpense = (draftExpense: DraftExpense): Expense => ({
  ...draftExpense,
  id: uuidv4(),
});

export const budgetReducer = (
  state: budgetState = initialState,
  action: BudgetActions
): budgetState => {
  switch (action.type) {
    case "__INIT_FROM_STORAGE__":
      return { ...state, ...action.payload };

    case "add-budget":
      return { ...state, budget: action.payload.budget };

    case "show-modal":
      return { ...state, modal: true };

    case "close-modal":
      return { ...state, modal: false, editingId: "" };

    case "add-expense": {
      const expense = createExpense(action.payload.expense);
      return { ...state, expenses: [...state.expenses, expense], modal: false };
    }

    case "remove-expense":
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload.id),
      };

    case "get-expense-by-id":
      return { ...state, editingId: action.payload.id, modal: true };

    case "update-expense":
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.payload.expense.id ? action.payload.expense : e
        ),
        modal: false,
        editingId: "",
      };

    case "reset-app":
      return { ...initialState };

    case "add-filter-category":
      return { ...state, currentCategory: action.payload.id };

    default:
      return state;
  }
};
