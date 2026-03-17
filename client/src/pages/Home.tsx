import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import LeafletLogoMap from "@/components/LeafletLogoMap";
import LineIcon from "@/components/LineIcon";
import SiteFooter from "@/components/SiteFooter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  LayoutGrid,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";

/** รายละเอียดเต็มของหนังสือ (แสดงในโมดัลเมื่อกดที่การ์ด) */
type BookDetail = {
  subtitle?: string;
  description?: string;
  format?: string;
  printEdition?: string;
  yearRevised?: string;
  author?: string;
  category?: string;
  contents?: string[];
  topics?: string[];
  forWho?: string[];
  highlights?: string[];
};

const PRIMARY = "#1e40af"; // blue-800
const PRIMARY_DARK = "#1e3a8a"; // blue-900
const MAP_OPEN_URL =
  "https://www.google.com/maps/search/?api=1&query=393-395+ถนนสรรพาวุธ+แขวงบางนา+เขตบางนา+กรุงเทพมหานคร+10260";
const MAP_CENTER = { lat: 13.6686, lng: 100.6432 };
const LINE_ID = "0888137777";
const LINE_URL = `https://line.me/ti/p/~${LINE_ID}`;
/** โฟลเดอร์รูปปกหนังสือใน client/public (ถ้าเอาโฟลเดอร์รูปจริงเข้าแล้ว ใช้ชื่อโฟลเดอร์นั้น เช่น "/books" หรือ "/รูปภาพ") */
const BOOK_IMAGES_BASE = "/books";
/** โฟลเดอร์รูปจาก หนังสือกฎหมาย1 สำหรับแถบเลื่อน (มี book-1.jpg ถึง book-16.jpg) */
const MARQUEE_BOOKS_BASE = "/books-manus1";
const MARQUEE_BOOKS_COUNT = 16;

type IconType = ComponentType<{ className?: string }>;

export default function Home() {
  const [heroImageError, setHeroImageError] = useState(false);
  const [heroImageNonce, setHeroImageNonce] = useState(() => Date.now());
  const [bookImageErrors, setBookImageErrors] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBookIndex, setSelectedBookIndex] = useState<number | null>(null);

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

  // ลำดับหนังสือเรียงตามเลขเล่ม (no); รูปใช้จากโฟลเดอร์ รูปหนังสือ ตามลำดับชื่อไฟล์ → book-1.png, book-2.png, ...
  const books = useMemo(() => {
    const list = [
      { title: "แบบอย่างคำถามค้าน คำเบิกความ พยานโจทก์ พยานจำเลย", no: "1", edition: "แก้ไขปรับปรุง พ.ศ.2569 พิมพ์ครั้งที่ 8" },
      { title: "อุทธรณ์ ฎีกา คดีอาญา ภาคปฏิบัติ", no: "2", edition: "พิมพ์ครั้งที่ 5 แก้ไขปรับปรุง พ.ศ.2569" },
      { title: "คำถามค้านและสืบพยานจำเลย คดียาบ้า", no: "3", edition: "พิมพ์ครั้งที่ 9 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "แบบอย่างคำเบิกความ พยานโจทก์ พยานจำเลย คดีแพ่ง (ที่ศาลใช้) ภาคปฏิบัติ", no: "4", edition: "" },
      { title: "อุทธรณ์–ฎีกา คดียาเสพติด (ทรีอินวัน) ภาคปฏิบัติ", no: "5", edition: "พิมพ์ครั้งที่ 5 แก้ไขปรับปรุง พ.ศ. 2569" },
      { title: "ข้อผิดพลาดของนักกฎหมาย ทนายความ และวิธีแก้ไข", no: "6", edition: "พิมพ์ครั้งที่ 6 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "คดีที่ดิน ภาคปฏิบัติ (ทรีอินวัน)", no: "7", edition: "พิมพ์ครั้งที่ 5 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "คดีเช็ค อาญา-แพ่ง ภาคปฏิบัติ", no: "11", edition: "พิมพ์ครั้งที่ 5 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "แถลงการณ์ปิดคดีแพ่ง (ภาคปฏิบัติ)", no: "12", edition: "พิมพ์ครั้งที่ 3 แก้ไขปี พ.ศ.2569" },
      { title: "ตำราว่าความ และการสอบใบอนุญาตทนายความ", no: "13", edition: "พิมพ์ครั้งที่ 6 แก้ไขปรับปรุง พ.ศ. 2569" },
      { title: "คดีอาญาที่ศาลยกฟ้อง", no: "14", edition: "พิมพ์ครั้งที่ 6 แก้ไขปรับปรุง พ.ศ. 2569" },
      { title: "แถลงการณ์ปิดคดีอาญา (ภาคปฏิบัติ)", no: "15", edition: "พิมพ์ครั้งที่ 3 แก้ไขปี พ.ศ.2569" },
      { title: "คดีขับไล่ ภาคปฏิบัติ (ทรีอินวัน)", no: "20", edition: "พิมพ์ครั้งที่ 5 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "แถลงการณ์ปิดคดียาเสพติด (ภาคปฏิบัติ)", no: "21", edition: "พิมพ์ครั้งที่ 3 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "แบบอย่างคำเบิกความ พยานโจทก์ พยานจำเลย คดีอาญา (ที่ศาลใช้) ภาคปฏิบัติ", no: "22", edition: "" },
      { title: "พื้นฐานทนายความรุ่นใหม่", no: "23", edition: "พิมพ์ครั้งที่ 7 แก้ไขเพิ่มเติม พ.ศ. 2569" },
      { title: "อุทธรณ์ ฎีกา คดีแพ่ง ภาคปฏิบัติ", no: "24", edition: "พิมพ์ครั้งที่ 5 แก้ไขปรับปรุง พ.ศ. 2569" },
    ];
    return list.sort((a, b) => Number(a.no) - Number(b.no));
  }, []);

  /** รายละเอียดเต็มของแต่ละเล่ม (no -> detail) — เล่มที่ไม่มีจะแสดงเฉพาะข้อมูลพื้นฐาน */
  const bookDetailsByNo: Record<string, BookDetail> = useMemo(
    () => ({
      "1": {
        subtitle: "หนังสือลำดับที่ 2",
        description:
          "คู่มือสำคัญสำหรับผู้ฝึกว่าความและผู้เตรียมสอบ เน้น ตัวอย่างจริง ใช้ได้จริงในศาล ครอบคลุมทั้งคดีอาญาและคดีแพ่ง",
        printEdition: "8",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "เทคนิคการถามพยาน / วิธีพิจารณาความ / ทักษะว่าความ",
        contents: [
          "ตัวอย่างคำถามค้าน พยานโจทก์ – พยานจำเลย ในคดีอาญา",
          "ตัวอย่างคำถามค้าน พยานโจทก์ – พยานจำเลย ในคดีแพ่ง",
          "ตัวอย่างคำเบิกความ พยานโจทก์ – พยานจำเลย ในคดีอาญา",
          "ตัวอย่างคำเบิกความ พยานโจทก์ – พยานจำเลย ในคดีแพ่ง",
        ],
        forWho: [
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต / ผู้ช่วยผู้พิพากษา / อัยการ",
          "ทนายความฝึกหัดและทนายความรุ่นใหม่",
          "ผู้ต้องการพัฒนาทักษะ \"การถามค้าน\" อย่างเป็นระบบ",
        ],
        highlights: [
          "รวมโครงสร้างคำถามที่ใช้จริงในศาล",
          "เรียงลำดับเทคนิคการถามอย่างเป็นขั้นตอน",
          "ช่วยให้เข้าใจจังหวะการถาม–ตอบพยาน",
          "ใช้เป็นคู่มือฝึกซ้อมก่อนขึ้นศาลได้ทันที",
        ],
      },
      "3": {
        subtitle: "หนังสืออันดับที่ 4 – หนึ่งในชุดหนังสือกฎหมายทรีอินวัน",
        description:
          "คู่มือเฉพาะทางสำหรับคดียาเสพติด เน้นแนวทางการถามค้านและการสืบพยานฝ่ายจำเลย พร้อมตัวอย่างคำร้องและประเด็นต่อสู้คดีอย่างเป็นระบบ",
        printEdition: "9",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดียาเสพติด / เทคนิคถามค้าน / วิธีพิจารณาความอาญา",
        contents: [
          "ตัวอย่างคำถามค้าน และคำเบิกความพยานโจทก์",
          "แนวทางสืบพยานจำเลยในคดียาเสพติด",
          "คำร้องขอลดโทษ และคำร้องขอรอการลงโทษ",
          "ตัวอย่างคำร้องขอปล่อยตัวชั่วคราว",
          "คำร้องอุทธรณ์คำสั่งไม่ให้ปล่อยตัวชั่วคราว",
          "แนวทางคำร้อง–คำให้การในคดียาบ้า",
        ],
        forWho: [
          "ทนายความสายคดีอาญา",
          "ผู้ฝึกงานทนาย",
          "นักศึกษานิติศาสตร์ที่สนใจคดีอาญา",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "เน้นประเด็นพิสูจน์และแนวถามค้านเชิงกลยุทธ์",
          "รวมตัวอย่างเอกสารที่ใช้จริงในคดี",
          "อัปเดตกฎหมายล่าสุดเกี่ยวกับยาเสพติด",
          "ใช้เป็นคู่มือเตรียมสืบพยานก่อนขึ้นศาลได้ทันที",
        ],
      },
      "6": {
        subtitle: "หนังสืออันดับที่ 3",
        description:
          "คู่มือสำคัญที่รวบรวม \"ข้อผิดพลาดที่พบบ่อยในทางปฏิบัติ\" พร้อมแนวทางแก้ไขอย่างถูกต้องตามกฎหมาย เหมาะสำหรับนักกฎหมายและทนายความที่ต้องการลดความเสี่ยงในงานคดี",
        printEdition: "6",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "เทคนิคปฏิบัติงานทนาย / วิธีพิจารณาความ / งานเอกสารศาล",
        contents: [
          "ข้อผิดพลาดและคำร้องแก้ไขข้อผิดพลาดในคดีต่าง ๆ",
          "คำร้องขอตั้งผู้จัดการมรดก พร้อมคำเบิกความและคำถามค้าน",
          "คำร้องขอให้ศาลมีคำสั่งให้เป็นคนไร้ความสามารถ / แต่งตั้งผู้อนุบาล",
          "คำร้องขอคืนค่าธรรมเนียมศาล พร้อมแนวคำเบิกความ",
          "คำร้องขอพิจารณาคดีใหม่",
          "คำร้องขออนุญาตยื่นคำให้การล่าช้า",
          "คำร้องขอเพิกถอนการขายทอดตลาด",
          "คำร้องขอคืนทรัพย์ / คำร้องอุทธรณ์ พร้อมแนวคำเบิกความ",
        ],
        forWho: [
          "ทนายความรุ่นใหม่–รุ่นกลาง",
          "ผู้ฝึกงานสำนักงานกฎหมาย",
          "นักศึกษานิติศาสตร์ที่ต้องการเข้าใจงานภาคปฏิบัติ",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "ชี้ \"จุดพลาด\" ที่เกิดขึ้นจริงในงานคดี",
          "มีตัวอย่างคำร้องและแนวแก้ไขอย่างเป็นขั้นตอน",
          "ช่วยลดความเสี่ยงในการทำงานหน้าศาล",
          "ใช้เป็นคู่มือเช็กงานก่อนยื่นศาลได้",
        ],
      },
      "4": {
        subtitle: "หนังสือลำดับที่ 24",
        description:
          "คู่มือเฉพาะทางสำหรับคดีแพ่ง เน้น \"ตัวอย่างคำเบิกความที่ศาลใช้จริง\" ทั้งฝ่ายโจทก์และจำเลย เหมาะสำหรับผู้ต้องการฝึกสืบพยานอย่างมืออาชีพ",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีแพ่ง / การสืบพยาน / ภาคปฏิบัติ",
        contents: [
          "คำเบิกความพยานโจทก์คดีแพ่ง (แบบเต็ม)",
          "คำเบิกความที่ศาลใช้พยานโจทก์คดีแพ่ง",
          "คำเบิกความพยานจำเลยคดีแพ่ง (แบบเต็ม)",
          "คำเบิกความที่ศาลใช้พยานจำเลยคดีแพ่ง",
        ],
        forWho: [
          "ทนายความสายคดีแพ่ง",
          "ผู้ฝึกงานสำนักงานกฎหมาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมตัวอย่างคำเบิกความในรูปแบบที่ใช้จริงในศาล",
          "ช่วยให้เข้าใจโครงสร้างและลำดับการสืบพยาน",
          "ใช้ฝึกเตรียมพยานก่อนขึ้นศาลได้ทันที",
          "เหมาะทั้งอ่านสอบและใช้งานภาคสนาม",
        ],
      },
      "5": {
        subtitle: "หนังสือลำดับที่ 12",
        description:
          "คู่มือเฉพาะทางสำหรับการทำอุทธรณ์และฎีกาในคดียาเสพติด รวมแนวทางเขียนคำร้องและตัวอย่างจริง ใช้ได้ทั้งในการทำงานและการเตรียมสอบ",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดียาเสพติด / อุทธรณ์ / ฎีกา / คดีอาญา",
        contents: [
          "ตัวอย่างอุทธรณ์คดียาเสพติด",
          "ตัวอย่างแก้อุทธรณ์คดียาเสพติด",
          "ตัวอย่างฎีกาคดียาเสพติด",
          "ตัวอย่างแก้ฎีกาคดียาเสพติด",
          "คำร้องที่เกี่ยวข้องกับอุทธรณ์–ฎีกา",
          "อุทธรณ์ตามมาตรา 100/2 (กรณีรับสารภาพ)",
          "แนวขอลดโทษ / ขอรอการลงอาญา",
        ],
        forWho: [
          "ทนายความสายคดีอาญา–ยาเสพติด",
          "ผู้ฝึกงานสำนักงานกฎหมาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมแนวเขียนอุทธรณ์–ฎีกาแบบภาคปฏิบัติ",
          "มีตัวอย่างเอกสารที่นำไปปรับใช้ได้ทันที",
          "เน้นประเด็นกฎหมายสำคัญในคดียาเสพติด",
          "อัปเดตตามแนวคำพิพากษาและกฎหมายล่าสุด",
        ],
      },
      "12": {
        subtitle: "หนังสืออันดับที่ 21",
        description:
          "คู่มือภาคปฏิบัติสำหรับการเขียน \"คำแถลงการณ์ปิดคดีแพ่ง\" อย่างเป็นระบบ พร้อมตัวอย่างครอบคลุมหลายประเภทคดี เหมาะสำหรับทนายความและผู้เตรียมสอบ",
        printEdition: "3",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีแพ่ง / เทคนิคว่าความ / ภาคปฏิบัติ",
        contents: [
          "หลักการเขียนแถลงการณ์ปิดคดีแพ่ง",
          "โครงสร้างการสรุปข้อเท็จจริงและข้อกฎหมาย",
          "ตัวอย่างคำแถลงปิดคดี (ฝ่ายโจทก์–จำเลย)",
          "ครอบคลุมคดี เช่น คดีกู้ยืมเงิน คดีจำนอง คดีละเมิด คดีบัตรเครดิต คดีซื้อขาย คดีเช่าซื้อ–เช่าทรัพย์ คดีที่ดิน (ขับไล่, ครอบครองปรปักษ์, ภารจำยอม) คดีเช็ค–ตั๋วเงิน (แพ่ง) คดีผิดสัญญา และคดีแพ่งทั่วไปอื่น ๆ",
        ],
        forWho: [
          "ทนายความสายคดีแพ่ง",
          "ผู้ฝึกงานสำนักงานกฎหมาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมตัวอย่างแถลงปิดคดีหลายประเภทคดี",
          "ช่วยจัดระบบการสรุปประเด็นชี้ขาด",
          "ใช้เป็นแนวทางฝึกเรียบเรียงข้อเท็จจริง–ข้อกฎหมาย",
          "อัปเดตแนวปฏิบัติและคำพิพากษาล่าสุด",
        ],
      },
      "2": {
        subtitle: "THREE IN ONE (ทรีอินวัน)",
        description:
          "หนังสือกฎหมายที่รวบรวม หลักการ + ตัวอย่างจริง + แนวข้อสอบเนติบัณฑิต ไว้ในเล่มเดียว เหมาะสำหรับนักศึกษา นิติกร ทนายความ และผู้เตรียมสอบสายกฎหมายโดยเฉพาะ",
        format: "THREE IN ONE (ทรีอินวัน)",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "กฎหมายวิธีพิจารณาความอาญา / การเขียนอุทธรณ์–ฎีกา",
        contents: [
          "ONE (1) คำอธิบายหลักกฎหมายเกี่ยวกับอุทธรณ์–ฎีกา คดีอาญา",
          "TWO (2) ตัวอย่างอุทธรณ์–ฎีกา คดีอาญา ภาคปฏิบัติจริง",
          "THREE (3) ตัวบทที่นำออกสอบเนติบัณฑิต",
        ],
        topics: [
          "หลักการเขียนอุทธรณ์–ฎีกา คดีอาญา",
          "ตัวอย่างอุทธรณ์คดีอาญา ขั้นพื้นฐาน",
          "ตัวอย่างแก้อุทธรณ์คดีอาญา ขั้นพื้นฐาน",
          "ตัวอย่างฎีกาคดีอาญา ขั้นพื้นฐาน",
          "ตัวอย่างแก้ฎีกาคดีอาญา ขั้นพื้นฐาน",
          "ตัวอย่างคำร้องเกี่ยวกับอุทธรณ์–ฎีกา",
        ],
        forWho: [
          "นักศึกษาคณะนิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต / ผู้ช่วยผู้พิพากษา / อัยการ",
          "ทนายความและผู้ปฏิบัติงานด้านกฎหมาย",
          "ผู้ต้องการฝึกเขียนคำอุทธรณ์–ฎีกาเชิงปฏิบัติ",
        ],
        highlights: [
          "อธิบายเข้าใจง่าย เป็นระบบ",
          "มีตัวอย่างจริง สามารถนำไปปรับใช้ได้",
          "สรุปประเด็นที่ออกสอบบ่อย",
          "เหมาะทั้งอ่านทบทวนและใช้เป็นคู่มือทำงาน",
        ],
      },
      "7": {
        subtitle: "หนังสือลำดับที่ 14",
        description:
          "คู่มือภาคปฏิบัติด้านคดีที่ดินที่รวบรวม คำฟ้อง–คำให้การ–คำถามค้าน–คำพิพากษา ไว้ครบในเล่มเดียว เหมาะสำหรับผู้ทำงานคดีจริงและผู้เตรียมสอบสายกฎหมาย",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "กฎหมายที่ดิน / คดีแพ่ง / ภาคปฏิบัติ",
        contents: [
          "ตัวอย่างคำฟ้องคดีที่ดิน",
          "ตัวอย่างคำให้การ และคำให้การฟ้องแย้ง",
          "ตัวอย่างคำเบิกความพยานโจทก์–พยานจำเลย",
          "ตัวอย่างคำถามค้านพยาน",
          "มาตราที่น่าจะออกสอบเนติบัณฑิต ภาค 9",
          "ตัวอย่างคำพิพากษาที่โจทก์ชนะคดี / จำเลยชนะคดี",
        ],
        forWho: [
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต ภาค 9",
          "ทนายความ / ผู้ฝึกงานทนาย",
          "ผู้ทำงานเกี่ยวกับข้อพิพาทที่ดินและทรัพย์สิน",
        ],
        highlights: [
          "รวมแบบฟอร์มและตัวอย่างครบกระบวนการคดี",
          "เน้นภาคปฏิบัติ ใช้เป็นแนวทางร่างคำฟ้องได้จริง",
          "อัปเดตกฎหมายล่าสุด",
          "เหมาะทั้งอ่านสอบและใช้งานภาคสนาม",
        ],
      },
      "14": {
        subtitle: "หนังสือลำดับที่ 5",
        description:
          "คู่มือสำคัญสำหรับผู้ทำคดีอาญา รวบรวมแนวทางต่อสู้คดีจนศาลมีคำพิพากษายกฟ้อง พร้อมตัวอย่างคำถามค้าน คำให้การ และคำแถลงเปิดคดี",
        printEdition: "6",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีอาญา / เทคนิคว่าความ / แนวทางต่อสู้คดี",
        contents: [
          "ตัวอย่างคำถามค้านพยานโจทก์และจำเลย (คดีอาญา)",
          "ตัวอย่างคำเบิกความพยานโจทก์และจำเลย",
          "ตัวอย่างคำฟ้องกรณีพนักงานอัยการเป็นโจทก์",
          "ตัวอย่างคำฟ้องกรณีราษฎรเป็นโจทก์",
          "แนวคำให้การปฏิเสธ และคำให้การภาคเสร็จคดีอาญา",
          "แนวคำให้การรับสารภาพ ขอรอการลงโทษ",
          "ตัวอย่างคำแถลงการณ์เปิดคดีอาญา",
          "อุทธรณ์คำสั่งศาลที่ไม่ให้จำเลยประกันตัว",
        ],
        forWho: [
          "ทนายความสายคดีอาญา",
          "ผู้ฝึกงานสำนักงานทนาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "เน้นแนวคิดและกลยุทธ์การต่อสู้คดี",
          "มีตัวอย่างเอกสารที่ใช้จริงในศาล",
          "ช่วยวิเคราะห์จุดอ่อนของพยานฝ่ายโจทก์",
          "เหมาะสำหรับใช้เตรียมสืบพยานก่อนขึ้นศาล",
        ],
      },
      "15": {
        subtitle: "หนังสืออันดับที่ 20",
        description:
          "คู่มือสำคัญสำหรับการเขียน \"คำแถลงการณ์ปิดคดีอาญา\" อย่างมืออาชีพ พร้อมตัวอย่างครอบคลุมหลายฐานความผิด ใช้ได้ทั้งฝ่ายโจทก์และจำเลย",
        printEdition: "3",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีอาญา / เทคนิคว่าความ / ภาคปฏิบัติ",
        contents: [
          "หลักการเขียนแถลงการณ์ปิดคดีอาญา",
          "โครงสร้างการสรุปข้อเท็จจริงและข้อกฎหมาย",
          "ตัวอย่างคำแถลงปิดคดี (ฝ่ายโจทก์–จำเลย)",
          "ครอบคลุมคดี เช่น ฉ้อโกง บุกรุก ยักยอก ลักทรัพย์/รับของโจร ทำร้ายร่างกาย ขับรถโดยประมาทเป็นเหตุให้ผู้อื่นถึงแก่ความตาย ทำให้เสียทรัพย์ หมิ่นประมาท คดีเช็ค และคดีอาญาอื่น ๆ",
        ],
        forWho: [
          "ทนายความสายคดีอาญา",
          "ผู้ฝึกงานสำนักงานทนาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมตัวอย่างแถลงปิดคดีหลายประเภทความผิด",
          "ช่วยจัดระบบความคิดก่อนศาลพิพากษา",
          "ใช้เป็นแนวทางฝึกเรียบเรียงประเด็นชี้ขาด",
          "อัปเดตตามแนวปฏิบัติและคำพิพากษาล่าสุด",
        ],
      },
      "11": {
        subtitle: "หนังสือลำดับที่ 15",
        description:
          "คู่มือเฉพาะทางด้าน \"คดีเช็ค\" ครบทั้งคดีอาญาและคดีแพ่ง พร้อมตัวอย่างคำฟ้อง–คำให้การ–คำถามค้าน ใช้งานได้จริงในศาล",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "กฎหมายตั๋วเงิน / คดีเช็ค / คดีอาญา / คดีแพ่ง",
        contents: [
          "ตัวอย่างคำฟ้องคดีเช็ค (แพ่ง)",
          "ตัวอย่างคำให้การ",
          "ตัวอย่างคำเบิกความพยานโจทก์–พยานจำเลย",
          "ตัวอย่างคำถามค้านพยาน",
          "ตัวอย่างคำฟ้องคดีเช็ค (อาญา)",
          "ตัวอย่างคำเบิกความพยานโจทก์–พยานจำเลย (คดีอาญา)",
          "ตัวอย่างคำถามค้านพยาน (คดีอาญา)",
        ],
        forWho: [
          "ทนายความสายคดีธุรกิจ / การเงิน",
          "ผู้ฝึกงานทนาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมแนวทางทำคดีเช็คครบทั้งแพ่งและอาญา",
          "มีตัวอย่างร่างเอกสารจริง ปรับใช้ได้ทันที",
          "ช่วยเข้าใจขั้นตอนและประเด็นพิสูจน์สำคัญ",
          "อัปเดตกฎหมายล่าสุด",
        ],
      },
      "13": {
        subtitle: "ลำดับที่ 11",
        description:
          "คู่มือสำคัญสำหรับผู้เตรียมสอบใบอนุญาตทนายความ และผู้ต้องการพัฒนาทักษะการว่าความอย่างเป็นระบบ ครบทั้งภาคทฤษฎีและภาคปฏิบัติ",
        printEdition: "6",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "เทคนิคว่าความ / เตรียมสอบใบอนุญาตทนายความ",
        contents: [
          "หลักการและขั้นตอนการว่าความในศาล",
          "แนวข้อสอบและประเด็นสำคัญสำหรับการสอบใบอนุญาตทนายความ",
          "เทคนิคการเรียบเรียงคำฟ้อง คำให้การ และคำแถลง",
          "แนวทางเตรียมตัวสอบภาคทฤษฎีและภาคปฏิบัติ",
          "ประเด็นที่ออกสอบบ่อยและแนวคำตอบ",
        ],
        forWho: [
          "ผู้เตรียมสอบใบอนุญาตทนายความ",
          "นักศึกษานิติศาสตร์",
          "ผู้ฝึกงานสำนักงานทนาย",
          "ผู้ต้องการพัฒนาทักษะการว่าความอย่างมืออาชีพ",
        ],
        highlights: [
          "ครอบคลุมทั้งการทำงานจริงและการสอบ",
          "เรียบเรียงเข้าใจง่าย เป็นลำดับขั้น",
          "ใช้เป็นคู่มืออ่านสอบและคู่มือปฏิบัติงาน",
          "อัปเดตตามแนวปฏิบัติและกฎหมายล่าสุด",
        ],
      },
      "20": {
        subtitle: "หนังสือลำดับที่ 13",
        description:
          "คู่มือเฉพาะทางสำหรับ \"คดีขับไล่\" รวมตัวอย่างคำฟ้อง คำให้การ คำถามค้าน และแนวคำพิพากษา เหมาะสำหรับงานคดีที่ดินและอสังหาริมทรัพย์",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีแพ่ง / คดีขับไล่ / กฎหมายที่ดินและเช่า",
        contents: [
          "ตัวอย่างคำฟ้องคดีขับไล่",
          "ตัวอย่างคำให้การ และคำให้การฟ้องแย้ง",
          "ตัวอย่างคำเบิกความพยานโจทก์–พยานจำเลย",
          "ตัวอย่างคำถามค้านพยาน",
          "มาตราที่น่าจะออกสอบเนติบัณฑิต ภาค 1",
          "ตัวอย่างคำพิพากษาที่โจทก์ชนะคดี / จำเลยชนะคดี",
        ],
        forWho: [
          "ทนายความสายคดีที่ดิน–อสังหาริมทรัพย์",
          "ผู้ทำงานด้านข้อพิพาทการเช่า",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมแบบฟอร์มและตัวอย่างครบทุกขั้นตอนคดี",
          "ใช้เป็นแนวทางร่างคำฟ้องและเตรียมสืบพยานได้จริง",
          "อัปเดตกฎหมายและแนวคำพิพากษาล่าสุด",
          "เหมาะทั้งอ่านสอบและใช้งานภาคสนาม",
        ],
      },
      "21": {
        subtitle: "หนังสืออันดับที่ 22",
        description:
          "คู่มือเฉพาะทางสำหรับคดียาเสพติด เน้น \"หลักการเขียนคำแถลงปิดคดี\" อย่างเป็นระบบ พร้อมตัวอย่างทั้งฝ่ายโจทก์และจำเลย ใช้ได้จริงในศาล",
        printEdition: "3",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดียาเสพติด / คดีอาญา / เทคนิคว่าความ",
        contents: [
          "หลักการเขียนคำแถลงการณ์ปิดคดียาเสพติด",
          "โครงสร้างการเรียบเรียงประเด็นข้อกฎหมายและข้อเท็จจริง",
          "ตัวอย่างคำแถลงปิดคดีฝ่ายโจทก์",
          "ตัวอย่างคำแถลงปิดคดีฝ่ายจำเลย",
          "แนววิเคราะห์พยานหลักฐานและน้ำหนักพยาน",
        ],
        forWho: [
          "ทนายความสายคดีอาญา–ยาเสพติด",
          "ผู้ฝึกงานสำนักงานทนาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "เจาะลึกการสรุปสำนวนก่อนศาลพิพากษา",
          "มีตัวอย่างที่นำไปปรับใช้ได้ทันที",
          "ช่วยวางกลยุทธ์การเรียบเรียงข้อเท็จจริงและข้อกฎหมาย",
          "อัปเดตตามแนวคำพิพากษาและกฎหมายล่าสุด",
        ],
      },
      "22": {
        subtitle: "หนังสือลำดับที่ 23",
        description:
          "คู่มือภาคปฏิบัติสำหรับคดีอาญา รวม \"แบบอย่างคำเบิกความที่ศาลใช้จริง\" ทั้งฝ่ายโจทก์และจำเลย เหมาะสำหรับผู้ต้องการพัฒนาทักษะการสืบพยานอย่างมืออาชีพ",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีอาญา / การสืบพยาน / เทคนิคว่าความ",
        contents: [
          "คำเบิกความพยานโจทก์คดีอาญา (แบบเต็ม)",
          "คำเบิกความที่ศาลใช้พยานโจทก์คดีอาญา",
          "คำเบิกความพยานจำเลยคดีอาญา (แบบเต็ม)",
          "คำเบิกความที่ศาลใช้พยานจำเลยคดีอาญา",
        ],
        forWho: [
          "ทนายความสายคดีอาญา",
          "ผู้ฝึกงานสำนักงานทนาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมรูปแบบคำเบิกความที่ใช้จริงในศาล",
          "ช่วยให้เข้าใจโครงสร้างการสืบพยานอย่างเป็นระบบ",
          "ใช้ฝึกซ้อมก่อนขึ้นศาลได้ทันที",
          "เหมาะทั้งอ่านสอบและใช้งานภาคสนาม",
        ],
      },
      "23": {
        subtitle: "หนังสือลำดับที่ 1",
        description:
          "คู่มือเริ่มต้นสำหรับผู้ที่กำลังก้าวเข้าสู่วิชาชีพทนายความ รวบรวม \"พื้นฐานสำคัญที่ต้องรู้\" พร้อมตัวอย่างคำฟ้อง–คำให้การ ใช้งานได้จริง",
        printEdition: "7",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คู่มือทนายความ / คดีแพ่ง / คดีอาญา",
        contents: [
          "พื้นฐานคดีแพ่ง คดีอาญา ทำอย่างไร",
          "ตัวอย่างคำฟ้องคดีแพ่ง–คดีอาญา (ขั้นพื้นฐาน)",
          "ตัวอย่างคำฟ้องคดีผู้บริโภค",
          "ตัวอย่างคำร้องขอเป็นโจทก์ร่วมกับพนักงานอัยการ",
          "พื้นฐานคำให้การ คดีแพ่ง–คดีอาญา ทำอย่างไร",
          "ตัวอย่างคำให้การคดีแพ่ง (ขั้นพื้นฐาน)",
        ],
        forWho: [
          "นักศึกษานิติศาสตร์ปีต้น–ปีปลาย",
          "ผู้สอบใบอนุญาตทนายความ",
          "ทนายความฝึกหัด",
          "ผู้เริ่มทำงานด้านกฎหมายและงานสำนักงานทนาย",
        ],
        highlights: [
          "ปูพื้นฐานตั้งแต่ขั้นตอนแรกของการทำคดี",
          "มีตัวอย่างร่างเอกสารให้ศึกษาและปรับใช้",
          "เข้าใจง่าย เหมาะสำหรับผู้เริ่มต้น",
          "ใช้เป็นคู่มือประจำโต๊ะทำงานได้",
        ],
      },
      "24": {
        subtitle: "หนังสืออันดับที่ 7 (THREE IN ONE)",
        description:
          "คู่มือครบวงจรสำหรับการทำ \"อุทธรณ์–ฎีกา คดีแพ่ง\" รวมคำอธิบาย ตัวอย่างภาคปฏิบัติ และตัวบทที่ออกสอบในเล่มเดียว",
        format: "THREE IN ONE (3 ส่วนในเล่มเดียว)",
        printEdition: "5",
        yearRevised: "พ.ศ. 2569",
        author: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี (อาจารย์, ทนายความ)",
        category: "คดีแพ่ง / อุทธรณ์ / ฎีกา / เทคนิคว่าความ",
        contents: [
          "ONE (1) คำอธิบายหลักกฎหมายเกี่ยวกับอุทธรณ์–ฎีกา คดีแพ่ง",
          "TWO (2) ตัวอย่างอุทธรณ์–ฎีกา คดีแพ่ง ภาคปฏิบัติ",
          "THREE (3) ตัวบทที่นำออกสอบเนติบัณฑิต",
        ],
        topics: [
          "หลักการเขียนอุทธรณ์–ฎีกา คดีแพ่ง",
          "ตัวอย่างอุทธรณ์คดีแพ่ง (ขั้นพื้นฐาน)",
          "ตัวอย่างแก้อุทธรณ์คดีแพ่ง",
          "ตัวอย่างฎีกาคดีแพ่ง",
          "ตัวอย่างแก้ฎีกาคดีแพ่ง",
          "ตัวอย่างคำร้องที่เกี่ยวข้องกับอุทธรณ์–ฎีกา",
        ],
        forWho: [
          "ทนายความสายคดีแพ่ง",
          "ผู้ฝึกงานสำนักงานกฎหมาย",
          "นักศึกษานิติศาสตร์",
          "ผู้เตรียมสอบเนติบัณฑิต",
        ],
        highlights: [
          "รวมหลักกฎหมายและตัวอย่างภาคปฏิบัติในเล่มเดียว",
          "ใช้เป็นแนวทางร่างอุทธรณ์–ฎีกาได้จริง",
          "ช่วยจัดระบบประเด็นข้อกฎหมายอย่างเป็นขั้นตอน",
          "อัปเดตกฎหมายและแนวคำพิพากษาล่าสุด",
        ],
      },
    }),
    []
  );

  const navLinks = [
    { id: "home", label: "หน้าแรก" },
    { id: "products", label: "สินค้า" },
    { id: "books", label: "หนังสือ" },
    { id: "packages", label: "แพ็กเกจ" },
    { id: "about", label: "บริการ" },
    { id: "faq", label: "ช่วยเหลือ" },
    { id: "faq", label: "ติดต่อเรา" },
  ];

  const categoryItems = [
    { icon: BookOpen, label: "หนังสือและคู่มือ", id: "products" },
    { icon: FileText, label: "E-Book & Template", id: "products" },
    { icon: Brain, label: "ระบบบริหารจัดการ", id: "packages" },
    { icon: Briefcase, label: "Business Advisory", id: "packages" },
  ];

  const handleSearch = () => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      scrollTo("products");
      return;
    }
    const hasBookMatch = books.some(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        (b.edition && b.edition.toLowerCase().includes(q))
    );
    if (hasBookMatch) {
      scrollTo("books");
      return;
    }
    const sectionByKeyword: Record<string, string> = {
      แพ็กเกจ: "packages",
      หนังสือ: "books",
      สินค้า: "products",
      บริการ: "about",
      ช่วยเหลือ: "faq",
      ติดต่อ: "faq",
      เกี่ยวกับ: "about",
      faq: "faq",
    };
    for (const [keyword, sectionId] of Object.entries(sectionByKeyword)) {
      if (q.includes(keyword)) {
        scrollTo(sectionId);
        return;
      }
    }
    scrollTo("products");
  };

  const filteredBooksWithIndex = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return books.map((b, i) => ({ book: b, originalIndex: i }));
    return books
      .map((b, i) => ({ book: b, originalIndex: i }))
      .filter(
        ({ book: b }) =>
          b.title.toLowerCase().includes(q) ||
          (b.edition && b.edition.toLowerCase().includes(q))
      );
  }, [books, searchQuery]);

  const selectedBook = selectedBookIndex != null ? books[selectedBookIndex] : null;
  const selectedDetail = selectedBook ? bookDetailsByNo[selectedBook.no] : null;

  return (
    <div id="home" className="min-h-screen bg-white text-slate-900">
      {/* โมดัลรายละเอียดหนังสือ */}
      <Dialog open={selectedBookIndex !== null} onOpenChange={(open) => !open && setSelectedBookIndex(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0 rounded-xl border border-slate-200 shadow-2xl" showCloseButton>
          {selectedBook && (
            <>
              <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200/80 bg-slate-50/50 rounded-t-xl">
                <div className="pr-8">
                  <div className="w-10 h-1 rounded-full mb-4" style={{ backgroundColor: PRIMARY }} aria-hidden />
                  <DialogTitle className="text-xl font-bold text-slate-900 leading-snug tracking-tight">
                    {selectedBook.title}
                  </DialogTitle>
                  {selectedDetail?.subtitle && (
                    <p className="mt-1.5 text-sm font-medium text-slate-500">{selectedDetail.subtitle}</p>
                  )}
                </div>
              </DialogHeader>
              <div className="px-6 py-5 space-y-5 text-sm overflow-y-auto">
                {selectedDetail?.description && (
                  <p className="leading-relaxed text-slate-700 pl-4 border-l-2 border-slate-200 py-1" style={{ borderLeftColor: PRIMARY }}>
                    {selectedDetail.description}
                  </p>
                )}
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
                  <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wide">
                    <Search className="w-4 h-4 opacity-70" style={{ color: PRIMARY }} />
                    รายละเอียดหนังสือ
                  </h4>
                  <dl className="grid gap-2 text-slate-700">
                    <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">ชื่อหนังสือ</dt><dd>{selectedBook.title}</dd></div>
                    {selectedDetail?.format && <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">รูปแบบ</dt><dd>{selectedDetail.format}</dd></div>}
                    {selectedDetail?.printEdition && <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">พิมพ์ครั้งที่</dt><dd>{selectedDetail.printEdition}</dd></div>}
                    {selectedDetail?.yearRevised && <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">ปีที่แก้ไข</dt><dd>{selectedDetail.yearRevised}</dd></div>}
                    <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">ผู้เขียน</dt><dd>{selectedDetail?.author ?? "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี"}</dd></div>
                    {selectedDetail?.category && <div className="flex gap-2"><dt className="font-medium text-slate-600 min-w-[7rem]">หมวดหมู่</dt><dd>{selectedDetail.category}</dd></div>}
                  </dl>
                </div>
                {selectedDetail?.contents && selectedDetail.contents.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wide">
                      <BookOpen className="w-4 h-4 opacity-70" style={{ color: PRIMARY }} />
                      เนื้อหาภายในเล่ม
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      {selectedDetail.contents.map((c, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedDetail?.topics && selectedDetail.topics.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wide">
                      <FileText className="w-4 h-4 opacity-70" style={{ color: PRIMARY }} />
                      ครอบคลุมหัวข้อสำคัญ
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      {selectedDetail.topics.map((t, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedDetail?.forWho && selectedDetail.forWho.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wide">
                      <Target className="w-4 h-4 opacity-70" style={{ color: PRIMARY }} />
                      เหมาะสำหรับ
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      {selectedDetail.forWho.map((w, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedDetail?.highlights && selectedDetail.highlights.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wide">
                      <Star className="w-4 h-4 opacity-70" style={{ color: PRIMARY }} />
                      จุดเด่นของหนังสือ
                    </h4>
                    <ul className="space-y-2 text-slate-700">
                      {selectedDetail.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {!selectedDetail && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-slate-600">
                    {selectedBook.edition && <p className="font-medium">{selectedBook.edition}</p>}
                    <p className="mt-1">รายละเอียดเพิ่มเติม สอบถามได้ทาง LINE</p>
                  </div>
                )}
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl py-3.5 px-5 font-semibold text-white shadow-lg transition-all hover:opacity-95 hover:shadow-xl active:scale-[0.99] mt-2"
                  style={{ backgroundColor: PRIMARY }}
                >
                  สอบถาม / สั่งซื้อทาง LINE
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Header แบบ SE-ED: แถบบน (น้ำเงิน) + แถบเมนู (น้ำเงินเข้ม) */}
      <header className="sticky top-0 z-50 shadow-md">
        {/* แถบบน: โลโก้ + ค้นหา + ไอคอน */}
        <div className="text-white" style={{ backgroundColor: PRIMARY }}>
          <div className="container max-w-6xl mx-auto px-4 flex items-center gap-4 py-3">
            <button type="button" onClick={() => scrollTo("home")} className="flex items-center gap-2 min-w-0 flex-shrink-0">
              <Logo size={40} className="flex-shrink-0" />
              <span className="font-bold text-white truncate hidden sm:inline">บริษัท ดร.เกรียงศักดิ์และเพื่อน</span>
            </button>
            <div className="flex-1 max-w-2xl mx-4 hidden md:flex">
              <div className="flex w-full rounded-full bg-white overflow-hidden">
                <input
                  type="text"
                  placeholder="ค้นหาสินค้า หนังสือ แพ็กเกจ..."
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  aria-label="ค้นหาสินค้า"
                />
                <button
                  type="button"
                  onClick={handleSearch}
                  className="px-5 py-2.5 text-white shrink-0"
                  style={{ backgroundColor: PRIMARY_DARK }}
                  aria-label="ค้นหา"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <a href="tel:0888137777" className="p-2 rounded-full hover:bg-white/20 text-white transition-colors" aria-label="โทร">
                <Phone className="w-5 h-5" />
              </a>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-white/20 text-white transition-colors flex items-center gap-1" aria-label="LINE">
                <LineIcon className="w-5 h-5" />
                <span className="text-sm font-medium hidden lg:inline">แชท</span>
              </a>
            </div>
          </div>
        </div>
        {/* แถบเมนูแนวนอน (น้ำเงินเข้ม) */}
        <nav className="flex items-center justify-center gap-1 py-2 overflow-x-auto px-4" style={{ backgroundColor: PRIMARY_DARK }}>
          {navLinks.map((item) => (
            <button
              key={item.id + item.label}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:bg-white/15 hover:text-white whitespace-nowrap transition-all"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Hero: พื้นหลังภาพอาคาร + โอเวอร์เลย์น้ำเงินเข้ม + ข้อความซ้าย */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[360px] md:min-h-[440px] flex items-center">
          {/* พื้นหลัง: รูปอาคาร/สำนักงาน + โอเวอร์เลย์น้ำเงินเข้ม */}
          <div className="absolute inset-0">
            {!heroImageError ? (
              <>
                <img
                  src={`/office.png?v=${heroImageNonce}`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: "50% 35%" }}
                  loading="eager"
                  onError={() => setHeroImageError(true)}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(90deg, rgba(30,58,138,0.92) 0%, rgba(30,58,138,0.78) 35%, rgba(30,64,175,0.45) 65%, rgba(30,64,175,0.2) 100%)",
                  }}
                />
              </>
            ) : (
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY} 100%)` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-24 h-24 text-white/20" />
                </div>
              </div>
            )}
          </div>
          {/* เนื้อความด้านซ้าย */}
          <div className="relative z-10 container max-w-6xl mx-auto px-4 py-14 md:py-20">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-white" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
                ระบบความรู้กฎหมาย
                <br />
                เพื่อการสร้างสำนักงานที่มีมาตรฐาน
              </h1>
              <p className="mt-5 text-white/95 leading-relaxed text-base md:text-lg max-w-xl" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.25)" }}>
                แหล่งรวมหนังสือ คู่มือ และระบบบริหารจัดการ สำหรับผู้ประกอบการและผู้ปฏิบัติงานด้านกฎหมาย
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("books")}
                  className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-xl hover:bg-white/95 transition-all"
                >
                  ดูหนังสือทั้งหมด <ArrowRight className="w-5 h-5 ml-2 text-slate-900" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("packages")}
                  className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-semibold text-white border-2 border-white/50 hover:bg-white/15 transition-all"
                  style={{ backgroundColor: "rgba(30,58,138,0.9)", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}
                >
                  ดูแพ็กเกจระบบงาน
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* ช่องค้นหาใหญ่ใต้แบนเนอร์ (แบบ SE-ED) */}
        <div className="container max-w-3xl mx-auto px-4 -mt-8 relative z-10">
          <div
            className="flex w-full rounded-2xl shadow-xl overflow-hidden"
            style={{ backgroundColor: "#ffffff", boxShadow: "0 10px 40px rgba(0,0,0,0.15)" }}
          >
            <input
              type="text"
              placeholder="ค้นหาสินค้า หนังสือ แพ็กเกจ..."
              className="flex-1 px-6 py-4 text-slate-800 placeholder:text-slate-400 outline-none text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              aria-label="ค้นหาสินค้า"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="px-8 py-4 text-white font-semibold shrink-0 flex items-center gap-2 transition hover:opacity-95"
              style={{ backgroundColor: PRIMARY }}
              aria-label="ค้นหา"
            >
              <Search className="w-5 h-5" /> ค้นหา
            </button>
          </div>
        </div>
        {/* แถบโปรโมชั่นเลื่อนอัตโนมัติ — รูปปกหนังสือ เลื่อนวนลูปแบบงูกินหาง */}
        <div className="mt-8 container max-w-6xl mx-auto px-4 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-50/50 shadow-[0_4px_24px_rgba(0,0,0,0.08)]" aria-hidden="true">
          <div className="promo-marquee flex w-max py-4 px-2">
            {[...Array(2)].map((_, set) => (
              <div key={set} className="flex shrink-0 gap-3 pr-3">
                {books.map((b, i) => (
                  <button
                    key={`${set}-${i}`}
                    type="button"
                    onClick={() => scrollTo("books")}
                    className="shrink-0 w-[120px] sm:w-[150px] md:w-[180px] aspect-[3/4] rounded-lg overflow-hidden border-2 border-slate-300 shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-xl hover:scale-[1.02] transition-all bg-white"
                  >
                    <img src={`${MARQUEE_BOOKS_BASE}/book-${(i % MARQUEE_BOOKS_COUNT) + 1}.jpg`} alt="" className="w-full h-full object-cover [image-rendering:-webkit-optimize-contrast]" loading="lazy" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* หมวดหมู่สินค้า - ไอคอนวงกลม สไตล์สะอาด มืออาชีพ */}
      <section className="py-14 md:py-16 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 tracking-tight">หมวดหมู่สินค้า</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-12">
            {categoryItems.map((item, i) => {
              const Icon = item.icon as IconType;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="flex flex-col items-center gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300 rounded-xl"
                >
                  <div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-active:scale-[1.02]"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    <Icon className="w-9 h-9 md:w-10 md:h-10" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-medium text-slate-900 text-center leading-snug max-w-[120px] group-hover:text-slate-700">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* เกี่ยวกับเรา - หัวข้อ + กริดบริการ 2x2 + กล่องสำคัญ + วิดีโอ */}
      <section id="about" className="py-12 md:py-16 bg-slate-50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 tracking-tight">เกี่ยวกับเรา</h2>
          <p className="text-slate-600 mb-8">เราเป็นสำนักงานกฎหมายที่มีการช่วยเหลือประชาชนที่ได้รับความเดือดร้อน</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {aboutServices.map((s, i) => {
              const Icon = s.icon as IconType;
              return (
                <div key={i} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(2,6,23,0.06)] hover:shadow-[0_8px_30px_rgba(2,6,23,0.1)] hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: "#0b2a66" }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-amber-200/60 bg-amber-50/60 p-5 mb-8 shadow-[0_4px_20px_rgba(217,119,6,0.06)]">
            <div className="font-bold text-slate-900 mb-2">ข้อควรสำคัญ</div>
            <p className="text-sm text-slate-700 leading-relaxed">
              เนื้อหาทั้งหมดจัดทำเพื่อการศึกษาและเป็นแนวทางทั่วไป ไม่ถือเป็นคำปรึกษาทางกฎหมาย และไม่แทนการประกอบวิชาชีพทนายความ
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_4px_24px_rgba(2,6,23,0.08)]">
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
      </section>

      {/* ผลิตภัณฑ์ของเรา - กริดการ์ดแบบเดิม */}
      <section id="products" className="py-12 md:py-16 bg-slate-50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">สินค้าของเรา</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productGroups.map((g, i) => {
              const Icon = g.icon as IconType;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(2,6,23,0.06)] hover:shadow-[0_12px_40px_rgba(2,6,23,0.1)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${g.iconBg}`}>
                    <Icon className="w-7 h-7 text-slate-800" />
                  </div>
                  <h3 className="mt-4 font-bold text-slate-900 line-clamp-2">{g.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{g.subtitle}</p>
                  <button
                    type="button"
                    onClick={() => scrollTo("packages")}
                    className="mt-4 w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    ดูรายละเอียด
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* หนังสือของเรา — แสดงทั้งหมดในหน้าเดียว */}
      <section id="books" className="py-12 md:py-16 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            หนังสือขายดี
            {searchQuery.trim() && (
              <span className="ml-2 text-base font-normal text-slate-500">
                (พบ {filteredBooksWithIndex.length} รายการ)
              </span>
            )}
          </h2>
          {filteredBooksWithIndex.length === 0 && searchQuery.trim() ? (
            <p className="text-slate-500 py-8 text-center">ไม่พบหนังสือที่ตรงกับ &quot;{searchQuery.trim()}&quot;</p>
          ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredBooksWithIndex.map(({ book: b, originalIndex: i }) => (
              <div
                key={i}
                role="button"
                tabIndex={0}
                aria-label={`ดูรายละเอียด ${b.title}`}
                onClick={() => setSelectedBookIndex(i)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedBookIndex(i)}
                className="rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_4px_20px_rgba(2,6,23,0.06)] hover:shadow-[0_12px_36px_rgba(2,6,23,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="aspect-[3/4] bg-slate-100 relative flex items-center justify-center">
                  {!bookImageErrors.has(i) ? (
                    <img
                      src={`${BOOK_IMAGES_BASE}/book-${i + 1}.png`}
                      alt={b.title}
                      className="absolute inset-0 w-full h-full object-contain p-1 [image-rendering:-webkit-optimize-contrast]"
                      loading="lazy"
                      onError={() => setBookImageErrors((prev) => new Set(prev).add(i))}
                    />
                  ) : null}
                  {bookImageErrors.has(i) ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
                      <BookOpen className="w-12 h-12 text-slate-400" />
                    </div>
                  ) : null}
                </div>
                <div className="p-3 flex flex-col flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-1">หนังสือลำดับที่ {b.no}</p>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-3 leading-snug">{b.title}</h3>
                  {b.edition ? <p className="mt-1 text-xs text-slate-600 line-clamp-2">{b.edition}</p> : null}
                  <p className="mt-1 text-xs text-slate-500">ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี</p>
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 w-full rounded-xl py-2 text-sm font-semibold text-white text-center transition-all duration-200 hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    สอบถาม/สั่งซื้อ
                  </a>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* แพ็กเกจบริการ - กริดการ์ด */}
      <section id="packages" className="py-12 md:py-16 bg-slate-50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">แพ็กเกจบริการ</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((p, i) => {
              const Icon = p.icon as IconType;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border bg-white p-6 shadow-[0_4px_24px_rgba(2,6,23,0.06)] hover:shadow-[0_16px_48px_rgba(2,6,23,0.12)] hover:-translate-y-1 transition-all duration-300 ${
                    p.highlight ? "border-blue-300 ring-2 ring-blue-100 shadow-[0_8px_32px_rgba(59,130,246,0.15)]" : "border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-800" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{p.name}</h3>
                      <p className="text-sm text-slate-600">{p.subtitle}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {p.items.slice(0, 3).map((it, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-blue-600 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => scrollTo("faq")}
                    className="mt-5 w-full rounded-xl py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: p.highlight ? "#0b2a66" : PRIMARY }}
                  >
                    ดูรายละเอียด / ถามเพิ่มเติม
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ทำไมต้องเลือกเรา - หัวข้อ + กริดการ์ด */}
      <section id="why" className="py-12 md:py-16 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 tracking-tight">ทำไมต้องเลือกเรา</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {whyCards.map((c, i) => {
              const Icon = c.icon as IconType;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(2,6,23,0.05)] hover:shadow-[0_8px_30px_rgba(2,6,23,0.08)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-800" />
                  </div>
                  <h3 className="mt-3 font-bold text-slate-900">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => scrollTo("faq")}
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              style={{ backgroundColor: PRIMARY_DARK }}
            >
              สอบถามเพิ่มเติม <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Blog / เนื้อหาน่าอ่าน - 3 การ์ดแนวนอน */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 tracking-tight">เนื้อหาน่าอ่าน</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => scrollTo("about")}
              className="text-left rounded-2xl border border-slate-200/80 bg-white overflow-hidden p-0 shadow-[0_4px_20px_rgba(2,6,23,0.05)] hover:shadow-[0_12px_40px_rgba(2,6,23,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-blue-700" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900">วิดีโอแนะนำ</h3>
                <p className="text-sm text-slate-600 mt-1">ดูวิดีโอเกี่ยวกับเราและบริการ</p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => scrollTo("faq")}
              className="text-left rounded-2xl border border-slate-200/80 bg-white overflow-hidden p-0 shadow-[0_4px_20px_rgba(2,6,23,0.05)] hover:shadow-[0_12px_40px_rgba(2,6,23,0.1)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center">
                <FileText className="w-12 h-12 text-slate-600" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900">คำถามที่พบบ่อย</h3>
                <p className="text-sm text-slate-600 mt-1">คำตอบที่ลูกค้าถามบ่อย</p>
              </div>
            </button>
            <a
              href="/disclaimer"
              className="text-left rounded-2xl border border-slate-200/80 bg-white overflow-hidden p-0 shadow-[0_4px_20px_rgba(2,6,23,0.05)] hover:shadow-[0_12px_40px_rgba(2,6,23,0.1)] hover:-translate-y-1 transition-all duration-300 block"
            >
              <div className="aspect-video bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-amber-700" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900">ข้อจำกัดความรับผิด</h3>
                <p className="text-sm text-slate-600 mt-1">ข้อมูลสำคัญเกี่ยวกับบริการ</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* แบนเนอร์ LINE CTA - โครงแบบหนังสือ */}
      <section className="py-6 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 rounded-2xl py-4 px-6 text-white shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
            style={{ backgroundColor: PRIMARY }}
          >
            <LineIcon className="w-8 h-8 shrink-0" />
            <span className="font-semibold">ติดต่อ LINE สอบถามหรือสั่งซื้อ</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-16 bg-slate-50">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 tracking-tight">คำถามที่พบบ่อย</h2>

          <div className="max-w-3xl mx-auto grid gap-4">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_rgba(2,6,23,0.06)] hover:shadow-[0_8px_32px_rgba(2,6,23,0.08)] transition-all duration-300"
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
              href="tel:0888137777"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              style={{ backgroundColor: "#0b2a66" }}
            >
              <Phone className="w-4 h-4" /> โทรสอบถาม 088-813-7777
            </a>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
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
          <div className="max-w-5xl mx-auto rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_8px_40px_rgba(2,6,23,0.08)]">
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

