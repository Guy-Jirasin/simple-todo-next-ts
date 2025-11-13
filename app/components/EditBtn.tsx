import { Pen } from "lucide-react";

function EditBtn({ handleClick } : {handleClick:React.MouseEventHandler<HTMLDivElement>}) {
  return (
    <div
      className="flex flex-col items-center justify-center border border-zinc-300 px-2 pt-1 rounded-sm
                    shadow-md w-15"
      onClick={handleClick}
    >
      <Pen className="text-black" />
      <p className="text-black/60 text-sm">edit</p>
    </div>
  );
}

export default EditBtn;
