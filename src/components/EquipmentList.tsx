// รายการอุปกรณ์ทั้งหมด
//
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
//
// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow

import type { Equipment } from "../types"; // ใช้ path เดิมของคุณ
import { EquipmentRow } from "./EquipmentRow";

interface EquipmentListProps {
  items: readonly Equipment[];
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentList({
  items,
  onBorrow,
  onReturn,
  onRemove,
}: EquipmentListProps) {
  return (
    <ul id="equipment-list">
      {items.map((item) => (
        <EquipmentRow
          key={item.id}
          item={item}
          onBorrow={onBorrow}
          onReturn={onReturn}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}