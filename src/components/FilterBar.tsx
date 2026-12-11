import type { RoleFilter, TeamFilter } from "../types";

interface FilterBarProps {
  teamFilter: TeamFilter;
  roleFilter: RoleFilter;
  onTeamChange: (team: TeamFilter) => void;
  onRoleChange: (role: RoleFilter) => void;
}

const teams: TeamFilter[] = ["ALL", "IND", "NZ"];
const roles: RoleFilter[] = ["ALL", "AR", "BAT", "BOWL", "WK"];

export default function FilterBar({
  teamFilter,
  roleFilter,
  onTeamChange,
  onRoleChange,
}: FilterBarProps) {
  const getButtonClass = (active: boolean) => {
    return `rounded-full border px-5 py-2 text-sm font-semibold cursor-pointer transition-all ${active ? "bg-emerald-500 text-slate-900 border-emerald-400 hover-slate-700" : "bg-slate-800 border-slate-700 text-slate-300"}`;
  };

  return (
    <div className="flex flex-wrap items-center gap-6 p-5 ">
      {/*TeamFilter */}
      <div className="flex flex-wrap items-center  gap-3">
        <span className="font-semibold text-white">Team</span>
        {teams.map((team) => (
          <button
            key={team}
            type="button"
            onClick={() => onTeamChange(team)}
            className={getButtonClass(teamFilter === team)}
          >
            {team}
          </button>
        ))}
      </div>
      {/*Divider */}
      <div className="h-8 w-px bg-slate-700 hidden md:block" />
      {/*RoleFilter*/}
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-semibold text-white">Role</span>
        {roles.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => onRoleChange(role)}
            className={getButtonClass(roleFilter === role)}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}
