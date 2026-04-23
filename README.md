Bu loyiha Node.js, Express, Socket.IO, React va MongoDB yordamida yaratilgan real vaqt rejimida ishlaydigan chat ilovasi.

## Xususiyatlar
- Real vaqt rejimida shaxsiy xabarlar (Socket.IO)
- Foydalanuvchi ro'yxatdan o'tishi (faqat username)
- Xabarlar tarixini saqlash (MongoDB)
- Telegram uslubidagi qorong'u rejim (Dark Mode)
- To'liq o'zbek tilidagi interfeys

## O'rnatish yo'riqnomasi

### 1. Backendni sozlash
1. `server` papkasiga kiring: `cd server`
2. Kutubxonalarni o'rnating: `npm install`
3. `.env` faylini tekshiring va MongoDB ulanish qatorini sozlang.
4. Serverni ishga tushiring: `npm start`

### 2. Frontendni sozlash
1. `client` papkasiga kiring: `cd client`
2. Kutubxonalarni o'rnating: `npm install`
3. Ilovani ishga tushiring: `npm run dev`

### 3. MongoDB Sozlash
Loyiha sukut bo'yicha `mongodb://localhost:27017/telegram-clone` manziliga ulanadi. MongoDB xizmati ishlayotganiga ishonch hosil qiling.

## Socket.IO Tushuntirish
Socket.IO quyidagi voqealarni (events) boshqaradi:
- `registerUser`: Foydalanuvchini socket ID bilan bog'laydi.
- `sendPrivateMessage`: Xabarni serverga yuboradi, server uni MongoDB ga saqlaydi va qabul qiluvchiga yuboradi.
- `getChatHistory`: Ikki foydalanuvchi orasidagi xabarlar tarixini yuklaydi.
- `userConnected/userDisconnected`: Foydalanuvchilarning onlayn holatini kuzatadi.
