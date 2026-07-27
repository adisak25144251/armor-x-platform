export default function UnauthorizedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
        Access Denied
      </p>

      <h1 className="mt-4 text-4xl font-black">
        ไม่มีสิทธิ์เข้าถึง
      </h1>

      <p className="mt-4 text-neutral-600">
        บัญชีนี้ไม่มีสิทธิ์สำหรับฟังก์ชันที่ร้องขอ
      </p>
    </main>
  );
}