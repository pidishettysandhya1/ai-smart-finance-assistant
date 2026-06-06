function ExpenseList({
  expenses,
  deleteExpense,
  editExpense,
}) {
  return (
    <div>
      <h2>Expense List</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {expenses.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#f4f4f4",
              padding: "15px",
              borderRadius: "10px",
              width: "350px",
              minHeight: "180px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.title}</h3>

            <p>Amount: ₹{item.amount}</p>

            <p>Category: {item.category}</p>

            <div>
              <button
                onClick={() => editExpense(index)}
                style={{
                  background: "#3b82f6",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  marginRight: "10px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteExpense(index)}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseList;