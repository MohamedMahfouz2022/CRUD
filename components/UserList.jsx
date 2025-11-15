"use client"; // تحديد أن هذا المكون يعمل على جانب العميل (Client Side)
import { useEffect, useState } from "react"; // استيراد هوكس useEffect و useState من React
import UserRow from "./UserRow"; // استيراد مكون صف المستخدم
import UserForm from "./UserForm"; // استيراد مكون نموذج إضافة مستخدم

export default function UserList() {
  const [users, setUsers] = useState([]); // تعريف حالة لتخزين قائمة المستخدمين

  // دالة لجلب المستخدمين من واجهة البرمجة الخلفية
  const fetchUsers = async () => {
    const res = await fetch("/api/users"); // جلب البيانات من مسار API
    const data = await res.json(); // تحويل الاستجابة إلى JSON
    setUsers(data); // تحديث حالة المستخدمين بالبيانات الجديدة
  };

  // تنفيذ جلب المستخدمين عند تحميل المكون لأول مرة فقط
  useEffect(() => {
    fetchUsers();
  }, []);

  // دالة لإضافة مستخدم جديد إلى القائمة
  const handleAdd = (u) => setUsers((prev) => [...prev, u]);
  // دالة لتحديث بيانات مستخدم موجود في القائمة
  const handleUpdate = (u) =>
    setUsers((prev) => prev.map((p) => (p.id === u.id ? u : p)));
  // دالة لحذف مستخدم من القائمة
  const handleDelete = (id) =>
    setUsers((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6">
      {/* القسم الخاص بنموذج إضافة مستخدم جديد */}
      <div className="w-full md:w-80">
        <UserForm onAdd={handleAdd} /> {/* تمرير دالة الإضافة للنموذج */}
      </div>
      {/* القسم الخاص بعرض جدول المستخدمين */}
      <div className="flex-1">
        <h2 className="text-2xl font-semibold mb-4">Users Name</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3 text-center">Age</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {/* عرض كل مستخدم في صف خاص به */}
              {users.map((u) => (
                <UserRow
                  key={u.id}
                  user={u}
                  onUpdate={handleUpdate} // تمرير دالة التحديث
                  onDelete={handleDelete} // تمرير دالة الحذف
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
