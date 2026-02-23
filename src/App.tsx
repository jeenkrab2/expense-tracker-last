import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

type Expense = {
  id: number;
  name: string;
  amount: number;
  category: string;
  date: string; // ✅ เพิ่ม date
};

function App() {
  // 1️⃣ state หลัก
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filter, setFilter] = useState("all"); // ✅ filter เวลา

  // 2️⃣ filter รายการตามช่วงเวลา
  const filteredExpenses = expenses.filter((item) => {
    if (filter === "all") return true;

    const today = new Date();
    const expenseDate = new Date(item.date);

    const diff =
      (today.getTime() - expenseDate.getTime()) /
      (1000 * 60 * 60 * 24);

    return diff <= 7;
  });

  // 3️⃣ คำนวณยอดรวมทั้งหมด (ตาม filter)
  const total = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  // 4️⃣ Dashboard แยกตามหมวดหมู่ (ตาม filter)
  const summaryByCategory = filteredExpenses.reduce(
    (result: Record<string, number>, item) => {
      result[item.category] =
        (result[item.category] || 0) + item.amount;
      return result;
    },
    {}
  );

  // 5️⃣ เพิ่มรายการ
  const addExpense = (
    name: string,
    amount: number,
    category: string,
    date: string
  ) => {
    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        name,
        amount,
        category,
        date,
      },
    ]);
  };

  // 6️⃣ ลบรายการ
  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  // 7️⃣ UI
  return (
    <div className="container">
      <h1>📊 Expense Tracker</h1>

      <ExpenseForm onAdd={addExpense} />

      {/* Filter */}
      <div style={{ marginTop: "10px" }}>
        <label> ดูข้อมูล: </label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">ทั้งหมด</option>
          <option value="7days">7 วันที่ผ่านมา</option>
        </select>
      </div>

      <h2>💰 ยอดรวมทั้งหมด: {total} บาท</h2>

      {/* Dashboard */}
      <div className="dashboard">
        <h3>📊 Dashboard</h3>

        {Object.entries(summaryByCategory).length === 0 && (
          <p>ไม่มีข้อมูล</p>
        )}

        {Object.entries(summaryByCategory).map(
          ([category, amount]) => (
            <p key={category}>
              {category}: {amount} บาท
            </p>
          )
        )}
      </div>

      <ExpenseList
        items={filteredExpenses}
        onDelete={deleteExpense}
      />
    </div>
  );
}

export default App;





