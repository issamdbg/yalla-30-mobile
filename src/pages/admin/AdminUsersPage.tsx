import { Users } from 'lucide-react';

export function AdminUsersPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>User Management</h1>
        <p className="text-gray-400">View and manage registered customers</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-16 flex flex-col items-center justify-center text-center backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mb-6 relative z-10">
          <Users size={32} className="text-gray-600" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2 relative z-10">No Users to Display</h2>
        <p className="text-gray-500 max-w-md relative z-10">
          Connect this dashboard to your backend database to start managing user accounts, roles, and permissions.
        </p>
      </div>
    </div>
  );
}
