crud-app/
├─ app/
│  ├─ api/
│  │  └─ users/
│  │     ├─ route.js        ← API Routes
│  ├─ page.js               ← الواجهة الرئيسية
│  ├─ globals.css
├─ components/
│  ├─ UserForm.jsx          ← لإضافة مستخدم
│  ├─ UserList.jsx          ← لعرض المستخدمين
│  ├─ UserRow.jsx           ← صف مستخدم واحد
├─ package.json
├─ tailwind.config.js
├─ postcss.config.js




# الخطوة 1: إنشاء مشروع Next.js
# افتح الطرفية واكتب الأوامر التالية لإنشاء مشروع جديد باسم crud-app وتثبيت الحزم المطلوبة:

npx create-next-app@latest crud-app
cd crud-app
npm install
npm install uuid
npm install tailwindcss postcss autoprefixer
npx tailwindcss init -p 