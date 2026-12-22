export type MatchStatus = 'upcoming' | 'live' | 'finished';

export interface MatchEvent {
  minute: number;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution';
  player: string;
  teamId: string;
}

export interface Match {
  id: string;
  date: string; 
  homeTeamId: string;
  awayTeamId: string;
  stadiumId: string;
  groupId?: string; 
  stage: string; 
  status: MatchStatus;
  homeScore?: number;
  awayScore?: number;
  events?: MatchEvent[];
}

export const matches: Match[] = [
  {
    id: "m1",
    date: "2030-06-08T16:00:00Z",
    homeTeamId: "mar",
    awayTeamId: "eng",
    stadiumId: "hassan-ii",
    groupId: "group-a",
    stage: "Group Stage",
    status: "finished",
    homeScore: 2,
    awayScore: 1,
    events: [
      { minute: 14, type: "goal", player: "En-Nesyri", teamId: "mar" },
      { minute: 45, type: "goal", player: "Kane", teamId: "eng" },
      { minute: 82, type: "goal", player: "Diaz", teamId: "mar" }
    ]
  },
  {
    id: "m2",
    date: "2030-06-08T20:00:00Z",
    homeTeamId: "esp",
    awayTeamId: "fra",
    stadiumId: "moulay-abdellah",
    groupId: "group-b",
    stage: "Group Stage",
    status: "live",
    homeScore: 1,
    awayScore: 0,
    events: [
      { minute: 33, type: "goal", player: "Morata", teamId: "esp" }
    ]
  },
  {
    id: "m3",
    date: "2030-06-09T18:00:00Z",
    homeTeamId: "bra",
    awayTeamId: "jpn",
    stadiumId: "tangier",
    groupId: "group-c",
    stage: "Group Stage",
    status: "upcoming"
  },
  {
    id: "m4",
    date: "2030-06-10T20:00:00Z",
    homeTeamId: "arg",
    awayTeamId: "sen",
    stadiumId: "marrakech-stadium",
    groupId: "group-b",
    stage: "Group Stage",
    status: "upcoming"
  }
];
