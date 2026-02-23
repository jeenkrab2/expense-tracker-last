type Expense = {
  id: number;
  name: string;
  amount: number;
  category: string;
};


type Props = {
  items: Expense[];
  onDelete: (id: number) => void;
};

function ExpenseList({ items, onDelete }: Props) {
  if (items.length === 0) {
    return <p>ยังไม่มีรายการค่าใช้จ่าย</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
  {item.name} - {item.amount} บาท ({item.category})
  <button onClick={() => onDelete(item.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
