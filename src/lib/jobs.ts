const DIVISION_NAMES: Record<string, string> = {
  group: "GOBLAIRE GROUP",
  tech: "GOBLAIRE TECH",
  travel: "GOBLAIRE TRAVEL",
  trading: "GOBLAIRE TRADING",
};

export function divisionName(division: string) {
  return DIVISION_NAMES[division] ?? "";
}
