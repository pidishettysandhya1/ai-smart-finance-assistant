import "./Dashboard.css";

function Dashboard({
  totalAmount,
  foodTotal,
  shoppingTotal,
  travelTotal,
  billsTotal,
}) {
  return (
    <div className="dashboard">
      <div className="card total">
        <h3>Total</h3>
        <p>₹{totalAmount}</p>
      </div>

      <div className="card food">
        <h3>Food</h3>
        <p>₹{foodTotal}</p>
      </div>

      <div className="card shopping">
        <h3>Shopping</h3>
        <p>₹{shoppingTotal}</p>
      </div>

      <div className="card travel">
        <h3>Travel</h3>
        <p>₹{travelTotal}</p>
      </div>

      <div className="card bills">
        <h3>Bills</h3>
        <p>₹{billsTotal}</p>
      </div>
    </div>
  );
}

export default Dashboard;