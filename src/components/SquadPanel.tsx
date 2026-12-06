import type { Player } from "../types";
import PlayerCard from "./PlayerCard";

interface SquadPanelProps {
  players: Player[];
  selectedIds: string[];
  onToggle: (player: Player) => void;
  canAdd: (player: Player) => boolean;
}

function SquadPanel({
  players,
  selectedIds,
  onToggle,
  canAdd,
}: SquadPanelProps) {
  return (
    <section>
      <h2>Squad Pool ({players.length})</h2>
      {/*player list */}
      <div>
        {players.map((player) => {
          const isSelected = selectedIds.includes(player.id);
          return (
            <PlayerCard
              key={player.id}
              player={player}
              isSelected={isSelected}
              ontoggle={onToggle}
              disable={!isSelected && !canAdd(player)}
            />
          );
        })}
      </div>
    </section>
  );
}

export default SquadPanel;
