// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"

import { useState, type FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => void;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAdd(name);
    setName("");
  };

  return (
    <form id="add-form" onSubmit={handleSubmit}>
      <input
        id="new-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="ชื่ออุปกรณ์"
        autoComplete="off"
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}