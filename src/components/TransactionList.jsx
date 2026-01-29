import { useExpense } from "../context/useExpense";

function TransactionList() {
    const { transactions } = useExpense();

    if (transactions.length === 0) return null;

    return (
        <>
            <h3>Transactions</h3>
            <ul className="list">
                {transactions.map(item => (
                    <li
                        key={item.id}
                        className={item.amount < 0 ? "minus" : "plus"}
                    >
                        {item.text}
                        <span>
                            {item.amount < 0 ? "-" : "+"}${Math.abs(item.amount)}
                        </span>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default TransactionList;
