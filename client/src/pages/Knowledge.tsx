import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, ArrowRight, Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

/**
 * แนวคิดการออกแบบ: โมเดิร์น-มืออาชีพ
 */

const knowledgeArticles = [
  {
    id: 1,
    title: "ระบบคิดในการจัดการธุรกิจตามกฎหมาย",
    category: "ระบบคิด",
    excerpt: "วิธีการคิดและวางแผนการบริหารธุรกิจให้สอดคล้องกับกฎหมาย",
    content: "บทความนี้อธิบายถึงวิธีการคิดเชิงกฎหมายในการจัดการธุรกิจ...",
  },
  {
    id: 2,
    title: "ประสบการณ์จริงในการแก้ไขปัญหากฎหมาย",
    category: "ประสบการณ์จริง",
    excerpt: "บทเรียนจากกรณีศึกษาและประสบการณ์ในการแก้ไขปัญหา",
    content: "จากประสบการณ์ในการทำงาน เรามีบทเรียนที่สำคัญ...",
  },
  {
    id: 3,
    title: "มุมมองทางธุรกิจในการปฏิบัติตามกฎหมาย",
    category: "มุมมองธุรกิจ",
    excerpt: "วิธีการสมดุลระหว่างการบริหารธุรกิจและการปฏิบัติตามกฎหมาย",
    content: "การปฏิบัติตามกฎหมายไม่ควรเป็นอุปสรรค แต่ควรเป็นโอกาส...",
  },
  {
    id: 4,
    title: "การสร้างระบบการทำงานที่ปลอดภัยทางกฎหมาย",
    category: "ระบบการทำงาน",
    excerpt: "วิธีการออกแบบและสร้างระบบการทำงานให้ปลอดภัยทางกฎหมาย",
    content: "ระบบการทำงานที่ดีควรมีความชัดเจนและปฏิบัติตามกฎหมาย...",
  },
  {
    id: 5,
    title: "การจัดการความเสี่ยงทางกฎหมายในธุรกิจ",
    category: "การจัดการความเสี่ยง",
    excerpt: "วิธีการระบุและจัดการความเสี่ยงทางกฎหมายในธุรกิจ",
    content: "ความเสี่ยงทางกฎหมายมีหลายประเภท ต้องจัดการอย่างเหมาะสม...",
  },
  {
    id: 6,
    title: "การสื่อสารและเอกสารในการทำงาน",
    category: "การสื่อสาร",
    excerpt: "ความสำคัญของการสื่อสารและการเก็บเอกสารให้ถูกต้อง",
    content: "การสื่อสารที่ชัดเจนและการเก็บเอกสารที่เรียบร้อยเป็นสิ่งสำคัญ...",
  },
];

const categories = ["ทั้งหมด", "ระบบคิด", "ประสบการณ์จริง", "มุมมองธุรกิจ", "ระบบการทำงาน", "การจัดการความเสี่ยง", "การสื่อสาร"];

export default function Knowledge() {
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredArticles = knowledgeArticles.filter((article) => {
    const matchesCategory = selectedCategory === "ทั้งหมด" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <Link href="/knowledge" className="text-foreground hover:text-primary transition-colors font-semibold">
              องค์ความรู้
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              ติดต่อ
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary to-[#0f4a4a] text-white py-16">
        <div className="container">
          <h1 className="text-5xl font-playfair font-bold mb-4">
            องค์ความรู้
          </h1>
          <p className="text-xl text-gray-100">
            บทความเชิงแนวคิด ประสบการณ์จริง และมุมมองทางธุรกิจ
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container">
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="ค้นหาบทความ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-sans transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-foreground hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 border-l-4 border-primary"
                >
                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="text-primary" size={20} />
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-sans font-semibold rounded-full">
                        {article.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-playfair font-bold text-foreground mb-3">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <Button
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/5 group"
                      asChild
                    >
                      <Link href={`/knowledge/${article.id}`}>
                        อ่านเพิ่มเติม
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Brain size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 text-lg">
                ไม่พบบทความที่ตรงกับการค้นหา
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Important Note */}
      <section className="py-16 bg-blue-50 border-t-4 border-blue-400">
        <div className="container">
          <div className="max-w-3xl">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-4">
              📌 หมายเหตุสำคัญ
            </h3>
            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-400 text-foreground space-y-3">
              <p>
                บทความทั้งหมดในหมวดนี้เป็นการให้ความรู้เชิงแนวคิดและประสบการณ์ทั่วไป
              </p>
              <p>
                <strong>ไม่ใช่คำปรึกษากฎหมายเฉพาะคดี</strong> และไม่สามารถใช้แทนการปรึกษาทนายความ
              </p>
              <p className="text-sm text-gray-600">
                สำหรับปัญหาเฉพาะของคุณ โปรดติดต่อทนายความหรือผู้เชี่ยวชาญทางกฎหมายที่มีใบอนุญาต
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container text-center text-sm text-white/70">
          <p>
            ลิขสิทธิ์ © 2024 แพลตฟอร์มความรู้กฎหมายและสนับสนุนธุรกิจ. สงวนสิทธิ์ทั้งหมด
          </p>
        </div>
      </footer>
    </div>
  );
}
