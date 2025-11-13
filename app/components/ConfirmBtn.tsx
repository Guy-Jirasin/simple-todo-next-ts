import { Check } from "lucide-react";

function ConfirmBtn({ handleClick } : { handleClick:React.MouseEventHandler<HTMLButtonElement> }) {
  return (
    <button
      className="flex flex-col items-center justify-center border border-zinc-300 px-2 pt-1 rounded-sm
                 shadow-md w-15 bg-blue-500 text-white"
      onClick={handleClick}
    >
      <Check />
      <p className="text-sm">Confirm</p>
    </button>
  );
}

export default ConfirmBtn;
