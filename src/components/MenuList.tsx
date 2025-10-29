interface MenuItem {
  id: number;
  tenMon: string;
  gia: number;
}

interface MenuListProps {
  onChonMon: (mon: MenuItem) => void;
}

const MenuList: React.FC<MenuListProps> = ({ onChonMon }) => {
  const menu: MenuItem[] = [
    { id: 1, tenMon: "Phở bò", gia: 40000 },
    { id: 2, tenMon: "Bún chả", gia: 35000 },
    { id: 3, tenMon: "Cơm gà", gia: 45000 },
    { id: 4, tenMon: "Lẩu hải sản", gia: 200000 },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Thực đơn</h2>
      <ul className="grid grid-cols-2 gap-3">
        {menu.map((item) => (
          <li
            key={item.id}
            className="border p-3 rounded hover:bg-blue-100 cursor-pointer"
            onClick={() => onChonMon(item)}
          >
            <p>{item.tenMon}</p>
            <p className="text-gray-500">{item.gia.toLocaleString()}đ</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuList;
