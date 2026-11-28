# MILLIY — Xizmatlar platformasi

Yangilangan marketplace ko‘rinishidagi xizmatlar katalogi. Sayt telefon va kompyuter ekranlariga moslangan.

## Nimalar bor?
- 60 ta xizmat turi va 12 ta asosiy kategoriya.
- Har bir katalog xizmati uchun alohida surat manzili; rasm yuklanmasa tegishli zaxira rasm ishlatiladi.
- Katalog boshlang‘ich tartibi har safar aralashtiriladi; qidiruv, kategoriya filtri va “yana ko‘rish” ishlaydi.
- Yorug‘ va qorong‘i ko‘rinish, UZ/RU/EN tanlagichi, mobil pastki menyu.
- Xizmatga qarab o‘zgaradigan buyurtma savollari.
- Ism-familiya, telefon, viloyat, tuman, manzil, muddat, aloqa turi, budjet, izoh maydonlari.
- Google Maps qidiruv oynasi, GPS joylashuv tugmasi va Google Maps ulashish havolasini qo‘shish maydoni.
- Yordamchi chat.
- Telegramga ariza yuborish uchun Node.js serveri.
- Telegram admin boti orqali yangi xizmat qo‘shish (`/addservice`).

## Muhim eslatma: Google Maps va GPS
Google Maps iframe brauzerda ko‘rinishi uchun internet kerak bo‘ladi. GPS joylashuvini olish uchun sayt HTTPS manzilda yoki `localhost`da ochilishi shart. Agar xarita ichidagi oynani brauzer bloklasa, “Google Mapsni ochish” havolasi xaritani alohida oynada ochadi. Google Maps ulashish havolasini ham formaga kiritish mumkin.

## Lokal ishga tushirish
1. Kompyuterda Node.js o‘rnatilgan bo‘lsin.
2. Terminalda loyiha papkasiga kiring.
3. `npm install` buyrug‘ini bajaring.
4. `.env.example` faylidan `.env` nusxa yarating va Telegram sozlamalarini kiriting.
5. `npm start` buyrug‘ini bajaring.
6. Brauzerda `http://localhost:3000` manzilini oching.

## Telegram sozlamalari
`.env` faylida quyidagilarni kiriting:
- `TELEGRAM_BOT_TOKEN` — Telegram bot tokeni.
- `TELEGRAM_CHAT_ID` — arizalar borishi kerak bo‘lgan chat ID.
- `TELEGRAM_ADMIN_ID` — xizmat qo‘shishga ruxsat berilgan admin ID.
- `TELEGRAM_WEBHOOK_SECRET` — webhook maxfiy kaliti.

Webhookni HTTPS domeningizga ulash uchun `set-webhook.js` skriptidan foydalaning. Tokenlar va maxfiy kalitlarni ommaviy ZIP yoki GitHub repozitoriyasiga joylamang.

## Joylashtirish
Bu loyiha server talab qiladi. Netlify yoki GitHub Pages kabi faqat statik hostingda Telegramga ariza yuborish va botdan xizmat qo‘shish endpointlari ishlamaydi. Node.js qo‘llaydigan hostingga joylashtiring; domen HTTPS bo‘lsin.

## Xavfsizlik
Buyurtma formasiga pasport seriyasi/raqami, bank karta raqami, parol yoki boshqa maxfiy ma’lumotlarni kiritishni so‘ramang. Sug‘urta yoki hujjat xizmatlari bo‘yicha kerakli hujjatlar keyinchalik xavfsiz rasmiy tartibda aniqlashtiriladi.
