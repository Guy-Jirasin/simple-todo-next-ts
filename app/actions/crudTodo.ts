interface handleAddPropsTypes {
  e: React.FormEvent<HTMLFormElement>;
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
  newTodo: string;
  setNewTodo: React.Dispatch<React.SetStateAction<string>>;
}

interface handleDeletePropsTypes {
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
  id: string;
}

interface handleEditPropsTypes {
  setTodoList: React.Dispatch<React.SetStateAction<[string, {name:string, isChecked:boolean}][]>>;
  id: string
  newName: string
}

export const handleAdd = ({ e, setTodoList, newTodo, setNewTodo } : handleAddPropsTypes) => {
  e.preventDefault();
  if (!newTodo.trim()) return;
  
  setTodoList(prev => [...prev, [String(Date.now()), {name: newTodo, isChecked: false}]])
  setNewTodo("");
};

export const handleDelete = ({ setTodoList, id } : handleDeletePropsTypes) => {
  setTodoList(prev => prev.filter(item => item[0] !== id));
}

export const handleEdit = ({ setTodoList, id, newName } : handleEditPropsTypes) => {
  setTodoList(prev => prev.map(([item_id, item]) => item_id === id ? 
                                [item_id, {...item, name: newName}]
                                : [item_id, item]))
}