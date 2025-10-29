interface Combo {
  id: number;
  tenCombo: string;
  gia: number;
}

interface ComboListProps {
  onChonCombo: (combo: Combo) => void;
}

const Combolist: React.FC<ComboListProps> = ({ onChonCombo }) => {
  const combos: Combo[] = [
    { id: 1, tenCombo: "Combo 1: Phở + Nước cam", gia: 55000 },
    { id: 2, tenCombo: "Combo 2: Cơm gà + Coca", gia: 60000 },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Combo khuyến mãi</h2>
      <ul className="space-y-2">
        {combos.map((c) => (
          <li
            key={c.id}
            onClick={() => onChonCombo(c)}
            className="border rounded p-3 hover:bg-yellow-100 cursor-pointer"
          >
            <p>{c.tenCombo}</p>
            <p className="text-gray-500">{c.gia.toLocaleString()}đ</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Combolist;
