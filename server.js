const express = require("express");
const app = express();

// กำหนดเนื้อหาที่จะแสดงบนหน้าเว็บ (เปลี่ยนรหัสและชื่อเป็นของคุณได้เลย)
app.get("/", (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1>ใบงานปฏิบัติการ: การสร้างและจำลอง Web Server พื้นฐาน</h1>
            <hr style="width: 50%; margin: 20px auto;">
            <h2>ข้อมูลนักศึกษา</h2>
            <p><strong>รหัสนักศึกษา:</strong> 69319011252</p>
            <p><strong>ชื่อ-นามสกุล:</strong> นางสาว กชกร โถชัย</p>
        </div>
    `);
});

// ใช้ Port จาก environment variable ที่ Render กำหนดมาให้
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
