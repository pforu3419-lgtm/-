วิธีใส่รูปภาพสำนักงาน (Hero ด้านขวาบนหน้าแรก)

1) ให้ก็อปปี้รูปที่คุณส่งมา (รูปอาคารสำนักงานสีฟ้า)
2) วางไฟล์ไว้ที่โฟลเดอร์นี้: client/public/
3) ตั้งชื่อไฟล์เป็น: office.png

เมื่อมีไฟล์ client/public/office.png แล้ว หน้าแรก (Hero) จะดึงรูปขึ้นอัตโนมัติ

ต้นทางรูป (ไฟล์ที่คุณอัปโหลดไว้ในระบบ) — ล่าสุด:
C:\Users\USER\.cursor\projects\c-Users-USER-Downloads\assets\c__Users_USER_AppData_Roaming_Cursor_User_workspaceStorage_f537e48cfdd57163dc227874319ad676_images_518277836_1274474917379989_9086904664640671170_n-27e9d704-f0b1-4c1f-a9c9-db61663a34ac.png

คำสั่งก็อปปี้แบบบรรทัดเดียว (PowerShell):
Copy-Item "C:\Users\USER\.cursor\projects\c-Users-USER-Downloads\assets\c__Users_USER_AppData_Roaming_Cursor_User_workspaceStorage_f537e48cfdd57163dc227874319ad676_images_518277836_1274474917379989_9086904664640671170_n-27e9d704-f0b1-4c1f-a9c9-db61663a34ac.png" "C:\Users\USER\Downloads\หนังสือกฏหมาย\client\public\office.png"

หมายเหตุ:
- รองรับไฟล์ .png ตามชื่อด้านบน
- ถ้าต้องการใช้ .jpg ให้บอกผม เดี๋ยวผมปรับโค้ดให้
