import {
  Receipt,
  DollarSign,
  Clock,
  Users,
  TrendingUp,
  TrendingDown,
  Upload,
  FileSpreadsheet,
  FileText,
  BarChart2,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// ─── Mock data ────────────────────────────────────────────────────────────────

const stats = [
  {
    label: "Receipts This Month",
    value: "247",
    change: "+18 from last month",
    trend: "up",
    icon: Receipt,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Total Expenses (CAD)",
    value: "$84,320.50",
    change: "+12.4% from last month",
    trend: "up",
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Pending Review",
    value: "12",
    change: "3 flagged for follow-up",
    trend: "warn",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Active Clients",
    value: "38",
    change: "+2 new this month",
    trend: "up",
    icon: Users,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

type ReceiptStatus = "Processed" | "Pending" | "Flagged";

const recentReceipts: {
  id: string;
  date: string;
  client: string;
  vendor: string;
  category: string;
  amount: string;
  status: ReceiptStatus;
  gst: string;
}[] = [
  {
    id: "RCP-2847",
    date: "May 8, 2026",
    client: "Maple Construction Ltd.",
    vendor: "Home Depot Canada",
    category: "Building Supplies",
    amount: "$1,842.50",
    status: "Processed",
    gst: "$92.12",
  },
  {
    id: "RCP-2846",
    date: "May 8, 2026",
    client: "Northern Tech Inc.",
    vendor: "Amazon Web Services",
    category: "Software & SaaS",
    amount: "$423.00",
    status: "Processed",
    gst: "$0.00",
  },
  {
    id: "RCP-2845",
    date: "May 7, 2026",
    client: "Maple Construction Ltd.",
    vendor: "Tim Hortons",
    category: "Meals & Entertainment",
    amount: "$67.80",
    status: "Pending",
    gst: "$3.39",
  },
  {
    id: "RCP-2844",
    date: "May 6, 2026",
    client: "Summit Advisors Group",
    vendor: "Air Canada",
    category: "Travel",
    amount: "$1,205.00",
    status: "Processed",
    gst: "$60.25",
  },
  {
    id: "RCP-2843",
    date: "May 5, 2026",
    client: "Northern Tech Inc.",
    vendor: "Staples Canada",
    category: "Office Supplies",
    amount: "$156.25",
    status: "Flagged",
    gst: "$7.81",
  },
  {
    id: "RCP-2842",
    date: "May 5, 2026",
    client: "Summit Advisors Group",
    vendor: "Hotel Le Germain",
    category: "Travel",
    amount: "$890.00",
    status: "Pending",
    gst: "$44.50",
  },
  {
    id: "RCP-2841",
    date: "May 4, 2026",
    client: "Lakeside Ventures Inc.",
    vendor: "Bell Canada",
    category: "Telecommunications",
    amount: "$210.00",
    status: "Processed",
    gst: "$10.50",
  },
];

const statusVariant: Record<ReceiptStatus, "success" | "warning" | "flagged"> =
  {
    Processed: "success",
    Pending: "warning",
    Flagged: "flagged",
  };

const plData = [
  { label: "Total Revenue", value: "$420,000.00", positive: true },
  { label: "Cost of Goods Sold", value: "($84,320.50)", positive: false },
  { label: "Gross Profit", value: "$335,679.50", positive: true, bold: true },
  { label: "Operating Expenses", value: "($62,440.00)", positive: false },
  { label: "Net Income (YTD)", value: "$273,239.50", positive: true, bold: true },
];

const topCategories = [
  { label: "Building Supplies", amount: "$28,410", pct: 34 },
  { label: "Travel", amount: "$19,640", pct: 23 },
  { label: "Software & SaaS", amount: "$12,880", pct: 15 },
  { label: "Meals & Entertainment", amount: "$9,200", pct: 11 },
  { label: "Office Supplies", amount: "$7,080", pct: 8 },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-card px-8 py-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
            <MapPin className="h-3.5 w-3.5" />
            Fiscal Year 2026 · Canada Revenue Agency Compliant
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <FileSpreadsheet className="h-4 w-4" />
            Export Excel
          </Button>
          <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
            <Upload className="h-4 w-4" />
            Upload Receipt
          </Button>
        </div>
      </header>

      <main className="flex-1 px-8 py-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle>{s.label}</CardTitle>
                  <div className={`rounded-md p-2 ${s.bg}`}>
                    <s.icon className={`h-4 w-4 ${s.color}`} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  {s.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-amber-500" />
                  )}
                  {s.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main content: receipts table + right panel */}
        <div className="grid grid-cols-3 gap-6">
          {/* Recent Receipts */}
          <div className="col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Recent Receipts</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">Latest submissions across all clients</p>
                </div>
                <button className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                  View all <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </CardHeader>
              <CardContent className="p-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Receipt</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Client</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Category</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Amount</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">GST/HST</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentReceipts.map((r) => (
                      <tr key={r.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-3.5">
                          <p className="font-medium text-foreground">{r.id}</p>
                          <p className="text-xs text-muted-foreground">{r.date}</p>
                          <p className="text-xs text-muted-foreground">{r.vendor}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="text-foreground truncate max-w-[140px]">{r.client}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-muted-foreground">{r.category}</span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-medium text-foreground">
                          {r.amount}
                        </td>
                        <td className="px-4 py-3.5 text-right text-muted-foreground text-xs">
                          {r.gst}
                        </td>
                        <td className="px-6 py-3.5">
                          <Badge variant={statusVariant[r.status]}>
                            {r.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            {/* P&L Snapshot */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-foreground">P&L Snapshot</h2>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">YTD 2026</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2.5 pt-0">
                {plData.map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between ${
                      row.bold ? "pt-2 border-t border-border" : ""
                    }`}
                  >
                    <span className={`text-sm ${row.bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                      {row.label}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        row.bold
                          ? row.positive
                            ? "text-emerald-600 font-bold"
                            : "text-red-600 font-bold"
                          : row.positive
                          ? "text-foreground"
                          : "text-red-600"
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Expense Categories */}
            <Card>
              <CardHeader className="pb-3">
                <h2 className="text-base font-semibold text-foreground">Top Categories</h2>
                <p className="text-xs text-muted-foreground">By expense volume this month</p>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                {topCategories.map((cat) => (
                  <div key={cat.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-foreground font-medium">{cat.label}</span>
                      <span className="text-muted-foreground">{cat.amount}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${cat.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <h2 className="text-base font-semibold text-foreground">Quick Actions</h2>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                <Button className="w-full justify-start gap-2 bg-emerald-600 hover:bg-emerald-700 text-white" size="sm">
                  <Upload className="h-4 w-4" />
                  Upload Receipts
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <FileSpreadsheet className="h-4 w-4" />
                  Export to Excel
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <FileText className="h-4 w-4" />
                  CRA Audit Trail
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <BarChart2 className="h-4 w-4" />
                  Generate P&L Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
