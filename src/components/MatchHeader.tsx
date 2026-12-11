import { MATCH_CREDITS, MATCH_PLAYERS } from "../data/matchData";

interface MatchHeaderProps {
  title: string;
  selectedCount: number;
  creditsLeft: number;
}

function MatchHeader({ title, selectedCount, creditsLeft }: MatchHeaderProps) {
  return (
    <header className="flex flex-wrap item-center bg-[#142135] p-4 gap-3 border-b border-slate-600">
      {/*title*/}
      <h2 className="text-white font-semibold flex-1 text-2xl">{title}</h2>
      <span className="text-white p-2 bg-slate-900 font-semibold  border border-slate-500 rounded-xl text-sm">
        Players: {selectedCount}/{MATCH_PLAYERS}
      </span>
      <span className="text-white font-semibold bg-emerald-700 flex p-2 text-sm rounded-xl border border-slate-900 item-center">
        Credits Left: {creditsLeft}/{MATCH_CREDITS}
      </span>
    </header>
  );
}

export default MatchHeader;
