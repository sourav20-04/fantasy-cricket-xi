import type { Player } from "../types";
import PlayerCard from "./PlayerCard";

interface SelectedTeamPanelProps {
  players: Player[];
  onToggle: (player: Player) => void;
  onClear: () => void;
}

function SelectedTeamPanel({
  players,
  onToggle,
  onClear,
}: SelectedTeamPanelProps) {
  return (
    <section className="p-3 bg-[#131F34] h-full">
      <h2 className="text-xl px-1 font-semibold text-white">
        Your Playing XI ({players.length}/11)
      </h2>

      {players.length === 0 ? (
        <div className="h-10/12 flex items-center justify-center flex-col">
          <img
            src="../public/group.svg"
            alt="No Players"
            className="w-1/2 h-1/2 text-green-700 invert-75  "
          />
          <p className="text-white font-semibold text-xl">
            No players selected yet.
          </p>
        </div>
      ) : (
        <div>
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              isSelected={true}
              ontoggle={onToggle}
            />
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2 pb-2 ">
        <button
          onClick={onClear}
          disabled={players.length === 0}
          className="text-white cursor-pointer py-2 bg-slate-800 font-semibold  border border-slate-500 rounded-xl text-sm"
        >
          Clear XI
        </button>
        <button className="text-white font-semibold bg-emerald-700  py-2 text-sm border border-slate-500 rounded-xl ">
          Confirm Team
        </button>
      </div>
    </section>
  );
}

export default SelectedTeamPanel;
