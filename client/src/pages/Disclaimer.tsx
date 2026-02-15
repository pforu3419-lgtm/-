import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import Logo from "@/components/Logo";
import SiteFooter from "@/components/SiteFooter";

const BLUE_DARK = "#1e3a8a";
const GOLD = "#c9a227";

/**
 * แนวคิดการออกแบบ: โมเดิร์น-มืออาชีพ
 */

export default function Disclaimer() {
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
              <h1 className="text-4xl md:text-5xl font-bold mb-3 text-slate-900">ข้อจำกัดความรับผิด</h1>
              <div className="h-1 w-16 rounded-full" style={{ backgroundColor: GOLD }} />
              <p className="text-slate-600 text-lg mt-4">คำแจงเกี่ยวกับการใช้งานเว็บไซต์และเนื้อหา</p>
            </div>

            <div className="space-y-8 text-slate-700 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  1. ลักษณะของเนื้อหา
                </h2>
                <p>
                  เนื้อหาทั้งหมดในเว็บไซต์นี้ เป็นแนวทาง ความรู้ และประสบการณ์ที่ได้มาจากการทำงานจริง ไม่ใช่ข้อมูลทางกฎหมายที่ให้คำปรึกษาเฉพาะคดี
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  2. ไม่ใช่บริการทางกฎหมาย
                </h2>
                <p>
                  เว็บไซต์นี้ไม่ได้มีวัตถุประสงค์เพื่อให้บริการทางกฎหมาย ให้คำปรึกษา หรือให้คำแนะนำทางกฎหมายเฉพาะเรื่อง การใช้เนื้อหาในเว็บไซต์นี้ไม่ได้สร้างความสัมพันธ์ระหว่างผู้ให้บริการและผู้ใช้งาน ตามที่กำหนดไว้ในกฎหมายว่าด้วยวิชาชีพทนายความ
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  3. ไม่ใช่แฟรนไชส์หรือสัญญาพาร์ทเนอร์
                </h2>
                <p>
                  เนื้อหาในเว็บไซต์นี้ไม่ใช่สัญญาแฟรนไชส์ สัญญาลิขสิทธิ์ สัญญาพาร์ทเนอร์ หรือสัญญาใดๆ ที่สร้างความสัมพันธ์ทางกฎหมายระหว่างผู้ให้บริการและผู้ใช้งาน
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  4. ความรับผิดชอบของผู้ใช้งาน
                </h2>
                <p>
                  ผู้ใช้งานมีหน้าที่ใช้ดุลยพินิจของตนเองในการนำเนื้อหาไปปรับใช้ ผู้ให้บริการไม่มีอำนาจควบคุม ตรวจสอบ หรือมีส่วนร่วมในการดำเนินงานของผู้ใช้งาน
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  5. ไม่รับผิดชอบต่อผลลัพธ์
                </h2>
                <p>
                  ผู้ให้บริการไม่รับผิดชอบต่อผลลัพธ์ใดๆ ที่เกิดจากการนำเนื้อหาในเว็บไซต์ไปใช้ รวมถึงความเสียหาย ความสูญเสีย หรือปัญหาทางกฎหมายใดๆ ที่อาจเกิดขึ้น
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  6. ความถูกต้องของเนื้อหา
                </h2>
                <p>
                  แม้ว่าผู้ให้บริการพยายามให้เนื้อหาที่ถูกต้องและเป็นปัจจุบัน แต่ไม่สามารถรับประกันความถูกต้องหรือความสมบูรณ์ของเนื้อหาได้ เนื้อหาอาจมีข้อผิดพลาด ไม่ครบถ้วน หรือล้าสมัย
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  7. การเปลี่ยนแปลงเนื้อหา
                </h2>
                <p>
                  ผู้ให้บริการสามารถเปลี่ยนแปลง อัปเดต หรือลบเนื้อหาในเว็บไซต์ได้ตลอดเวลาโดยไม่ต้องแจ้งให้ทราบล่วงหน้า
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  8. ข้อจำกัดความรับผิด
                </h2>
                <p>
                  ในกรณีใดๆ ผู้ให้บริการจะไม่รับผิดชอบต่อความเสียหายทางอ้อม ความเสียหายพิเศษ ความเสียหายที่ตามมา หรือความเสียหายใดๆ ที่เกิดจากการใช้หรือไม่สามารถใช้เนื้อหาในเว็บไซต์ได้
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  9. การปฏิเสธการรับประกัน
                </h2>
                <p>
                  เนื้อหาในเว็บไซต์นี้ให้บริการ "ตามปัจจุบัน" โดยไม่มีการรับประกันใดๆ ไม่ว่าจะเป็นการรับประกันที่ชัดแจ้งหรือโดยนัย รวมถึงการรับประกันว่าเนื้อหาเหมาะสมสำหรับวัตถุประสงค์เฉพาะของคุณ
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  10. การปฏิบัติตามกฎหมาย
                </h2>
                <p>
                  ผู้ใช้งานมีความรับผิดชอบในการปฏิบัติตามกฎหมายและข้อบังคับที่เกี่ยวข้องทั้งหมด ผู้ให้บริการไม่รับผิดชอบต่อการกระทำใดๆ ของผู้ใช้งาน
                </p>
              </section>

              <section className="bg-amber-50 p-6 rounded-2xl border mt-12" style={{ borderColor: "rgba(201,162,39,0.35)" }}>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">
                  ⚠️ ข้อสำคัญ
                </h2>
                <p className="font-semibold text-slate-900 mb-3">
                  หากคุณต้องการคำปรึกษาทางกฎหมายเฉพาะเรื่อง โปรดติดต่อทนายความหรือผู้เชี่ยวชาญทางกฎหมายโดยตรง
                </p>
                <p className="text-slate-700">
                  การใช้เนื้อหาในเว็บไซต์นี้ถือว่าคุณยอมรับข้อจำกัดความรับผิดนี้ทั้งหมด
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
