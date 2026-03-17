import Logo from "@/components/Logo";
import LineIcon from "@/components/LineIcon";
import { Facebook, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Link } from "wouter";

const YOUTUBE_URL =
  "https://www.youtube.com/c/%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B8%8A%E0%B9%88%E0%B8%A7%E0%B8%A2%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%88%E0%B8%B2%E0%B8%A3%E0%B8%A2%E0%B9%8C%E0%B8%94%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A8%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%B4%E0%B9%8C%E0%B8%9E%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%B8%E0%B8%AA%E0%B8%A3%E0%B8%A8%E0%B8%A3%E0%B8%B5/videos";
const LINE_ID = "0888137777";
const LINE_URL = `https://line.me/ti/p/~${LINE_ID}`;

const PRIMARY = "#1e40af";
const PRIMARY_DARK = "#1e3a8a";

export default function SiteFooter() {
  return (
    <footer>
      {/* แถบบน (พื้นหลังเทาเข้ม) แบบ SE-ED */}
      <div className="bg-slate-900 text-white">
        <div className="container max-w-6xl mx-auto px-4 pt-14 pb-10">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={44} className="flex-shrink-0" />
              <div className="leading-tight">
                <div className="font-extrabold">บริษัท ดร.เกรียงศักดิ์และเพื่อน</div>
                <div className="text-white/70 text-sm font-semibold">ทนายความการบัญชี จำกัด</div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 leading-relaxed shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
              <div className="font-semibold text-white mb-1">ข้อความสำคัญ</div>
              <div>บริษัทนี้ไม่ใช่สำนักงานกฎหมาย</div>
              <div>ไม่ให้บริการว่าความหรือคำปรึกษาทางกฎหมายเฉพาะกรณี</div>
              <div>เนื้อหาทั้งหมดจัดทำเพื่อการศึกษาและเป็นแนวทางทั่วไปเท่านั้น</div>
            </div>
          </div>

          <div>
            <div className="font-bold mb-4">เมนู</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#home" className="hover:text-white">
                  หน้าแรก
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  เกี่ยวกับเรา
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white">
                  ผลิตภัณฑ์ของเรา
                </a>
              </li>
              <li>
                <a href="#books" className="hover:text-white">
                  หนังสือ
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-white">
                  แพ็กเกจบริการ
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  คำถามที่พบบ่อย
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold mb-4">ลิงก์สำคัญ</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/disclaimer" className="hover:text-white">
                  ข้อจำกัดความรับผิด
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  นโยบายความเป็นส่วนตัว
                </Link>
              </li>
              <li>
                <a href="https://www.kriengsaklawyer.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  www.kriengsaklawyer.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold mb-4">ติดต่อ</div>
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> 088-813-7777
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> Vokeingsak@gmail.com
              </div>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
                aria-label="ติดต่อผ่านไลน์"
              >
                <LineIcon className="w-5 h-5" /> Line ID: {LINE_ID}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" /> ศูนย์หนังสือเคเอสพี สาขาบางนา เลขที่ 393-395 ถนนสรรพาวุธ แขวงบางนา เขตบางนา กรุงเทพมหานคร 10260
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15 transition"
                aria-label="LINE"
              >
                <LineIcon className="w-6 h-6" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15 transition"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
      {/* แถบล่าง (พื้นหลังน้ำเงิน) แบบ SE-ED */}
      <div className="py-4 text-center text-white text-sm" style={{ backgroundColor: PRIMARY_DARK }}>
        ลิขสิทธิ์ © 2024 บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด
      </div>
    </footer>
  );
}

