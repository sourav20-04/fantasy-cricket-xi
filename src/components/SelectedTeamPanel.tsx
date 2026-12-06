import type { Player } from "../types";
import PlayerCard from "./PlayerCard";

interface SelectedTeamPanelProps {
  players: Player[];
  onToggle: (player: Player) => void;
}

function SelectedTeamPanel({ players, onToggle }: SelectedTeamPanelProps) {
  return (
    <section>
      <h2>Your Playing XI ({players.length}/11)</h2>

      {players.length === 0 ? (
        <p>No players selected yet.</p>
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
    </section>
  );
}

export default SelectedTeamPanel;
