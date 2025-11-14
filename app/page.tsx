"use client";
import React, { useEffect, useRef, useState } from "react";
import DeleteBtn from "./components/DeleteBtn";
import EditBtn from "./components/EditBtn";
import { handleAdd, handleDelete, handleEdit } from "./actions/crudTodo";
import CheckBox from "./components/CheckBox";
import ConfirmBtn from "./components/ConfirmBtn";
import CancelBtn from "./components/CancelBtn";

export default function Home() {
  const [newTodo, setNewTodo] = useState<string>("");
  const [todoList, setTodoList] = useState<[string, {name: string, isChecked: boolean}][]>([]);

  type TodoValue = { name: string; isChecked: boolean };
  useEffect(() => {
    const loaded: [string, TodoValue][] = Object.entries(localStorage)
      .map(([key, value]) => [key, JSON.parse(value as string) as TodoValue] as [string, TodoValue])
      .sort((a, b) => Number(a[0]) - Number(b[0]));

    setTodoList(loaded);
  }, []);

  useEffect(() => {
    localStorage.clear()
    todoList.forEach(([id, data]) => {
      localStorage.setItem(id, JSON.stringify(data));
    });
    console.log(todoList);
  }, [todoList]);

  return (
    <div className="h-dvh flex flex-col items-center bg-white p-3">
      <header className="w-full flex flex-col p-2">
        <h1 className="text-4xl">Simple To-do App</h1>
        <p className="text-black/50">with NextJS+Typescript</p>
      </header>

      <div className="w-full flex-1 min-h-0 flex flex-col mt-6">
      <CreateBar setTodoList={setTodoList} newTodo={newTodo} setNewTodo={setNewTodo} />
      <ListBoard todoList={todoList} setTodoList={setTodoList} />
      </div>
    </div>
  );
}

interface createBarProps {
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
  newTodo: string;
  setNewTodo: React.Dispatch<React.SetStateAction<string>>;
}

const CreateBar = ({ setTodoList, newTodo, setNewTodo }: createBarProps) => {
  return (
    <form onSubmit={(e) => handleAdd({e, setTodoList, newTodo, setNewTodo })}
          className="w-full flex gap-x-2 items-center mb-5"
    >
      <input
        type="text"
        placeholder="Add a task and press Enter..."
        value={newTodo}
        className="w-full bg-white border border-zinc-300 rounded-xl shadow-lg text-xl px-4 py-2 focus:outline-zinc-400"
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button className="h-full text-white text-xl bg-blue-700 px-4 rounded-xl">
        Add
      </button>
    </form>
  );
};

interface listBoardProps {
  todoList: [string, {name: string, isChecked: boolean}][];
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
}

const ListBoard = ({ todoList, setTodoList }: listBoardProps) => {

  const handleClearCompleted = () => {
    setTodoList(prev => prev.filter(([item_id, item]) => item.isChecked !== true));
  }

  // const handleEditing = () => {
  //   setEditing
  // }
  
  return (
    <div className="w-full flex-1 min-h-0 border-2 border-zinc-300 rounded-xl flex flex-col justify-between">
      <div className="overflow-y-auto flex flex-col w-full flex-1 min-h-0 items-center divide-y-2 divide-zinc-300 no-scrollbar">
        {todoList.map(([id, data]) => (
          <ListItem key={id} setTodoList={setTodoList} id={id} data={data} />
        ))}
      </div>
      <div className="flex justify-between *:py-3 *:px-5 border-t border-t-zinc-300">
        <button onClick={() => handleClearCompleted()} className="bg-zinc-300 rounded-bl-xl ">Clear Completed</button>
        <button className="text-zinc-500">Total To-do: {todoList.length}</button>
      </div>
    </div>
  );
};

interface ListItemPropsTypes {
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
  id: string;
  data: {name: string, isChecked: boolean};
}

const ListItem = ({ setTodoList, id, data } : ListItemPropsTypes) => {
  const [isEditing, setEditing] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleConfirm = (id: string) => {
    if (newName == '') return;
    handleEdit({ setTodoList, id, newName });
    setNewName('');
    setEditing(false);
  }

  const handleCancel = () => {
    setEditing(false);
    setNewName('');
  }
  return (
    <div key={id} className="w-full flex justify-between gap-x-2 py-2 px-4">
      <div className="flex-2/3 flex gap-x-4 items-center">
        <CheckBox setTodoList={setTodoList} id={id} />
        {!isEditing && <p className="text-lg">{data.name}</p>}
        {isEditing && <input ref={inputRef} value={newName} onChange={(e) => setNewName(e.target.value)} className="focus:outline-zinc-300 pl-1 py-1 w-full text-lg" />}
      </div>

      <div className="flex-1/3 flex justify-end gap-x-2 ">
        {!isEditing && <DeleteBtn handleClick={() => handleDelete({ setTodoList, id })} />}
        {!isEditing && <EditBtn handleClick={() => setEditing(true)} />}
        {isEditing && <CancelBtn handleClick={() => handleCancel()} />}
        {isEditing && <ConfirmBtn handleClick={() => handleConfirm(id)}/>}
      </div>
    </div>
  );
}