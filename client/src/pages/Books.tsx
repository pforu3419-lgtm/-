import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, ChevronRight, Star } from "lucide-react";
import { Link } from "wouter";

/**
 * แนวคิดการออกแบบ: โมเดิร์น-มืออาชีพ
 */

const bookCategories = [
  {
    id: "basics",
    name: "พื้นฐานกฎหมาย",
    description: "หนังสือสำหรับผู้เริ่มต้นที่ต้องการเข้าใจพื้นฐานกฎหมาย",
    color: "from-blue-500 to-blue-600",
    books: [
      {
        id: 1,
        title: "บทนำสู่กฎหมายไทย",
        description: "ความรู้พื้นฐานเกี่ยวกับระบบกฎหมายไทยและโครงสร้างของกฎหมาย",
        suitable: "ผู้เริ่มต้นที่ต้องการเข้าใจระบบกฎหมาย",
        benefits: "ความเข้าใจเกี่ยวกับกฎหมายไทยและวิธีการใช้กฎหมายในชีวิตประจำวัน",
      },
      {
        id: 2,
        title: "สิทธิและหน้าที่พื้นฐาน",
        description: "สิทธิและหน้าที่ของบุคคลตามกฎหมายไทย",
        suitable: "ผู้ประกอบการและบุคลากรทั่วไป",
        benefits: "ความรู้เกี่ยวกับสิทธิและหน้าที่ที่ต้องปฏิบัติตามกฎหมาย",
      },
    ],
  },
  {
    id: "practical",
    name: "ภาคปฏิบัติ",
    description: "หนังสือที่เน้นการประยุกต์ใช้ในการทำงานจริง",
    color: "from-green-500 to-green-600",
    books: [
      {
        id: 3,
        title: "การจัดการสัญญาในธุรกิจ",
        description: "แนวทางการจัดการและเขียนสัญญาให้ปลอดภัยทางกฎหมาย",
        suitable: "ผู้ประกอบการและพนักงานฝ่ายกฎหมาย",
        benefits: "ความสามารถในการเขียนและจัดการสัญญาให้เป็นไปตามกฎหมาย",
      },
      {
        id: 4,
        title: "ระบบการบัญชีและภาษี",
        description: "ความรู้เกี่ยวกับการบัญชีและการเสียภาษีตามกฎหมาย",
        suitable: "ผู้ประกอบการและเจ้าหน้าที่บัญชี",
        benefits: "ความเข้าใจเกี่ยวกับการบัญชีและการเสียภาษีให้ถูกต้องตามกฎหมาย",
      },
    ],
  },
  {
    id: "exam",
    name: "เตรียมสอบ",
    description: "หนังสือสำหรับผู้ที่ต้องการเตรียมสอบทางกฎหมาย",
    color: "from-purple-500 to-purple-600",
    books: [
      {
        id: 5,
        title: "คู่มือเตรียมสอบกฎหมายพื้นฐาน",
        description: "เนื้อหาและแนวข้อสอบเกี่ยวกับกฎหมายพื้นฐาน",
        suitable: "ผู้ที่ต้องการสอบเกี่ยวกับกฎหมาย",
        benefits: "ความพร้อมสำหรับการสอบและความเข้าใจเนื้อหากฎหมาย",
      },
    ],
  },
  {
    id: "specialized",
    name: "เฉพาะทาง",
    description: "หนังสือเกี่ยวกับสาขาเฉพาะทางของกฎหมาย",
    color: "from-red-500 to-red-600",
    books: [
      {
        id: 6,
        title: "กฎหมายแรงงาน",
        description: "ความรู้เกี่ยวกับกฎหมายแรงงานและสิทธิของคนงาน",
        suitable: "นายจ้าง พนักงาน และผู้บริหารทรัพยากรบุคคล",
        benefits: "ความเข้าใจเกี่ยวกับสิทธิและหน้าที่ในความสัมพันธ์จ้างแรงงาน",
      },
    ],
  },
];

export default function Books() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container py-4 flex justify-between items-center">
          <div className="text-2xl font-playfair font-bold text-primary">แพลตฟอร์มความรู้กฎหมาย</div>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              หน้าแรก
            </Link>
            <Link href="/books" className="text-foreground hover:text-primary transition-colors font-semibold">
              หนังสือกฎหมาย
            </Link>
            <Link href="/knowledge" className="text-foreground hover:text-primary transition-colors">
              องค์ความรู้
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              ติดต่อ
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary to-[#003d99] text-white py-16">
        <div className="container">
          <h1 className="text-5xl font-playfair font-bold mb-4">
            หนังสือกฎหมาย
          </h1>
          <p className="text-xl text-gray-100">
            หนังสือที่เรียบเรียงอย่างชัดเจน นำไปใช้ได้จริง ปลอดภัยทางกฎหมาย
          </p>
        </div>
      </section>

      {/* Books by Category */}
      <section className="py-20 bg-white">
        <div className="container">
          {bookCategories.map((category) => (
            <div key={category.id} className="mb-20">
              {/* Category Header */}
              <div className="mb-12">
                <div className={`inline-block px-6 py-3 rounded-full bg-gradient-to-r ${category.color} text-white mb-4`}>
                  <h2 className="text-2xl font-playfair font-bold">
                    {category.name}
                  </h2>
                </div>
                <p className="text-gray-600 text-lg">
                  {category.description}
                </p>
              </div>

              {/* Books Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {category.books.map((book) => (
                  <Card
                    key={book.id}
                    className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-2 border-t-4 border-primary"
                  >
                    {/* Book Image Placeholder */}
                    <div className={`h-48 bg-gradient-to-br ${category.color} flex items-center justify-center text-white`}>
                      <div className="text-center">
                        <BookOpen size={64} className="mx-auto mb-2" />
                        <p className="font-sans font-semibold">{book.title}</p>
                      </div>
                    </div>

                    {/* Book Content */}
                    <div className="p-6">
                      <h3 className="text-2xl font-playfair font-bold text-foreground mb-3">
                        {book.title}
                      </h3>

                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {book.description}
                      </p>

                      {/* Details */}
                      <div className="space-y-4 mb-6 pb-6 border-b border-border">
                        <div>
                          <p className="text-sm font-sans font-semibold text-foreground mb-1">
                            เหมาะสำหรับ:
                          </p>
                          <p className="text-gray-600 text-sm">
                            {book.suitable}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-sans font-semibold text-foreground mb-1">
                            ประโยชน์:
                          </p>
                          <p className="text-gray-600 text-sm">
                            {book.benefits}
                          </p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="fill-blue-500 text-blue-500"
                            size={16}
                          />
                        ))}
                        <span className="text-sm text-gray-600">(4.8/5)</span>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary/5 group"
                      >
                        ดูรายละเอียด
                        <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Important Note */}
      <section className="py-16 bg-yellow-50 border-t-4 border-yellow-400">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">
              📌 หมายเหตุสำคัญ
            </h3>
            <div className="bg-white p-6 rounded-lg border-l-4 border-yellow-400 text-foreground space-y-3">
              <p>
                หนังสือทั้งหมดจัดทำเพื่อการศึกษาและเป็นแนวทางทั่วไปเท่านั้น
              </p>
              <p>
                <strong>ไม่ถือเป็นคำปรึกษาทางกฎหมายเฉพาะคดี</strong> และไม่สามารถใช้แทนการปรึกษาทนายความ
              </p>
              <p className="text-sm text-gray-600">
                สำหรับปัญหาเฉพาะของคุณ โปรดติดต่อทนายความหรือผู้เชี่ยวชาญทางกฎหมายที่มีใบอนุญาต
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-[#003d99] text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-playfair font-bold mb-6">
            สนใจหนังสือเล่มใด?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            ติดต่อเราเพื่อรับข้อมูลเพิ่มเติมเกี่ยวกับหนังสือและวิธีการสั่งซื้อ
          </p>
          <Button
            size="lg"
            className="bg-white hover:bg-gray-100 text-primary font-semibold"
            asChild
          >
            <Link href="/contact">ติดต่อเรา</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container text-center text-sm text-white/70">
          <p>
            ลิขสิทธิ์ © 2024 แพลตฟอร์มความรู้กฎหมาย. สงวนสิทธิ์ทั้งหมด
          </p>
        </div>
      </footer>
    </div>
  );
}
