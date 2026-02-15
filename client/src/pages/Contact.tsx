import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageSquare, Facebook, Youtube, Music } from "lucide-react";
import { Link } from "wouter";
import { useState, useRef } from "react";

/**
 * แนวคิดการออกแบบ: โมเดิร์น-มืออาชีพ
 * หน้าติดต่อ พร้อมข้อมูลและช่องทางการสื่อสาร
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container py-4 flex justify-between items-center">
          <div className="text-2xl font-playfair font-bold text-primary">
            แพลตฟอร์มความรู้กฎหมาย
          </div>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              หน้าแรก
            </Link>
            <Link href="/books" className="text-foreground hover:text-primary transition-colors">
              หนังสือกฎหมาย
            </Link>
            <Link href="/knowledge" className="text-foreground hover:text-primary transition-colors">
              องค์ความรู้
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-semibold">
              ติดต่อ
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary to-[#003d99] text-white py-16">
        <div className="container">
          <h1 className="text-5xl font-playfair font-bold mb-4">
            ติดต่อเรา
          </h1>
          <p className="text-xl text-gray-100">
            บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: MapPin,
                title: "ที่อยู่สำนักงาน",
                details: [
                  "199 หมู่ 9 ถนนแบริ่ง 107",
                  "ตำบลสำโรงเหนือ",
                  "อำเภอเมืองสมุทรปราการ",
                  "จังหวัดสมุทรปราการ 10270",
                ],
              },
              {
                icon: Phone,
                title: "โทรศัพท์",
                details: [
                  "มือถือ: 081-611-6174",
                  "สำนักงาน: 02-754-0992",
                  "02-754-0993",
                  "โทรสาร: 02-754-0325",
                ],
              },
              {
                icon: Mail,
                title: "อีเมล",
                details: [
                  "Email: Vokeingsak",
                  "สำหรับติดต่อ",
                  "ส่งเอกสาร",
                  "นัดหมายล่วงหน้า",
                ],
              },
              {
                icon: MessageSquare,
                title: "LINE Official",
                details: [
                  "Line ID: 0888137777",
                  "ปรึกษากฎหมาย",
                  "นัดหมายเข้าพบ",
                  "ส่งเอกสารประกอบคดี",
                ],
              },
            ].map((contact, i) => {
              const Icon = contact.icon;
              return (
                <Card key={i} className="p-6 hover:shadow-lg transition-shadow border-t-4 border-primary">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <Icon className="text-primary" size={32} />
                    </div>
                  </div>
                  <h3 className="text-xl font-playfair font-bold text-foreground mb-3 text-center">
                    {contact.title}
                  </h3>
                  {contact.details.map((detail, j) => (
                    <p key={j} className="text-gray-600 text-sm text-center leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </Card>
              );
            })}
          </div>

          {/* Business Hours */}
          <Card className="p-8 bg-blue-50 border-l-4 border-primary mb-16">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">
              ⏰ ให้บริการในวันและเวลาทำการ
            </h3>
            <p className="text-gray-600 text-lg">
              จันทร์ - ศุกร์ เวลาปกติ | กรณีเร่งด่วนสามารถติดต่อทางโทรศัพท์มือถือได้โดยตรง
            </p>
          </Card>

          {/* Google Maps Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-playfair font-bold text-foreground mb-6">
              ที่ตั้งสำนักงาน
            </h2>
            <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border-4 border-primary/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5634321447!2d100.6147!3d13.5789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d2f8d3c3c3c3d%3A0x3c3c3c3c3c3c3c3c!2s199%20Moo%209%20Bairing%20Rd!5e0!3m2!1sth!2sth!4v1707300000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-gray-600 text-sm mt-4">
              199 หมู่ 9 ถนนแบริ่ง 107 ตำบลสำโรงเหนือ อำเภอเมืองสมุทรปราการ จังหวัดสมุทรปราการ 10270
            </p>
          </div>

          {/* Contact Form and Social Media */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-8">
                ส่งข้อความถึงเรา
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                    ชื่อของคุณ
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="กรุณากรอกชื่อของคุณ"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                    อีเมลของคุณ
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="กรุณากรอกอีเมลของคุณ"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                    หัวข้อ
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">เลือกหัวข้อ</option>
                    <option value="inquiry">สอบถามข้อมูล</option>
                    <option value="feedback">ข้อเสนอแนะ</option>
                    <option value="business">ความร่วมมือทางธุรกิจ</option>
                    <option value="consultation">ปรึกษากฎหมาย</option>
                    <option value="other">อื่นๆ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-sans font-semibold text-foreground mb-2">
                    ข้อความ
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="กรุณากรอกข้อความของคุณ"
                    rows={6}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white py-3 font-sans font-semibold"
                >
                  ส่งข้อความ
                </Button>
              </form>
            </div>

            {/* Social Media and Online Channels */}
            <div>
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-8">
                ติดตามเราออนไลน์
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Youtube,
                    title: "YouTube",
                    description: "ผศ.ดร.เกรียงศักดิ์ พินทุสรศรี",
                    subtitle: "เผยแพร่ความรู้กฎหมาย และการให้คำปรึกษา",
                    color: "bg-red-50 border-red-300",
                    url: "https://www.youtube.com/c/%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B8%8A%E0%B9%88%E0%B8%A7%E0%B8%A2%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%88%E0%B8%B2%E0%B8%A3%E0%B8%A2%E0%B9%8C%E0%B8%94%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A8%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%B4%E0%B9%8C%E0%B8%9E%E0%B8%B4%E0%B8%99%E0%B8%97%E0%B8%B8%E0%B8%AA%E0%B8%A3%E0%B8%A8%E0%B8%A3%E0%B8%B5/videos",
                  },
                  {
                    icon: Facebook,
                    title: "Facebook Page",
                    description: "ติดตามข่าวสารและอัปเดตล่าสุด",
                    subtitle: "ตามที่บริษัทใช้งานจริง",
                    color: "bg-blue-50 border-blue-300",
                  },
                  {
                    icon: Music,
                    title: "TikTok",
                    description: "ทนายเกรียงศักดิ์ พินทุสรศรี",
                    subtitle: "เผยแพร่ความรู้กฎหมายแบบสั้น",
                    color: "bg-black/5 border-gray-300",
                  },
                ].map((social, i) => {
                  const Icon = social.icon;
                  const card = (
                    <Card className={`p-6 border-l-4 ${social.color}`}>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="text-primary" size={28} />
                        </div>
                        <div>
                          <h3 className="text-xl font-playfair font-bold text-foreground mb-1">{social.title}</h3>
                          <p className="text-gray-700 font-semibold mb-1">{social.description}</p>
                          <p className="text-gray-600 text-sm">{social.subtitle}</p>
                        </div>
                      </div>
                    </Card>
                  );

                  if ("url" in social && social.url) {
                    return (
                      <a
                        key={i}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
                        aria-label={`เปิดลิงก์ ${social.title}`}
                      >
                        {card}
                      </a>
                    );
                  }

                  return <div key={i}>{card}</div>;
                })}
              </div>

              {/* Website Link */}
              <Card className="p-6 border-l-4 border-primary mt-6 bg-gradient-to-br from-primary/5 to-primary/10">
                <h3 className="text-xl font-playfair font-bold text-foreground mb-2">
                  🌐 เว็บไซต์
                </h3>
                <a
                  href="https://www.kriengsaklawyer.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  www.kriengsaklawyer.com
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-blue-50">
        <div className="container">
          <h2 className="text-4xl font-playfair font-bold text-foreground mb-12 text-center">
            คำถามที่พบบ่อย
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: "ช่องทางใดเหมาะสมสำหรับการติดต่อเร่งด่วน?",
                a: "สำหรับเรื่องเร่งด่วน โปรดติดต่อทางโทรศัพท์มือถือ 081-611-6174 โดยตรง",
              },
              {
                q: "ใช้เวลานานเท่าไรในการตอบกลับ?",
                a: "อีเมลจะได้รับการตอบกลับภายใน 24 ชั่วโมง LINE และโทรศัพท์จะตอบกลับอย่างรวดเร็ว",
              },
              {
                q: "สามารถนัดหมายปรึกษากฎหมายได้อย่างไร?",
                a: "สามารถติดต่อผ่าน LINE ID 0888137777 หรือโทรศัพท์สำนักงาน 02-754-0992, 02-754-0993",
              },
              {
                q: "ส่งเอกสารประกอบการพิจารณาคดีได้อย่างไร?",
                a: "สามารถส่งผ่าน LINE Official Account หรืออีเมล Vokeingsak ตามที่ระบุไว้ข้างต้น",
              },
            ].map((faq, i) => (
              <Card key={i} className="p-6 border-l-4 border-primary">
                <h3 className="text-lg font-playfair font-bold text-foreground mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-playfair font-bold mb-4">
                แพลตฟอร์มความรู้กฎหมาย
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">ลิงก์สำคัญ</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/" className="hover:text-white">หน้าแรก</Link></li>
                <li><Link href="/books" className="hover:text-white">หนังสือกฎหมาย</Link></li>
                <li><Link href="/knowledge" className="hover:text-white">องค์ความรู้</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">ติดต่อเรา</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>📞 081-611-6174</li>
                <li>📧 Vokeingsak</li>
                <li>💬 Line: 0888137777</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>ลิขสิทธิ์ © 2024 แพลตฟอร์มความรู้กฎหมาย. สงวนสิทธิ์ทั้งหมด</p>
            <p className="mt-2">
              <Link href="/" className="hover:text-white">ข้อจำกัดความรับผิด</Link> | 
              <Link href="/" className="hover:text-white ml-2">นโยบายความเป็นส่วนตัว</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
