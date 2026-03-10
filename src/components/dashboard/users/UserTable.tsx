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
      ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
      : 'bg-orange-500/10 text-orange-600 dark:text-orange-400';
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

  const activeTabClass = "bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm";
  const inactiveTabClass = "bg-muted/50 text-muted-foreground hover:text-foreground px-4 py-2 rounded-full text-sm font-medium transition-colors";

  return (
    <>
      <div className="bg-muted/50 rounded-2xl p-4 sm:p-6 w-full overflow-hidden transition-colors duration-300 hover:bg-muted/80">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 w-full sm:w-auto">
            <h2 className="text-xl font-bold text-foreground">Daftar Pengguna</h2>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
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
          <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0 relative group">
            <span className="material-icons-round absolute left-3 text-muted-foreground group-focus-within:text-primary transition-colors text-sm">search</span>
            <input
              type="text"
              placeholder="Cari nama / username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-muted/30 border border-border/50 rounded-full pl-9 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-full sm:w-64 placeholder:text-muted-foreground/70 transition-all font-medium"
            />
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 mt-2">
          <table className="w-full min-w-[500px] text-left border-collapse">
            <thead>
              <tr className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider border-b border-border">
                <th className="pb-3 px-4">Pengguna</th>
                <th className="pb-3 px-4">Role</th>
                <th className="pb-3 px-4">Bergabung</th>
                <th className="pb-3 px-4">Status</th>
                <th className="pb-3 px-4 text-right">Aksi</th>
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
                <tr key={user.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-4 align-middle">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                        {getInitials(user.full_name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-foreground capitalize truncate">{user.full_name}</p>
                        <p className="text-xs text-muted-foreground truncate">@{user.username || 'No-Username'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 align-middle">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold capitalize ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground font-medium whitespace-nowrap align-middle">
                    {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="py-4 px-4 align-middle">
                    {user.is_active ? (
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold">Aktif</span>
                    ) : (
                      <span className="inline-flex px-2.5 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold">Banned</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right align-middle">
                    <button
                      onClick={() => setEditingUser(user)}
                      className="text-muted-foreground hover:text-primary transition-colors p-1"
                      title="Edit Pengguna"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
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
