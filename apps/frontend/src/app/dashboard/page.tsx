const stats = [
  { label: "Total Users", value: "12,438", delta: "+4.2%" },
  { label: "Revenue", value: "$48,920", delta: "+2.1%" },
  { label: "Active Sessions", value: "1,287", delta: "-0.8%" },
  { label: "Conversion", value: "3.6%", delta: "+0.3%" },
];

const recentActivity = [
  { who: "Ayushi", what: "Created a new project", when: "2h ago" },
  { who: "Rahul", what: "Deployed to production", when: "5h ago" },
  { who: "Priya", what: "Invited 3 members", when: "1d ago" },
];

const recentOrders = [
  { id: "ORD-10021", customer: "Acme Corp", amount: "$1,240.00", status: "Paid" },
  { id: "ORD-10022", customer: "Bluebird Ltd", amount: "$680.00", status: "Pending" },
  { id: "ORD-10023", customer: "Nimbus Inc", amount: "$2,910.00", status: "Paid" },
  { id: "ORD-10024", customer: "Orion LLC", amount: "$320.00", status: "Refunded" },
];

function StatCard({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  const isPositive = delta.trim().startsWith("+");
  const isNegative = delta.trim().startsWith("-");

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-2 flex items-end justify-between gap-3">
        <div className="text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </div>
        <div
          className={[
            "text-sm font-medium",
            isPositive ? "text-emerald-600" : "",
            isNegative ? "text-rose-600" : "",
            !isPositive && !isNegative ? "text-slate-600" : "",
          ].join(" ")}
        >
          {delta}
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {action ? <div>{action}</div> : null}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
      {children}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Overview of your product metrics and recent activity.
            </p>
          </div>

          <div className="flex gap-2">
            <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Export
            </button>
            <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
              New Report
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} delta={s.delta} />
          ))}
        </div>

        {/* Main grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Chart placeholder */}
          <div className="lg:col-span-2">
            <Panel
              title="Usage (Last 7 days)"
              action={
                <select className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              }
            >
              <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50">
                <p className="text-sm text-slate-600">
                  Chart goes here (plug in Recharts/Chart.js later)
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>DAU: 3,210</Badge>
                <Badge>MAU: 18,902</Badge>
                <Badge>Bounce: 41%</Badge>
              </div>
            </Panel>
          </div>

          {/* Activity */}
          <div>
            <Panel title="Recent Activity">
              <ul className="space-y-4">
                {recentActivity.map((a, idx) => (
                  <li key={idx} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-900">
                        {a.who}
                      </div>
                      <div className="text-sm text-slate-600">{a.what}</div>
                    </div>
                    <div className="text-xs text-slate-500">{a.when}</div>
                  </li>
                ))}
              </ul>

              <button className="mt-5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                View all
              </button>
            </Panel>
          </div>

          {/* Table */}
          <div className="lg:col-span-3">
            <Panel title="Recent Orders">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead>
                    <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <th className="py-3 pr-6">Order</th>
                      <th className="py-3 pr-6">Customer</th>
                      <th className="py-3 pr-6">Amount</th>
                      <th className="py-3 pr-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {recentOrders.map((o) => (
                      <tr key={o.id} className="text-sm">
                        <td className="py-3 pr-6 font-medium text-slate-900">
                          {o.id}
                        </td>
                        <td className="py-3 pr-6 text-slate-700">{o.customer}</td>
                        <td className="py-3 pr-6 text-slate-700">{o.amount}</td>
                        <td className="py-3 pr-6">
                          <span
                            className={[
                              "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                              o.status === "Paid"
                                ? "bg-emerald-50 text-emerald-700"
                                : "",
                              o.status === "Pending"
                                ? "bg-amber-50 text-amber-700"
                                : "",
                              o.status === "Refunded"
                                ? "bg-rose-50 text-rose-700"
                                : "",
                            ].join(" ")}
                          >
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}