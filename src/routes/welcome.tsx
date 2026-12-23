import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Inbox, Send, BarChart3, ArrowLeft } from "lucide-react";
import { Shell } from "@/components/msg/shell";
import { SchoolsModal } from "@/components/msg/schools";
import { Button } from "@/components/ui/button";
import { useMsgData, type Session } from "@/lib/session";
import { correspondenceSummary } from "@/lib/msg";
export const Route = createFileRoute("/welcome")({
  head: () => ({ meta: [{ title: "مرحباً بك — nedal.MSG" }, { name: "description", content: "إحصاءات الوارد والصادر ودليل المدارس وتقارير المراسلات." }, { property: "og:title", content: "مرحباً بك — nedal.MSG" }, { property: "og:description", content: "رقم آخر كتاب صادر وعدد الوارد وروابط المراسلات والتقارير." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Welcome,
});
function Welcome() {
  return <Shell>{session => <WelcomeWorkspace session={session} />}</Shell>;
}
function WelcomeWorkspace({ session }: { session: Session }) {
  const [directory, setDirectory] = useState(false);
  const q = useMsgData(session.code);
  const summary = q.data ? correspondenceSummary(q.data.in.active, q.data.out.active) : null;
  return <div className="welcome-workspace">
    <header className="welcome-heading"><h1>مرحباً بك</h1></header>
    <div className="page-summary no-print" aria-label="إحصاءات المراسلات">
      <div className="summary-item"><Send /><div><b>{summary?.lastOutgoing ?? (q.error ? "—" : "…")}</b><span>رقم آخر كتاب صادر</span></div></div>
      <div className="summary-item"><Inbox /><div><b>{summary?.incomingCount ?? (q.error ? "—" : "…")}</b><span>عدد الوارد</span></div></div>
    </div>
    {q.error && <p className="err">تعذر تحميل إحصاءات المراسلات</p>}
    <div className="welcome-actions">
      <Button variant="outline" onClick={() => setDirectory(true)}><Search /><span>بحث دليل المدارس</span><ArrowLeft /></Button>
      <Button asChild variant="outline"><Link to="/in"><Inbox /><span>المراسلات الواردة</span><ArrowLeft /></Link></Button>
      <Button asChild variant="outline"><Link to="/out"><Send /><span>المراسلات الصادرة</span><ArrowLeft /></Link></Button>
      <Button asChild variant="outline"><Link to="/reports"><BarChart3 /><span>معاينة التقارير</span><ArrowLeft /></Link></Button>
    </div>
    {directory && <SchoolsModal code={session.code} onClose={() => setDirectory(false)} />}
  </div>;
}