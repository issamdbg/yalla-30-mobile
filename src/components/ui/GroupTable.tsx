import type { Group } from '../../data/groups';
import { teams } from '../../data/teams';

interface GroupTableProps {
  group: Group;
}

export function GroupTable({ group }: GroupTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
        <h3 className="font-bold text-gray-900">{group.name}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-white border-b border-gray-100">
            <tr>
              <th scope="col" className="px-6 py-4">Team</th>
              <th scope="col" className="px-3 py-4 text-center">MP</th>
              <th scope="col" className="px-3 py-4 text-center">W</th>
              <th scope="col" className="px-3 py-4 text-center hidden sm:table-cell">D</th>
              <th scope="col" className="px-3 py-4 text-center hidden sm:table-cell">L</th>
              <th scope="col" className="px-3 py-4 text-center hidden md:table-cell">GF</th>
              <th scope="col" className="px-3 py-4 text-center hidden md:table-cell">GA</th>
              <th scope="col" className="px-3 py-4 text-center hidden sm:table-cell">GD</th>
              <th scope="col" className="px-6 py-4 text-center font-bold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {group.standings.map((standing, index) => {
              const team = teams.find(t => t.id === standing.teamId);
              return (
                <tr key={team?.id} className={`bg-white border-b border-gray-50 hover:bg-gray-50 transition-colors ${index < 2 ? 'border-l-4 border-l-morocco-green' : ''}`}>
                  <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                    <span className="text-gray-400 w-4">{index + 1}</span>
                    <img src={`https://flagcdn.com/w40/${team?.flagUrl.toLowerCase()}.png`} alt={team?.nameKey} className="w-6 h-4 object-cover rounded-sm shadow-sm" />
                    <span>{team?.nameKey}</span>
                  </td>
                  <td className="px-3 py-4 text-center">{standing.played}</td>
                  <td className="px-3 py-4 text-center">{standing.won}</td>
                  <td className="px-3 py-4 text-center hidden sm:table-cell">{standing.drawn}</td>
                  <td className="px-3 py-4 text-center hidden sm:table-cell">{standing.lost}</td>
                  <td className="px-3 py-4 text-center hidden md:table-cell text-gray-500">{standing.goalsFor}</td>
                  <td className="px-3 py-4 text-center hidden md:table-cell text-gray-500">{standing.goalsAgainst}</td>
                  <td className="px-3 py-4 text-center hidden sm:table-cell text-gray-500 text-xs">
                    {(standing.goalsFor - standing.goalsAgainst) > 0 ? '+' : ''}{standing.goalsFor - standing.goalsAgainst}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-gray-900">{standing.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
