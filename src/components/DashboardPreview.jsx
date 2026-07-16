import { ChevronDown, Search, Bell, Plus, MoreVertical } from "lucide-react";

export default function DashboardPreview() {
  return (
    <div className="mt-8 w-full max-w-5xl rounded-2xl overflow-hidden p-3 md:p-4 select-none pointer-events-none font-body text-[11px]" style={{ background: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.5)", boxShadow: "var(--shadow-dashboard)" }}>
      {/* Dashboard App Inner Container */}
      <div className="flex flex-col w-full h-[600px] overflow-hidden rounded-xl bg-background shadow-sm border border-border">
        {/* Top Bar */}
        <div className="h-12 border-b border-border flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">N</div>
            <span className="font-semibold text-sm">Nexora</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground ml-1" />
          </div>
          <div className="flex-1 max-w-md mx-8 flex items-center bg-secondary/50 rounded-md px-3 py-1.5 text-muted-foreground border border-transparent">
            <Search className="w-3 h-3 mr-2" />
            <span className="flex-1">Search...</span>
            <div className="flex items-center text-[9px] gap-0.5 border border-border rounded px-1.5 py-0.5">
              <span>⌘</span><span>K</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="font-medium hover:text-foreground transition-colors cursor-pointer">Move Money</span>
            <Bell className="w-4 h-4 cursor-pointer" />
            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-semibold text-foreground">JB</div>
          </div>
        </div>

        {/* Layout below topbar */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-40 border-r border-border bg-background py-4 flex flex-col gap-6 px-3 text-muted-foreground shrink-0">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between bg-secondary text-foreground px-2 py-1.5 rounded-md font-medium">
                <span>Home</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">
                <span>Tasks</span>
                <span className="bg-primary/10 text-primary text-[9px] px-1.5 py-0.5 rounded-full font-medium">10</span>
              </div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Transactions</div>
              <div className="flex items-center justify-between px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">
                <span>Payments</span>
                <ChevronDown className="w-3 h-3" />
              </div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Cards</div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Capital</div>
              <div className="flex items-center justify-between px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">
                <span>Accounts</span>
                <ChevronDown className="w-3 h-3" />
              </div>
            </div>
            
            <div className="flex flex-col gap-1">
              <div className="px-2 text-[10px] font-medium text-muted-foreground/70 mb-1 uppercase tracking-wider">Workflows</div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Trake rutes</div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Payments</div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Notifications</div>
              <div className="px-2 py-1.5 hover:bg-secondary/50 rounded-md cursor-pointer transition-colors">Settings</div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-secondary/30 p-6 overflow-y-auto w-full">
            <h2 className="text-sm font-semibold text-foreground mb-4">Welcome, Jane</h2>
            
            {/* Actions Row */}
            <div className="flex items-center flex-wrap gap-2 mb-6">
              <div className="bg-accent text-accent-foreground px-4 py-1.5 rounded-full font-medium shadow-sm">Send</div>
              <div className="bg-background border border-border px-4 py-1.5 rounded-full font-medium shadow-sm">Request</div>
              <div className="bg-background border border-border px-4 py-1.5 rounded-full font-medium shadow-sm">Transfer</div>
              <div className="bg-background border border-border px-4 py-1.5 rounded-full font-medium shadow-sm">Deposit</div>
              <div className="bg-background border border-border px-4 py-1.5 rounded-full font-medium shadow-sm">Pay Bill</div>
              <div className="bg-background border border-border px-4 py-1.5 rounded-full font-medium shadow-sm">Create Invoice</div>
              <div className="text-muted-foreground ml-auto pr-2 font-medium">Customize</div>
            </div>

            {/* Two Cards Row */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Balance Card */}
              <div className="flex-1 basis-0 rounded-xl bg-background border border-border p-4 shadow-sm flex flex-col justify-between overflow-hidden relative group">
                <div>
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                    <span className="font-medium">Mercury Balance</span>
                    <div className="w-3 h-3 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-2 h-2 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                  </div>
                  <div className="text-2xl font-semibold text-foreground tracking-tight">
                    $8,450,190<span className="text-xs text-muted-foreground font-normal">.32</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-muted-foreground">Last 30 Days</span>
                    <span className="text-green-500 font-medium">+$1.8M</span>
                    <span className="text-red-500 font-medium">-$900K</span>
                  </div>
                </div>
                
                <div className="h-20 w-full mt-4 -mx-4 -mb-4 relative">
                  <svg className="w-full h-full" viewBox="0 0 400 80" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 60 C 50 20, 100 80, 150 40 C 200 0, 250 60, 300 30 C 350 0, 380 50, 400 20 L 400 80 L 0 80 Z"
                      fill="url(#chart-gradient)"
                    />
                    <path
                      d="M0 60 C 50 20, 100 80, 150 40 C 200 0, 250 60, 300 30 C 350 0, 380 50, 400 20"
                      fill="none"
                      stroke="hsl(var(--accent))"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>

              {/* Accounts Card */}
              <div className="flex-1 basis-0 rounded-xl bg-background border border-border p-4 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground text-xs">Accounts</h3>
                  <div className="flex items-center gap-2 text-muted-foreground.">
                    <Plus className="w-4 h-4" />
                    <MoreVertical className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex flex-col flex-1 pb-1">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-foreground font-medium">Credit</span>
                    <span className="text-foreground">$98,125.50</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-foreground font-medium">Treasury</span>
                    <span className="text-foreground">$6,750,200.00</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-foreground font-medium">Operations</span>
                    <span className="text-foreground">$1,592,864.82</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="rounded-xl bg-background border border-border shadow-sm">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="font-semibold text-foreground text-xs">Recent Transactions</h3>
              </div>
              <div className="w-full">
                <div className="grid grid-cols-4 px-4 py-2 border-b border-border bg-secondary/30 text-muted-foreground">
                  <div>Date</div>
                  <div>Description</div>
                  <div>Amount</div>
                  <div>Status</div>
                </div>
                <div className="flex flex-col">
                  <div className="grid grid-cols-4 px-4 py-3 border-b border-border items-center">
                    <div className="text-muted-foreground">May 24</div>
                    <div className="font-medium text-foreground">AWS</div>
                    <div className="text-foreground">-$5,200</div>
                    <div><span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-[9px] font-medium">Pending</span></div>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-3 border-b border-border items-center">
                    <div className="text-muted-foreground">May 23</div>
                    <div className="font-medium text-foreground">Client Payment</div>
                    <div className="text-green-600 font-medium">+$125,000</div>
                    <div><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-[9px] font-medium">Completed</span></div>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-3 border-b border-border items-center">
                    <div className="text-muted-foreground">May 21</div>
                    <div className="font-medium text-foreground">Payroll</div>
                    <div className="text-foreground">-$85,450</div>
                    <div><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-[9px] font-medium">Completed</span></div>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-3 items-center">
                    <div className="text-muted-foreground">May 20</div>
                    <div className="font-medium text-foreground">Office Supplies</div>
                    <div className="text-foreground">-$1,200</div>
                    <div><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-[9px] font-medium">Completed</span></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
