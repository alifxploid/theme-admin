import { useState } from "react";

const depositActivities = [
  {
    id: "#DEP-9982",
    title: "Top-Up Saldo",
    category: "Advertiser: Andi Market",
    amount: "Rp 150.000",
    status: "SUCCESS",
    time: "2H AGO",
    icon: "arrowUp",
  },
  {
    id: "#DEP-9978",
    title: "Top-Up Saldo",
    category: "Advertiser: Toko Budi",
    amount: "Rp 500.000",
    status: "PENDING",
    time: "5H AGO",
    icon: "arrowUp",
  },
  {
    id: "#DEP-9965",
    title: "Top-Up Saldo",
    category: "Advertiser: Cici Shop",
    amount: "Rp 25.000",
    status: "SUCCESS",
    time: "1D AGO",
    icon: "arrowUp",
  },
];

const withdrawalActivities = [
  {
    id: "#WD-8841",
    title: "Penarikan Dana",
    category: "Publisher: Zaky Channel",
    amount: "Rp 250.000",
    status: "PENDING",
    time: "1H AGO",
    icon: "arrowDown",
  },
  {
    id: "#WD-8839",
    title: "Penarikan Dana",
    category: "Publisher: Dedi Gamer",
    amount: "Rp 50.000",
    status: "SUCCESS",
    time: "4H AGO",
    icon: "arrowDown",
  },
];

export function ActivityTable() {
  const [activeTab, setActiveTab] = useState<"deposit" | "withdrawal">("deposit");

  const activities = activeTab === "deposit" ? depositActivities : withdrawalActivities;

  return (
    <div className="bg-card rounded-[1.75rem] p-4 sm:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] w-full overflow-hidden transition-transform duration-200 hover:-translate-y-1">
      
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-xl font-bold text-foreground">Riwayat Transaksi</h3>
        
        {/* Interactive React Toggle */}
        <div className="flex items-center bg-muted rounded-full p-1 text-xs font-semibold border border-border/50 shadow-inner w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("deposit")}
            className={`flex-1 sm:flex-none px-4 py-1.5 rounded-full transition-all duration-300 ${
              activeTab === "deposit"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            }`}
          >
            Deposit (Adv)
          </button>
          <button
            onClick={() => setActiveTab("withdrawal")}
            className={`flex-1 sm:flex-none px-4 py-1.5 rounded-full transition-all duration-300 ${
              activeTab === "withdrawal"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            }`}
          >
            Withdraw (Pub)
          </button>
        </div>
      </div>

      {/* Table Container for Mobile Scrolling */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table className="w-full min-w-[500px] text-left border-collapse">
          <thead>
            <tr className="text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border/50">
              <th className="pb-3 pl-2 sm:pl-4 font-medium">ID Transaksi</th>
              <th className="pb-3 font-medium">Deskripsi</th>
              <th className="pb-3 font-medium">Jumlah</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right pr-2 sm:pr-4">Waktu</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {activities.length === 0 ? (
               <tr>
                 <td colSpan={5} className="py-8 text-center text-muted-foreground">
                   Tidak ada data {activeTab} saat ini.
                 </td>
               </tr>
            ) : (
              activities.map((activity) => (
                <tr key={activity.id} className="group hover:bg-muted/50 transition-colors border-b border-border/30 last:border-0">
                  <td className="py-4 pl-2 sm:pl-4 font-semibold text-foreground">{activity.id}</td>
                  <td className="py-4 flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-sm shrink-0 ${
                        activity.icon === "arrowUp"
                          ? "bg-primary/10 text-primary" // Greenish/Primary for Deposit
                          : "bg-chart-2/10 text-chart-2" // Or Destructive/Chart2 for withdrawal
                      }`}
                    >
                      {activity.icon === "arrowUp" ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-foreground line-clamp-1">{activity.title}</div>
                      <div className="text-[10px] text-muted-foreground line-clamp-1">{activity.category}</div>
                    </div>
                  </td>
                  <td className="py-4 font-bold text-foreground whitespace-nowrap">{activity.amount}</td>
                  <td className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold shadow-sm whitespace-nowrap ${
                        activity.status === "SUCCESS"
                          ? "bg-chart-2/10 text-chart-2 border border-chart-2/20"
                          : "bg-destructive/10 text-destructive border border-destructive/20"
                      }`}
                    >
                      <span
                        className={`inline-block w-1.5 h-1.5 rounded-full mr-1 ${
                          activity.status === "SUCCESS" ? "bg-chart-2" : "bg-destructive"
                        }`}
                      ></span>
                      {activity.status}
                    </span>
                  </td>
                  <td className="py-4 text-right text-muted-foreground text-xs font-medium pr-2 sm:pr-4 whitespace-nowrap">
                    {activity.time}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
