interface Table {
  id: number;
  tenBan: string;
  soGhe: number;
}

interface TableListProps {
  onChonBan: (ban: Table) => void;
}

const TableList: React.FC<TableListProps> = ({ onChonBan }) => {
  const tables: Table[] = [
    { id: 1, tenBan: "Bàn 1", soGhe: 4 },
    { id: 2, tenBan: "Bàn 2", soGhe: 6 },
    { id: 3, tenBan: "Bàn 3", soGhe: 2 },
  ];

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Danh sách bàn</h2>
      <div className="grid grid-cols-3 gap-3">
        {tables.map((ban) => (
          <div
            key={ban.id}
            onClick={() => onChonBan(ban)}
            className="border rounded p-3 hover:bg-green-100 cursor-pointer"
          >
            <p>{ban.tenBan}</p>
            <p className="text-gray-500">Số ghế: {ban.soGhe}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableList;
