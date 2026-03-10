import React, { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export interface User {
  id: number;
  username: string | null;
  full_name: string;
  role: 'advertiser' | 'publisher';
  balance: number | string;
  is_active: number;
  created_at: string | Date;
  phone: string | null;
}

interface UserEditModalProps {
  user: User;
  onClose: () => void;
  onUpdate: (id: number, updates: Partial<User>) => void;
}

export default function UserEditModal({ user, onClose, onUpdate }: UserEditModalProps) {
  const [isActive, setIsActive] = useState<number>(user.is_active);
  const [balance, setBalance] = useState<string>(user.balance?.toString() || "0");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Konversi string yang mungkin ada koma ke form standard format numeric
    const cleanBalanceString = balance.replace(/,/g, '');
    const numericBalance = parseFloat(cleanBalanceString) || 0;
    const updates = {
      is_active: isActive,
      balance: numericBalance
    };

    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Gagal mengupdate");
      }

      onUpdate(user.id, updates);
      onClose();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-background w-full max-w-md rounded-[1.25rem] shadow-2xl border border-border overflow-hidden flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 flex justify-between items-center bg-card/50">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-foreground leading-none mb-1.5">Edit Pengguna</h3>
            <p className="text-sm text-muted-foreground">Sesuaikan status akun dan saldo pengguna ini.</p>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="text-muted-foreground hover:bg-muted hover:text-foreground h-8 w-8 rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring shrink-0 -mt-2 -mr-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            <span className="sr-only">Close</span>
          </button>
        </div>

        {/* User Info minimal */}
        <div className="px-6 py-4 bg-muted/40 border-y border-border/50 flex items-center gap-3">
           <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg uppercase shrink-0 ring-1 ring-primary/20">
             {user.full_name.charAt(0)}
           </div>
           <div className="min-w-0">
             <p className="font-semibold text-base text-foreground truncate">{user.full_name}</p>
             <p className="text-sm text-muted-foreground truncate">@{user.username || 'No-Username'} &bull; <span className="capitalize">{user.role}</span></p>
           </div>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground">
               Status Akun
            </label>
            <Select value={isActive.toString()} onValueChange={(val) => setIsActive(Number(val))}>
              <SelectTrigger className="w-full h-10 rounded-lg">
                <SelectValue placeholder="Pilih status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="1" className="rounded-md">Aktif (Bisa Membuka Bot)</SelectItem>
                <SelectItem value="0" className="rounded-md text-destructive focus:bg-destructive/10 focus:text-destructive">Banned / Suspend</SelectItem>
              </SelectContent>
            </Select>
            {isActive === 0 && (
              <p className="text-[12px] text-destructive font-medium">Pengguna akan diblokir dari sistem bot.</p>
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground">
               Saldo (Balance)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium z-10">Rp</span>
              <Input 
                type="number" 
                value={balance}
                onChange={e => setBalance(e.target.value)}
                className="pl-9 h-10 rounded-lg"
                placeholder="0"
                min="0"
                step="0.01"
              />
            </div>
            <p className="text-[12px] text-muted-foreground mt-0.5">Bisa diubah manual bila ada kompensasi saldo.</p>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border/40 mt-2">
            <button 
              type="button" 
              onClick={onClose}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-5 py-2"
            >
              Batal
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-md hover:bg-primary/90 h-10 px-6 py-2"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
