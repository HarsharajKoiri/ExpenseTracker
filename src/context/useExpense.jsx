import { createContext, useContext, useState } from "react";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);

    const addTransaction = (text, amount) => {
        setTransactions(prev => [
            {
                id: Date.now(),
                text: text.trim(),
                amount: Number(amount)
            },
            ...prev
        ]);
    };

    return (
        <ExpenseContext.Provider value={{ transactions, addTransaction }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpense = () => useContext(ExpenseContext);
