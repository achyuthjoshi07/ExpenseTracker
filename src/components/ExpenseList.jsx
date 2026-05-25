function ExpenseList({
expenses,
deleteExpense
}) {

return (

<div className="expenseSection">

<h2>
Expense History
</h2>

{
expenses.length===0
?

<p className="empty">
No expenses added
</p>

:

expenses.map((item)=>(

<div
className="expenseCard"
key={item.id}
>

<div>

<h3>
{item.title}
</h3>

<p>
₹ {item.amount}
</p>

</div>

<button
className="delete"
onClick={() =>
deleteExpense(
item.id
)
}
>

Delete

</button>

</div>

))

}

</div>

);

}

export default ExpenseList;