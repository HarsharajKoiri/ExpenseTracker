import { useExpense } from "../context/useExpense";


function Summary() {
    const { transactions } = useExpense();

    if (transactions.length === 0) return null;

    let balance = 0, income = 0, expense = 0;

    transactions.forEach(t => {
        balance += t.amount;
        t.amount > 0 ? income += t.amount : expense += t.amount;
    });

    return (
        <section className="p2">
            <div className="balance">
                <h4>Your Balance</h4>
                <h1>${balance.toFixed(2)}</h1>
            </div>

            <div className="income-expense">
                <div>
                    <h4>Income</h4>
                    <p className="money plus">+${income.toFixed(2)}</p>
                </div>

                <div>
                    <h4>Expense</h4>
                    <p className="money minus">
                        ${Math.abs(expense).toFixed(2)}
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Summary;
