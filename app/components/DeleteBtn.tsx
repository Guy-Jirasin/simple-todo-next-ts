import { Trash } from "lucide-react";

function DeleteBtn({ handleClick } : { handleClick:React.MouseEventHandler<HTMLButtonElement> }) {
  return (
    <button
      className="flex flex-col items-center justify-center border border-zinc-300 px-2 pt-1 rounded-sm
                 shadow-md w-15"
      onClick={handleClick}
    >
      <Trash className="text-red-500" />
      <p className="text-red-500 text-sm">delete</p>
    </button>
  );
}

export default DeleteBtn;
