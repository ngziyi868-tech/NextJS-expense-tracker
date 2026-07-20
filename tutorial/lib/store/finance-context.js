import { createContext } from "react";

const financeContext=createContext({
    income: [],
    addIncomeItem: async()=>{},
    removeIncomeItem: async()=>{}
})

export default function FinanceContextProvider({children}){
const [income, setIncome]=use

    return <financeContext.Provider value={{income:['test']}}>
        {children}
    </financeContext.Provider>
}