import type { Player } from "../types";
interface playerCardProps {
  player: Player;
  isSelected: boolean;
  ontoggle: (player: Player) => void;
  disable?: boolean;
}

function PlayerCard({
  player,
  isSelected,
  ontoggle,
  disable,
}: playerCardProps) {
  return (
    <div className="flex items-center my-2 p-3 gap-3 border rounded-xl border-slate-700 bg-[#213046]">
      {/*Avtar */}
      <div className="flex w-12 h-12 bg-slate-500 justify-center items-center rounded-full text-bold text-white">
        <img
          src={player.image}
          alt={player.name}
          className="w-12 h-12 rounded-full object-center object-cover"
        />
      </div>

      {/*player Info*/}

      <div className="flex-1 min-w-0 ">
        <h3 className="truncate font-semibold text-white">{player.name}</h3>
        <p className="mt-1 text-xs text-slate-300">
          {player.team}-{player.role}
        </p>
      </div>

      {/*credits*/}
      <span className="whitespace-nowrap btext-xs font-semibold text-white">
        {player.credits.toFixed(1)} Cr
      </span>
      {/*button*/}

      <button
        type="button"
        disabled={disable}
        onClick={() => ontoggle(player)}
        className={`flex w-9 h-9 font-bold shrink-0 cursor-pointer items-center justify-center text-3xl text-center text-white transition rounded-full ${isSelected ? "bg-red-500 hover:bg-red-500" : disable ? "cursor-not-allowed bg-slate-600 opacity-40" : "bg-emerald-500 hover:bg-emerald-400"}`}
      >
        {isSelected ? "-" : "+"}
      </button>
    </div>
  );
}

export default PlayerCard;
