/**
 * โลโก้บริษัท บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด
 * ใช้รูปไฟล์จาก /logo.png — วางไฟล์โลโก้ที่ client/public/logo.png
 */
import { useState } from "react";

export default function Logo({ className, size = 120 }: { className?: string; size?: number }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`rounded-full bg-[#1e3a8a] flex items-center justify-center text-white font-bold ${className}`}
        style={{ width: size, height: size }}
        title="บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด"
      >
        <span style={{ fontSize: size * 0.2 }}>LK</span>
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="บริษัท ดร.เกรียงศักดิ์และเพื่อนทนายความการบัญชี จำกัด"
      width={size}
      height={size}
      className={className}
      loading="eager"
      onError={() => setError(true)}
    />
  );
}
