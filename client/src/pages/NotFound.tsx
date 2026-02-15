import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-playfair font-bold text-primary mb-4">
          404
        </h1>
        <h2 className="text-4xl font-playfair font-bold text-foreground mb-4">
          ไม่พบหน้านี้
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md">
          ขออภัย หน้าที่คุณกำลังมองหาไม่มีอยู่ หรืออาจถูกย้ายไปแล้ว
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white"
          asChild
        >
          <Link href="/">
            กลับไปหน้าแรก
          </Link>
        </Button>
      </div>
    </div>
  );
}
