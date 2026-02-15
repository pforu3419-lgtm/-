import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import LeafletLogoMap from "@/components/LeafletLogoMap";
import LineIcon from "@/components/LineIcon";
import SiteFooter from "@/components/SiteFooter";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  CheckCircle2,
  Check,
  ChevronDown,
  Clock,
  FileText,
  LayoutGrid,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";

const PRIMARY = "#1e40af"; // blue-800
const PRIMARY_DARK = "#1e3a8a"; // blue-900
const MAP_OPEN_URL =
  "https://www.google.com/maps/dir/%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%A9%E0%B8%B1%E0%B8%97+%E0%B8%94%E0%B8%A3.%E0%B9%80%E0%B8%81%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A8%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%B4%E0%B9%8C%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B9%80%E0%B8%9E%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%99%E0%B8%B2%E0%B8%A2%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9A%E0%B8%B1%E0%B8%8D%E0%B8%8A%E0%B8%B5+%E0%B8%88%E0%B8%B3%E0%B8%81%E0%B8%B1%E0%B8%94+199+%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%889+35+Bearing+Rd,+Samrong+Nuea,+Mueang+Samut+Prakan+District,+Samut+Prakan+10270/N%26K107+Badminton+Court,+99%2F9+%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%88+9+Baring+64%2F1+Alley,+Samrong+Nuea,+Mueang+Samut+Prakan+District,+Samut+Prakan+10270/@13.6469652,100.6278973,17z/data=!3m1!4b1!4m13!4m12!1m5!1m1!1s0x311d5f00207f17ed:0xbbdd47eedbab7c1!2m2!1d100.6309608!2d13.6474556!1m5!1m1!1s0x311d5f84c89f1667:0x21db900effe6974c!2m2!1d100.6301346!2d13.6465309?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D";
const MAP_CENTER = { lat: 13.6474556, lng: 100.6309608 };
const LINE_ID = "0888137777";
const LINE_URL = `https://line.me/ti/p/~${LINE_ID}`;

type IconType = ComponentType<{ className?: string }>;

export default function Home() {
  const [heroImageError, setHeroImageError] = useState(false);
  const [heroImageNonce, setHeroImageNonce] = useState(() => Date.now());

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const aboutServices = useMemo(
    () => [
      { icon: BookOpen, title: "การจัดทำหนังสือและคู่มือ", desc: "หนังสือ/คู่มือที่เรียบเรียงชัดเจน ใช้เป็นแนวทางได้" },
      { icon: FileText, title: "การออกแบบระบบงานเอกสาร", desc: "โครงสร้างเอกสาร/ตัวอย่างเทมเพลตเพื่อการศึกษา" },
      { icon: ShieldCheck, title: "การพัฒนา Workflow การทำงาน", desc: "ขั้นตอนการทำงานและระบบคิดเชิงบริหารที่ทำตามได้" },
      { icon: Users, title: "Business Advisory", desc: "ให้คำปรึกษาเชิงธุรกิจ/การจัดการระบบ (ไม่ใช่ Legal Advisory)" },
    ],
    []
  );

  const productGroups = useMemo(
    () => [
      {
        icon: BookOpen,
        iconBg: "bg-gradient-to-br from-amber-100 to-amber-50",
        title: "หนังสือและคู่มือ (Legal Knowledge Base)",
        subtitle: "Strategic Insights & Operational Frameworks",
        bullets: ["Office Mgmt Concepts", "Case Mgmt System Guide", "Standard Document Guidelines", "Educational Templates"],
      },
      {
        icon: FileText,
        iconBg: "bg-gradient-to-br from-sky-100 to-blue-100",
        title: "E-Book & Digital Toolkit",
        subtitle: "Accelerate Workflows with Ready-to-Use Assets",
        bullets: ["PDF Files", "Sample Templates", "System Checklists", "Example Workflows"],
      },
      {
        icon: Brain,
        iconBg: "bg-gradient-to-br from-violet-100 to-indigo-50",
        title: "ระบบบริหารจัดการ (Business Support System)",
        subtitle: "Streamlined Operations for Peak Performance",
        bullets: ["Document Storage", "Task Tracking", "Client CRM", "Team Management"],
      },
      {
        icon: Briefcase,
        iconBg: "bg-gradient-to-br from-amber-100 to-slate-50",
        title: "Business Advisory",
        subtitle: "Executive Strategy & Growth Consulting",
        bullets: ["Office Structure", "Internal Systems", "Brand Development", "Growth Strategy"],
        note: "Note: Uses ‘Business Advisory’ not ‘Legal Advisory’",
      },
    ],
    []
  );

  const packages = useMemo(
    () => [
      {
        name: "Starter Package",
        subtitle: "เหมาะสำหรับผู้เริ่มต้น",
        icon: FileText,
        items: ["หนังสือ 3 เล่ม", "Template พื้นฐาน", "Checklist ระบบเริ่มต้น"],
        highlight: false,
        tone: "starter" as const,
      },
      {
        name: "Professional Package",
        subtitle: "เหมาะสำหรับผู้ต้องการระบบครบ",
        icon: Briefcase,
        items: ["หนังสือครบชุด", "Template ทั้งระบบ", "Workflow ตัวอย่าง", "ระบบติดตามงาน"],
        highlight: true,
        tone: "pro" as const,
      },
      {
        name: "Enterprise Package",
        subtitle: "เหมาะสำหรับทีมงานขนาดใหญ่",
        icon: Users,
        items: ["ระบบ CRM", "โครงสร้างองค์กรตัวอย่าง", "คำปรึกษาธุรกิจเชิงลึก"],
        highlight: false,
        tone: "enterprise" as const,
      },
    ],
    []
  );

  const whyCards = useMemo(
    () => [
      {
        icon: CheckCircle2,
        title: "ได้มาตรฐาน",
        desc: "ระบบและเครื่องมือช่วยให้องค์กรของคุณดำเนินงานอย่างเป็นระบบ",
        span: 3,
      },
      {
        icon: Clock,
        title: "ลดเวลาเรียนรู้",
        desc: "เครื่องมือและคู่มือพร้อมใช้งาน ช่วยประหยัดเวลาในการเรียนรู้",
        span: 3,
      },
      {
        icon: LayoutGrid,
        title: "โครงสร้างชัดเจน",
        desc: "มีโครงสร้างตามมาตรฐาน และปรับให้เข้ากับธุรกิจของคุณได้",
        span: 2,
      },
      {
        icon: TrendingUp,
        title: "ขยายได้ง่าย",
        desc: "ระบบรองรับการเติบโต เพิ่มเติมตามความต้องการของธุรกิจ",
        span: 2,
      },
      {
        icon: ShieldCheck,
        title: "ถูกกฎหมาย 100%",
        desc: "ทุกขั้นตอนเป็นไปตามแนวทางที่เหมาะสม ให้คุณทำงานได้อย่างมั่นใจ",
        span: 2,
      },
    ],
    []
  );

  const faqs = useMemo(
    () => [
      {
        q: "บริษัทนี้เป็นสำนักงานกฎหมายหรือไม่?",
        a: "ไม่ใช่ บริษัทให้บริการด้านองค์ความรู้และระบบบริหารธุรกิจเท่านั้น",
      },
      {
        q: "สามารถใช้ระบบนี้แทนการว่าความได้หรือไม่?",
        a: "ไม่ได้ ระบบจัดทำเพื่อเป็นแนวทางทั่วไปเพื่อการศึกษา ไม่ถือเป็นคำปรึกษากฎหมายเฉพาะคดี",
      },
    ],
    []
  );

  return (
    <div id="home" className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="container max-w-6xl mx-auto h-16 px-4 flex items-center gap-4">
          <button type="button" onClick={() => scrollTo("home")} className="flex items-center gap-3 min-w-0">
            <Logo size={40} className="flex-shrink-0" />
            <div className="leading-tight text-left hidden sm:block min-w-0">
              <div className="font-extrabold tracking-tight text-slate-900 truncate">บริษัท ดร.เกรียงศักดิ์และเพื่อน</div>
              {/* เอาข้อความอังกฤษออกตามที่ขอ */}
            </div>
          </button>

          <nav className="ml-auto hidden md:flex items-center gap-2 text-sm font-semibold text-slate-700 whitespace-nowrap">
            {[
              { id: "home", label: "หน้าแรก" },
              { id: "about", label: "เกี่ยวกับเรา" },
              { id: "products", label: "ผลิตภัณฑ์" },
              { id: "packages", label: "แพ็กเกจ" },
              { id: "faq", label: "FAQ" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="px-3 py-2 rounded-full hover:bg-slate-100 hover:text-slate-900 transition focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero (แบบเดิมก่อนหน้านี้: ไล่สีน้ำเงิน + 2 คอลัมน์ + wave) */}
      <section className="relative overflow-hidden">
        <div
          className="relative"
          style={{ background: `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY} 65%, #4f46e5 120%)` }}
        >
          <div className="pointer-events-none absolute -top-20 -left-24 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute top-24 right-10 w-36 h-36 rounded-full bg-white/10 blur-xl" />

          <div className="container max-w-6xl mx-auto px-4 py-16 md:py-20">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                  ระบบความรู้กฎหมาย
                  <br />
                  เพื่อการสร้างสำนักงานที่มีมาตรฐาน
                </h1>
                <p className="mt-5 text-white/90 leading-relaxed max-w-xl">
                  แหล่งรวมหนังสือ คู่มือ และระบบบริหารจัดการ สำหรับผู้ประกอบการและผู้ปฏิบัติงานด้านกฎหมาย
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="rounded-xl font-semibold px-6 py-6"
                    style={{ backgroundColor: "#ffffff" }}
                    onClick={() => scrollTo("products")}
                  >
                    <span className="text-slate-900">ดูหนังสือทั้งหมด</span>
                    <ArrowRight className="w-4 h-4 ml-2 text-slate-900" />
                  </Button>
                  <button
                    type="button"
                    onClick={() => scrollTo("packages")}
                    className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border border-white/30 text-white hover:bg-white/10 transition"
                  >
                    ดูแพ็กเกจระบบงาน
                  </button>
                </div>
              </div>

              {/* Hero image */}
              <div className="relative">
                <div className="absolute -inset-6 bg-white/10 blur-2xl rounded-full" />
                <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                  <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.18),transparent_55%),linear-gradient(135deg,rgba(255,255,255,0.10),rgba(0,0,0,0.10))]">
                    {!heroImageError ? (
                      <img
                        src={`/office.png?v=${heroImageNonce}`}
                        alt="ภาพสำนักงาน บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด"
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="eager"
                        onError={() => setHeroImageError(true)}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center px-6 text-white/85 text-sm">
                          ยังไม่พบไฟล์รูป <span className="font-semibold">office.png</span>
                          <div className="text-white/70 text-xs mt-1">วางไฟล์ที่ `client/public/office.png`</div>
                          <button
                            type="button"
                            className="mt-4 inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 px-4 py-2 text-xs font-semibold text-white transition"
                            onClick={() => {
                              setHeroImageNonce(Date.now());
                              setHeroImageError(false);
                            }}
                          >
                            ลองโหลดรูปอีกครั้ง
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/35 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Wave */}
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,96L48,101.3C96,107,192,117,288,122.7C384,128,480,128,576,117.3C672,107,768,85,864,74.7C960,64,1056,64,1152,74.7C1248,85,1344,107,1392,117.3L1440,128L1440,160L1392,160C1344,160,1248,160,1152,160C1056,160,960,160,864,160C768,160,672,160,576,160C480,160,384,160,288,160C192,160,96,160,48,160L0,160Z"
            />
          </svg>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-16 md:py-20 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
        {/* subtle wave background like screenshot */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="absolute -right-28 top-16 w-[720px] opacity-70" viewBox="0 0 720 420" fill="none">
            <path
              d="M60,220 C150,150 250,160 330,210 C420,265 520,260 660,190 L720,160 L720,420 L0,420 L0,260 C18,250 38,238 60,220 Z"
              fill="rgba(59,130,246,0.10)"
            />
            <path
              d="M90,250 C190,180 290,195 360,240 C440,292 545,292 680,228 L720,205 L720,420 L0,420 L0,292 C28,280 58,267 90,250 Z"
              fill="rgba(99,102,241,0.08)"
            />
          </svg>
        </div>

        <div className="container max-w-6xl mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Left: headline + important note + video */}
            <div className="rounded-3xl bg-white border border-slate-200 p-7 md:p-8 shadow-[0_18px_55px_rgba(2,6,23,0.10)]">
              <div className="font-extrabold text-slate-900 text-2xl md:text-3xl">เราไม่ใช่สำนักงานกฎหมาย</div>
              <p className="mt-4 text-slate-600 leading-relaxed">
                บริษัทของเรามุ่งเน้นการพัฒนาองค์ความรู้ ระบบการจัดการ และเครื่องมือสนับสนุนทางธุรกิจ สำหรับผู้ประกอบวิชาชีพและผู้สนใจกฎหมาย
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm text-slate-700 leading-relaxed">
                <div className="font-bold text-slate-900 mb-2">ข้อควรสำคัญ (ต้องมีเสมอ)</div>
                <div>เนื้อหาทั้งหมดจัดทำเพื่อการศึกษา และเป็นแนวทางทั่วไป</div>
                <div>ไม่ถือเป็นคำปรึกษาทางกฎหมาย และไม่แทนการประกอบวิชาชีพทนายความ</div>
              </div>

              <div className="mt-6 rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-[0_14px_40px_rgba(2,6,23,0.10)]">
                <div className="relative aspect-video bg-slate-100">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube-nocookie.com/embed/94TxIG9hDE0?rel=0&modestbranding=1"
                    title="วิดีโอแนะนำ"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>

            {/* Right: title + 2x2 service cards */}
            <div className="pt-1">
              <p className="text-sm font-semibold" style={{ color: PRIMARY }}>
                เกี่ยวกับเรา
              </p>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                เราช่วยคุณ “สร้างมาตรฐาน” ด้วย
                <br />
                ความรู้และระบบ
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">เราให้บริการในด้าน</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {aboutServices.map((s, i) => {
                  const Icon = s.icon as IconType;
                  return (
                    <div
                      key={i}
                      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_16px_45px_rgba(2,6,23,0.08)]"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#0b2a66] shadow-sm flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="mt-4 font-bold text-slate-900">{s.title}</div>
                      <div className="mt-1 text-sm text-slate-600 leading-relaxed">{s.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="relative py-16 md:py-20 bg-gradient-to-b from-slate-50 via-slate-50 to-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[44rem] rounded-full bg-blue-200/25 blur-3xl" />
          <div className="absolute -bottom-28 right-[-8rem] h-80 w-80 rounded-full bg-indigo-200/25 blur-3xl" />
        </div>

        <div className="container max-w-6xl mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-8">
            {productGroups.map((g, i) => {
              const Icon = g.icon as IconType;
              return (
                <div
                  key={i}
                  className="relative rounded-3xl bg-white border border-slate-200 shadow-[0_18px_50px_rgba(2,6,23,0.10)] p-7 md:p-8 overflow-hidden"
                >
                  {/* soft wave inside card (like screenshot) */}
                  <svg
                    className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-60"
                    viewBox="0 0 800 220"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,130 C120,110 200,200 320,180 C440,160 520,90 650,110 C710,120 760,150 800,165 L800,220 L0,220 Z"
                      fill="rgba(59,130,246,0.10)"
                    />
                    <path
                      d="M0,150 C110,130 210,210 330,190 C450,170 530,110 650,125 C710,135 760,160 800,178 L800,220 L0,220 Z"
                      fill="rgba(99,102,241,0.08)"
                    />
                  </svg>

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center ${g.iconBg}`}
                    >
                      <Icon className="w-7 h-7 text-slate-800" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xl md:text-2xl font-extrabold text-slate-900 leading-snug">{g.title}</div>
                      <div className="mt-2 text-slate-600">{g.subtitle}</div>
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-2 text-slate-800 relative">
                    {g.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <span className="mt-2 h-2 w-2 rounded-full flex-shrink-0 bg-blue-700/80" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {"note" in g && g.note && <div className="mt-5 text-sm text-slate-500 relative">{g.note}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="relative py-16 md:py-20 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
        {/* soft background wave/blob like screenshot */}
        <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-slate-200/50 blur-3xl" />

        <div className="container max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-wide" style={{ color: PRIMARY }}>
              แพ็กเกจ
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">แพ็กเกจบริการ</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {packages.map((p, i) => {
              const Icon = p.icon as IconType;
              const toneClass =
                p.tone === "enterprise"
                  ? "border-blue-200 bg-gradient-to-br from-blue-50 to-blue-200/60"
                  : p.highlight
                    ? "border-blue-200 bg-white"
                    : "border-slate-200 bg-white";

              return (
                <div
                  key={i}
                  className={`relative rounded-3xl border shadow-[0_18px_45px_rgba(2,6,23,0.08)] ${toneClass} overflow-hidden`}
                >
                  {/* subtle top texture */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.16),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(99,102,241,0.14),transparent_50%)]" />

                  <div className={`relative p-7 ${p.highlight ? "md:pt-8" : ""}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/70 border border-slate-200 shadow-sm flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-800" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xl font-extrabold text-slate-900">{p.name}</div>
                      <div className="mt-1 text-sm text-slate-600">{p.subtitle}</div>
                      </div>
                    </div>

                    <div className="mt-6 h-px bg-slate-200/70" />

                    <ul className="mt-5 grid gap-3 text-slate-700">
                      {p.items.map((it, idx) => (
                        <li key={idx} className="flex gap-3 items-start">
                          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-blue-800" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className={`mt-7 w-full rounded-full px-5 py-3 font-semibold text-white shadow-sm inline-flex items-center justify-center gap-2 ${
                        p.highlight ? "bg-[#0b2a66]" : "bg-[#0b2a66]"
                      } hover:opacity-95 transition`}
                      onClick={() => scrollTo("faq")}
                    >
                      ดูรายละเอียด / ถามเพิ่มเติม
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why" className="relative py-16 md:py-20 bg-gradient-to-b from-slate-50 via-slate-50 to-white overflow-hidden">
        {/* soft wave background */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="absolute right-[-120px] top-6 w-[760px] opacity-70" viewBox="0 0 760 420" fill="none">
            <path
              d="M70,210 C170,145 270,155 350,205 C450,270 560,260 690,190 L760,150 L760,420 L0,420 L0,255 C20,245 43,230 70,210 Z"
              fill="rgba(59,130,246,0.10)"
            />
            <path
              d="M90,245 C200,175 305,190 375,238 C460,296 575,292 705,232 L760,205 L760,420 L0,420 L0,292 C28,280 58,265 90,245 Z"
              fill="rgba(99,102,241,0.08)"
            />
          </svg>
        </div>

        <div className="container max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-wide" style={{ color: PRIMARY }}>
              เหตุผลที่เลือกเรา
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">ทำไมต้องเลือกเรา</h2>
            <p className="mt-3 text-slate-600 max-w-3xl mx-auto">
              เหตุผลหลักที่ทำให้เราคือตัวเลือกที่ดีที่สุดสำหรับผู้ประกอบการ ไม่ว่าจะเป็นร้านค้า
              หรือองค์กรขนาดเล็กถึงขนาดใหญ่
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-6">
            {whyCards.map((c, i) => {
              const Icon = c.icon as IconType;
              const spanClass = c.span === 3 ? "md:col-span-3" : "md:col-span-2";
              return (
                <div
                  key={i}
                  className={`rounded-3xl bg-white/90 border border-slate-200 shadow-[0_18px_50px_rgba(2,6,23,0.10)] p-6 flex gap-4 items-start ${spanClass}`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-blue-800" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-slate-900">{c.title}</div>
                    <div className="mt-1 text-sm text-slate-600 leading-relaxed">{c.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => scrollTo("faq")}
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: PRIMARY_DARK }}
            >
              สอบถามเพิ่มเติม <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-16 md:py-20 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <svg className="absolute right-[-140px] top-12 w-[840px] opacity-70" viewBox="0 0 840 420" fill="none">
            <path
              d="M70,210 C170,145 270,155 350,205 C450,270 560,260 690,190 L840,135 L840,420 L0,420 L0,255 C20,245 43,230 70,210 Z"
              fill="rgba(59,130,246,0.10)"
            />
            <path
              d="M100,245 C210,175 315,190 385,238 C470,296 585,292 715,232 L840,190 L840,420 L0,420 L0,292 C28,280 60,265 100,245 Z"
              fill="rgba(99,102,241,0.08)"
            />
          </svg>
        </div>

        <div className="container max-w-6xl mx-auto px-4 relative">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-wide" style={{ color: PRIMARY }}>
              สถานที่พบบ่อย
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900">คำถามที่พบบ่อย</h2>
          </div>

          <div className="max-w-3xl mx-auto grid gap-4">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-slate-200 bg-white/85 backdrop-blur shadow-[0_14px_40px_rgba(2,6,23,0.08)]"
              >
                <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-blue-800" />
                    </div>
                    <div className="font-bold text-slate-900 truncate">{f.q}</div>
                  </div>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-5 text-slate-700 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="tel:0816116174"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: "#0b2a66" }}
            >
              <Phone className="w-4 h-4" /> โทรสอบถาม 081-611-6174
            </a>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: "#06c755" }}
              aria-label="ติดต่อผ่านไลน์"
            >
              <LineIcon className="w-5 h-5" /> แอดไลน์ {LINE_ID}
            </a>
          </div>
        </div>
      </section>

      {/* Map (GPS) - keep only the map, no heading text */}
      <section id="map" className="py-10 md:py-12 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="max-w-5xl mx-auto rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-[0_18px_50px_rgba(2,6,23,0.10)]">
            <div className="relative h-[300px] md:h-[360px] bg-slate-100">
              <LeafletLogoMap
                className="absolute inset-0 h-full w-full"
                center={MAP_CENTER}
                zoom={17}
                openUrl={MAP_OPEN_URL}
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

