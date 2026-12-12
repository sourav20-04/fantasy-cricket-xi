import { useState } from "react";
import "./App.css";
import type { TeamFilter, RoleFilter, Player } from "./types";
import {
  SQUAD_PLAYERS,
  MATCH_TITLE,
  MATCH_CREDITS,
  MATCH_PLAYERS,
} from "./data/matchData";
import FilterBar from "./components/FilterBar";
import MatchHeader from "./components/MatchHeader";
import SquadPanel from "./components/SquadPanel";
import SelectedTeamPanel from "./components/SelectedTeamPanel";

function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [teamFilter, setTeamFilter] = useState<TeamFilter>("ALL");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");

  const filteredPlayers = SQUAD_PLAYERS.filter((player) => {
    const matchedTeam = teamFilter === "ALL" || player.team === teamFilter;
    const matchedRole = roleFilter === "ALL" || player.role === roleFilter;
    const isNotSelected = !selectedIds.includes(player.id);

    return matchedTeam && matchedRole && isNotSelected;
  });

  //Player selection
  const selectedPlayers = SQUAD_PLAYERS.filter((player) => {
    return selectedIds.includes(player.id);
  });

  // Total credits selected palyers

  const usedCredits = selectedPlayers.reduce(
    (total, player) => total + player.credits,
    0,
  );

  // Remaining credits

  const creditsLeft = MATCH_CREDITS - usedCredits;
  // This checks both restrictions before allowing a player to be added.
  // return boolean
  const canAdd = (player: Player) => {
    return selectedIds.length < MATCH_PLAYERS && creditsLeft >= player.credits;
  };

  const handleToggle = (player: Player) => {
    const isSelected = selectedIds.includes(player.id);

    if (isSelected) {
      // if the player is selected then have to remove it
      // selected playes id should not have to mathc with player id if matched then it will remove it
      setSelectedIds((prev) => prev.filter((id) => id !== player.id));
      return;
    }

    // checking the players
    if (!canAdd(player)) return;
    // Add players if abailavle

    setSelectedIds((prev) => [...prev, player.id]);
  };

  return (
    <div className="bg-[#0D1728] h-screen  overflow-hidden pb-3 flex flex-col ">
      <MatchHeader
        title={MATCH_TITLE}
        selectedCount={selectedIds.length}
        creditsLeft={creditsLeft}
      />
      <FilterBar
        teamFilter={teamFilter}
        roleFilter={roleFilter}
        onTeamChange={setTeamFilter}
        onRoleChange={setRoleFilter}
      />

      <div className="grid flex-1 min-h-0 grid-cols-1 gap-5 lg:grid-cols-2 px-2 py-1">
        {/*squad pool */}
        <section className="border border-slate-700 rounded-xl h-full overflow-y-auto hide-scrollbar">
          <SquadPanel
            players={filteredPlayers}
            selectedIds={selectedIds}
            onToggle={handleToggle}
            canAdd={canAdd}
          />
        </section>
        {/*playing xi */}
        <section className="border border-slate-700 rounded-xl h-full overflow-y-auto hide-scrollbar">
          <SelectedTeamPanel
            players={selectedPlayers}
            onToggle={handleToggle}
            onClear={() => setSelectedIds([])}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
