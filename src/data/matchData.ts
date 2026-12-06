import type { Player } from "../types";
export const MATCH_TITLE = "IND vs NZ --- Fantasy Playing XI";
export const MATCH_CREDITS = 100;
export const MATCH_PLAYERS = 11;

export const SQUAD_PLAYERS: Player[] = [
  // India
  { id: "1", name: "Virat Kohli", team: "IND", role: "BAT", credits: 9.5 },
  { id: "2", name: "Rohit Sharma", team: "IND", role: "BAT", credits: 9.5 },
  { id: "3", name: "Rishabh Pant", team: "IND", role: "WK", credits: 9.0 },
  { id: "4", name: "Jasprit Bumrah", team: "IND", role: "BOWL", credits: 9.5 },
  { id: "5", name: "Shubman Gill", team: "IND", role: "BAT", credits: 9.0 },
  { id: "6", name: "Shreyas Iyer", team: "IND", role: "BAT", credits: 8.5 },
  { id: "7", name: "KL Rahul", team: "IND", role: "WK", credits: 9.0 },
  { id: "8", name: "Hardik Pandya", team: "IND", role: "AR", credits: 9.0 },
  { id: "9", name: "Ravindra Jadeja", team: "IND", role: "AR", credits: 9.0 },
  { id: "10", name: "Kuldeep Yadav", team: "IND", role: "BOWL", credits: 8.5 },
  { id: "11", name: "Mohammed Siraj", team: "IND", role: "BOWL", credits: 8.5 },

  // New Zealand
  { id: "12", name: "Kane Williamson", team: "NZ", role: "BAT", credits: 9.5 },
  { id: "13", name: "Rachin Ravindra", team: "NZ", role: "AR", credits: 9.0 },
  { id: "14", name: "Glenn Phillips", team: "NZ", role: "AR", credits: 8.5 },
  { id: "15", name: "Trent Boult", team: "NZ", role: "BOWL", credits: 9.0 },
  { id: "16", name: "Devon Conway", team: "NZ", role: "WK", credits: 9.0 },
  { id: "17", name: "Daryl Mitchell", team: "NZ", role: "AR", credits: 9.0 },
  { id: "18", name: "Tom Latham", team: "NZ", role: "WK", credits: 8.5 },
  { id: "19", name: "Mitchell Santner", team: "NZ", role: "AR", credits: 8.5 },
  { id: "20", name: "Matt Henry", team: "NZ", role: "BOWL", credits: 8.5 },
  { id: "21", name: "Lockie Ferguson", team: "NZ", role: "BOWL", credits: 8.5 },
  { id: "22", name: "Ish Sodhi", team: "NZ", role: "BOWL", credits: 8.0 },
];
