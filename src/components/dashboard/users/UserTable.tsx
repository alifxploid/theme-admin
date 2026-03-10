import React, { useState } from 'react';
import UserEditModal, { type User } from './UserEditModal';

interface Props {
  users: User[];
}

export default function UserTable({ users: initialUsers }: Props) {
  const [filter, setFilter] = useState<'all' | 'advertiser' | 'publisher'>('all');
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<User[]>(initialUsers);
  
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const getInitials = (name: string) => name ? name.charAt(0).toUpperCase() : '?';

  const getRoleColor = (role: string) => {
    return role === 'advertiser' 
      ? 'bg-purple-500/10 text-purple-500' 
      : 'bg-orange-500/10 text-orange-500';
  };

  const filteredUsers = users.filter(u => {
    if (filter !== 'all' && u.role !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      const n = (u.full_name || '').toLowerCase();
      const un = (u.username || '').toLowerCase();
      if (!n.includes(q) && !un.includes(q)) return false;
    }
    return true;
  });

  const handleUpdateUser = (id: number, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const activeTabClass = "bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm";
  const inactiveTabClass = "bg-muted text-muted-foreground hover:text-foreground px-4 py-2 rounded-full text-sm font-medium transition-colors";

  return (
    <>
      <div className="bg-card rounded-[1.75rem] p-4 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] w-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-3">Daftar Pengguna</h2>
            <div className="flex gap-2">
              <button 
                onClick={() => setFilter('all')} 
                className={filter === 'all' ? activeTabClass : inactiveTabClass}
              >
                Semua
              </button>
              <button 
                onClick={() => setFilter('advertiser')} 
                className={filter === 'advertiser' ? activeTabClass : inactiveTabClass}
              >
                Advertiser
              </button>
              <button 
                onClick={() => setFilter('publisher')} 
                className={filter === 'publisher' ? activeTabClass : inactiveTabClass}
              >
                Publisher
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input 
              type="text" 
              placeholder="Cari nama / username..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-background border border-border/50 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-full sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 mt-2">
          <table className="w-full min-w-[500px] text-left border-collapse">
            <thead>
              <tr className="text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border/50">
                <th className="pb-3 pl-2 sm:pl-4 font-medium">Pengguna</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Bergabung</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 pr-2 sm:pr-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-muted-foreground text-sm font-medium">
                    {search ? "Pencarian tidak ditemukan." : "Belum ada pengguna di kategori ini."}
                  </td>
                </tr>
              ) : filteredUsers.map(user => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                        {getInitials(user.full_name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-foreground capitalize truncate">{user.full_name}</p>
                        <p className="text-xs text-muted-foreground truncate">@{user.username || 'No-Username'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground whitespace-nowrap">
                    {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-4">
                    {user.is_active ? (
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-semibold">Aktif</span>
                    ) : (
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-semibold">Banned</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button 
                      onClick={() => setEditingUser(user)}
                      className="text-muted-foreground hover:text-primary transition-colors p-1" 
                      title="Edit Pengguna"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingUser && (
        <UserEditModal 
          user={editingUser} 
          onClose={() => setEditingUser(null)} 
          onUpdate={handleUpdateUser} 
        />
      )}
    </>
  );
}
