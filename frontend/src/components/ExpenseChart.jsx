import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function ExpenseChart({
  foodTotal,
  shoppingTotal,
  travelTotal,
  billsTotal,
}) {
  const data = [
    { name: "Food", value: foodTotal },
    { name: "Shopping", value: shoppingTotal },
    { name: "Travel", value: travelTotal },
    { name: "Bills", value: billsTotal },
  ];

  const COLORS = [
    "#f59e0b",
    "#8b5cf6",
    "#3b82f6",
    "#ef4444",
  ];

  return (
    <div>
      <h2>Expense Analytics</h2>

      <PieChart width={500} height={350}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default ExpenseChart;