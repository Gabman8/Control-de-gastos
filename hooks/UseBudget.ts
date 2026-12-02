import { useContext } from "react"
import { BudgetContext } from "../context/BudgetContent"

export const UseBudget =()=> {
    const context = useContext(BudgetContext)
    if(!context){
        throw new Error('UseBudget must be sued in a BudgetProvider')
    }
    return context

}