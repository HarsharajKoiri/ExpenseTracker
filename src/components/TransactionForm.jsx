import { useState } from "react";
import { useExpense } from "../context/useExpense";


function TransactionForm() {
    const { addTransaction } = useExpense();
    const [text, setText] = useState("");
    const [amount, setAmount] = useState("");

    const submitHandler = (e) => {
        e.preventDefault();
        if (!text || !amount) return;

        addTransaction(text, amount);
        setText("");
        setAmount("");
    };

    return (
        <section className="p1">
            <h3>Add new transaction</h3>

            <form onSubmit={submitHandler}>
                <label>Text</label>
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Enter text..."
                />

                <label>
                    Amount <br />
                    <small>(negative - expense, positive - income)</small>
                </label>
                <input
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="Enter amount..."
                />

                <button>Add Transaction</button>
            </form>
        </section>
    );
}

export default TransactionForm;
