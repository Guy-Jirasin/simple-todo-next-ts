"use client";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

interface CheckBoxPropsTypes {
  setTodoList: React.Dispatch<
    React.SetStateAction<[string, { name: string; isChecked: boolean }][]>
  >;
  id: string;
}

function CheckBox({ setTodoList, id }: CheckBoxPropsTypes) {
  const [isChecked, setChecked] = useState<boolean>();
  useEffect(() => {
    setTodoList((prev) =>
      prev.map(([item_id, item]) => item_id === id ?
        [item_id, {name:item.name, isChecked:!item.isChecked}] : [item_id, item]
      ));
  }, [isChecked]);
  return (
    <div
      className="border border-zinc-500 rounded-sm"
      onClick={() => setChecked((p) => !p)}
    >
      <Check
        className={`size-6 text-white bg-blue-500 ${
          isChecked ? "visible" : "invisible"
        }`}
      />
    </div>
  );
}

export default CheckBox;
