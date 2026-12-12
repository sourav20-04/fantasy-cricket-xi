export type TeamCode = "IND" | "NZ";
export type PlayerRole = "WK" | "BAT" | "AR" | "BOWL";
export type TeamFilter = TeamCode | "ALL";
export type RoleFilter = PlayerRole | "ALL";

export interface Player {
  id: string;
  name: string;
  team: TeamCode;

  role: PlayerRole;
  credits: number;
  image: string;
}
