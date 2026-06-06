import "./App.css";
import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Dashboard from "./components/Dashboard";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [budget, setBudget] = useState(5000);
  const [searchTerm, setSearchTerm] = useState("");

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (indexToDelete) => {
    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete
    );

    setExpenses(updatedExpenses);
  };

  // EDIT EXPENSE
  const editExpense = (index) => {
    const newTitle = prompt(
      "Enter new title:",
      expenses[index].title
    );

    const newAmount = prompt(
      "Enter new amount:",
      expenses[index].amount
    );

    if (newTitle && newAmount) {
      const updatedExpenses = [...expenses];

      updatedExpenses[index] = {
        ...updatedExpenses[index],
        title: newTitle,
        amount: Number(newAmount),
      };

      setExpenses(updatedExpenses);
    }
  };
  const exportToCSV = () => {
  const headers = ["Title", "Amount", "Category"];

  const rows = expenses.map((item) => [
    item.title,
    item.amount,
    item.category,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);

  link.download = "expenses_report.csv";

  link.click();
};

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  // TOTAL EXPENSES
  const totalAmount = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  // REMAINING BUDGET
  const remainingBudget = budget - totalAmount;

  // CATEGORY TOTALS
  const foodTotal = expenses
    .filter((item) => item.category === "Food")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const shoppingTotal = expenses
    .filter((item) => item.category === "Shopping")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const travelTotal = expenses
    .filter((item) => item.category === "Travel")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const billsTotal = expenses
    .filter((item) => item.category === "Bills")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  // SEARCH
  const filteredExpenses = expenses.filter((item) =>
    item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // AI INSIGHT
  const highestCategory = Math.max(
    foodTotal,
    shoppingTotal,
    travelTotal,
    billsTotal
  );

  let insight = "";

  if (
    highestCategory === shoppingTotal &&
    shoppingTotal > 0
  ) {
    insight =
      "🛍 Shopping is your highest expense. Consider reducing unnecessary purchases.";
  } else if (
    highestCategory === foodTotal &&
    foodTotal > 0
  ) {
    insight =
      "🍔 Food is your highest expense. Try meal planning to save money.";
  } else if (
    highestCategory === travelTotal &&
    travelTotal > 0
  ) {
    insight =
      "🚗 Travel expenses are high. Consider public transport or ride sharing.";
  } else if (
    highestCategory === billsTotal &&
    billsTotal > 0
  ) {
    insight =
      "📄 Bills are your highest expense. Review subscriptions and utilities.";
  }

  return (
    <div className="app-container">
      <h1>AI Smart Finance Assistant</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>Set Monthly Budget: </label>

        <input
          type="number"
          value={budget}
          onChange={(e) =>
            setBudget(Number(e.target.value))
          }
          style={{
            padding: "8px",
            marginLeft: "10px",
            width: "150px",
          }}
        />
      </div>

      <h3>Monthly Budget: ₹{budget}</h3>

      <h3>
        Remaining Budget: ₹{remainingBudget}
      </h3>

      {remainingBudget < 0 && (
        <h3 style={{ color: "red" }}>
          ⚠ Budget Exceeded by ₹
          {Math.abs(remainingBudget)}
        </h3>
      )}

      <Dashboard
        totalAmount={totalAmount}
        foodTotal={foodTotal}
        shoppingTotal={shoppingTotal}
        travelTotal={travelTotal}
        billsTotal={billsTotal}
      />

      <h2>AI Financial Insight</h2>

      <p>{insight}</p>
      <button
  onClick={exportToCSV}
  style={{
    padding: "10px 20px",
    background: "#0f766e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
  }}
>
  📁 Download Expense Report
</button>

      <div style={{ margin: "20px 0" }}>
        <input
          type="text"
          placeholder="🔍 Search Expense..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "8px",
          }}
        />
      </div>

      <ExpenseForm addExpense={addExpense} />

      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
        editExpense={editExpense}
      />
    </div>
  );
}

export default App;