import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import Logo from "@/components/Logo";
import SiteFooter from "@/components/SiteFooter";

const BLUE_DARK = "#1e3a8a";
const GOLD = "#c9a227";

/**
 * แนวคิดการออกแบบ: โมเดิร์น-มืออาชีพ
 */

export default function PrivacyPolicy() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header (ธีมเดียวกับหน้าแรก) */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <Logo size={40} className="flex-shrink-0" />
            <div className="leading-tight">
              <p className="font-bold text-slate-900 text-sm">บริษัท ดร.เกรียงศักดิ์และเพื่อน</p>
              <p className="font-bold text-sm" style={{ color: GOLD }}>
                ทนายความการบัญชี จำกัด
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 font-semibold text-white shadow-sm"
            style={{ backgroundColor: BLUE_DARK }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าแรก</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="py-16">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border" style={{ borderColor: "rgba(201,162,39,0.28)" }}>
            <div className="mb-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 text-slate-900">นโยบายความเป็นส่วนตัว</h1>
              <div className="h-1 w-16 rounded-full" style={{ backgroundColor: GOLD }} />
              <p className="text-slate-600 text-lg mt-4">นโยบายความเป็นส่วนตัวของเว็บไซต์</p>
            </div>

            <div className="space-y-8 text-slate-700 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  1. บทนำ
                </h2>
                <p>
                  เว็บไซต์แพลตฟอร์มความรู้กฎหมาย (&quot;เว็บไซต์&quot;) ให้ความสำคัญต่อความเป็นส่วนตัวของผู้ใช้งาน นโยบายความเป็นส่วนตัวนี้อธิบายว่าเราเก็บรวบรวม ใช้ และปกป้องข้อมูลส่วนบุคคลของคุณ
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  2. ข้อมูลที่เรารวบรวม
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">ข้อมูลที่คุณให้ไว้โดยสมัครใจ:</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                      <li>ชื่อ อีเมล และข้อมูลติดต่อ (เมื่อคุณกรอกแบบฟอร์มติดต่อ)</li>
                      <li>ข้อความและข้อมูลอื่นๆ ที่คุณส่งมายังเรา</li>
                      <li>ข้อมูลเกี่ยวกับการสมัครสมาชิกหรือการซื้อบริการ</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">ข้อมูลที่เรารวบรวมโดยอัตโนมัติ:</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                      <li>หมายเลขไอพีและข้อมูลการเข้าชมเว็บไซต์</li>
                      <li>ข้อมูลเกี่ยวกับเบราว์เซอร์และอุปกรณ์ที่คุณใช้</li>
                      <li>ข้อมูลเกี่ยวกับการใช้งานเว็บไซต์เพื่อการวิเคราะห์และปรับปรุงบริการ</li>
                      <li>คุกกี้และเทคโนโลยีติดตามอื่นๆ</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  3. วัตถุประสงค์ของการใช้ข้อมูล
                </h2>
                <p className="mb-3">เราใช้ข้อมูลของคุณเพื่อ:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>ตอบสนองต่อคำขอและข้อมูลสอบถามของคุณ</li>
                  <li>ส่งข้อมูลและอัปเดตเกี่ยวกับบริการของเรา</li>
                  <li>ปรับปรุงและพัฒนาเว็บไซต์และบริการ</li>
                  <li>วิเคราะห์การใช้งานและพฤติกรรมของผู้ใช้</li>
                  <li>ปฏิบัติตามข้อกำหนดทางกฎหมาย</li>
                  <li>ป้องกันการฉ้อโกงและความปลอดภัยของเว็บไซต์</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  4. การแบ่งปันข้อมูล
                </h2>
                <p>
                  เราไม่ขายหรือแบ่งปันข้อมูลส่วนบุคคลของคุณให้กับบุคคลที่สาม ยกเว้นในกรณีต่อไปนี้:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-700 mt-3">
                  <li>เมื่อได้รับความยินยอมจากคุณ</li>
                  <li>เมื่อจำเป็นตามกฎหมาย</li>
                  <li>เมื่อมีความจำเป็นเพื่อปกป้องสิทธิหรือความปลอดภัย</li>
                  <li>กับผู้ให้บริการที่ช่วยในการดำเนินการเว็บไซต์</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  5. ความปลอดภัยของข้อมูล
                </h2>
                <p>
                  เราใช้มาตรการความปลอดภัยที่เหมาะสมเพื่อปกป้องข้อมูลส่วนบุคคลของคุณจากการเข้าถึง การแก้ไข หรือการเปิดเผยโดยไม่ได้รับอนุญาต อย่างไรก็ตาม ไม่มีวิธีการส่งข้อมูลผ่านอินเทอร์เน็ตที่ปลอดภัยได้ร้อยเปอร์เซ็นต์
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  6. คุกกี้
                </h2>
                <p>
                  เว็บไซต์ของเราใช้คุกกี้เพื่อเก็บข้อมูลเกี่ยวกับการเข้าชมของคุณ คุณสามารถปรับตั้งเบราว์เซอร์ของคุณเพื่อปฏิเสธคุกกี้ได้ แต่อาจส่งผลต่อการใช้งานเว็บไซต์บางอย่าง
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  7. สิทธิของคุณ
                </h2>
                <p className="mb-3">คุณมีสิทธิ:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>เข้าถึงข้อมูลส่วนบุคคลของคุณ</li>
                  <li>ขอให้แก้ไขข้อมูลที่ไม่ถูกต้อง</li>
                  <li>ขอให้ลบข้อมูลของคุณ</li>
                  <li>ขอให้หยุดการใช้ข้อมูลของคุณ</li>
                  <li>ขอให้ส่งข้อมูลของคุณในรูปแบบที่อ่านได้</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  8. ลิงก์ไปยังเว็บไซต์อื่น
                </h2>
                <p>
                  เว็บไซต์ของเราอาจมีลิงก์ไปยังเว็บไซต์อื่นๆ เราไม่รับผิดชอบต่อนโยบายความเป็นส่วนตัวของเว็บไซต์อื่นๆ โปรดตรวจสอบนโยบายความเป็นส่วนตัวของเว็บไซต์ที่คุณเข้าชม
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  9. การเปลี่ยนแปลงนโยบายนี้
                </h2>
                <p>
                  เราสามารถเปลี่ยนแปลงนโยบายความเป็นส่วนตัวนี้ได้ตลอดเวลา การเปลี่ยนแปลงที่มีนัยสำคัญจะแจ้งให้ทราบผ่านทางเว็บไซต์หรืออีเมล
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  10. การติดต่อเรา
                </h2>
                <p>
                  หากคุณมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้หรือวิธีที่เราจัดการข้อมูลของคุณ โปรดติดต่อเรา:
                </p>
                <div className="mt-4 p-4 bg-slate-50 rounded-xl border" style={{ borderColor: "rgba(201,162,39,0.28)" }}>
                  <p className="font-semibold text-slate-900">บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด</p>
                  <p className="text-slate-700">อีเมล: Vokeingsak@gmail.com</p>
                  <p className="text-slate-700">โทรศัพท์: 081-611-6174</p>
                </div>
              </section>

              <section className="bg-amber-50 p-6 rounded-2xl border mt-12" style={{ borderColor: "rgba(201,162,39,0.35)" }}>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  ℹ️ ข้อมูลสำคัญ
                </h2>
                <p className="text-slate-700">
                  นโยบายความเป็นส่วนตัวนี้มีผลบังคับใช้ตั้งแต่วันที่ปรากฏด้านล่าง การใช้เว็บไซต์ของเราถือว่าคุณยอมรับนโยบายความเป็นส่วนตัวนี้
                </p>
              </section>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 text-sm">
                ล่าสุดอัปเดต: {new Date().toLocaleDateString('th-TH')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
