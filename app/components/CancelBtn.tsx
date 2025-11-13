import { X } from "lucide-react";

function CancelBtn({ handleClick } : {handleClick:React.MouseEventHandler<HTMLDivElement>}) {
  return (
    <div
      className="flex flex-col items-center justify-center border border-zinc-300 px-2 pt-1 rounded-sm
                 text-white bg-red-500 shadow-md w-15"
      onClick={handleClick}
    >
      <X className="" />
      <p className="text-sm">Cancel</p>
    </div>
  );
}

export default CancelBtn;
