import { useState } from "react";

type Props = {
  onAdd: (
    name: string,
    amount: number,
    category: string,
    date: string
  ) => void;
};

function ExpenseForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("อาหาร");
  const [date, setDate] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    onAdd(name, Number(amount), category, date);

    setName("");
    setAmount("");
    setCategory("อาหาร");
    setDate("");
  };

  return (
    <form onSubmit={submit}>
      <h2>➕ เพิ่มค่าใช้จ่าย</h2>

      <input
        placeholder="ชื่อรายการ"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="จำนวนเงิน"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="อาหาร">อาหาร</option>
        <option value="เดินทาง">เดินทาง</option>
        <option value="ช้อปปิ้ง">ช้อปปิ้ง</option>
        <option value="อื่น ๆ">อื่น ๆ</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">บันทึก</button>
    </form>
  );
}

export default ExpenseForm;





