import { Sidebar } from "./Sidebar";
import { AppHeader } from "../app-header";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        <AppHeader />
        <div className="p-4">{children}</div>
      </main>
    </div>
  );
}
