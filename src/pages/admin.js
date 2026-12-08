export function adminpage() {
  document.querySelector('#app').innerHTML = `
    <section class="rounded-xl border border-stone-300 bg-stone-50 p-8 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="rounded border border-stone-300 bg-white px-3 py-1 text-xs font-semibold tracking-wider text-stone-700">ADMIN PANEL</span>
          <h1 class="mt-3 font-serif text-3xl font-bold tracking-tight text-amber-950">หน้าแอดมิน</h1>
          <p class="mt-1 text-stone-600">จัดการข้อมูลร้านหนังสือและรายการหนังสือ</p>
        </div>
        <a href="/" class="rounded-md border border-stone-400 bg-white px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-100">
          กลับหน้าแรก
        </a>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div class="rounded-xl border border-stone-300 bg-white p-4">
          <p class="text-xs font-medium text-stone-500">จำนวนหนังสือในระบบ</p>
          <p class="mt-1 text-2xl font-bold text-amber-950">3 เล่ม</p>
        </div>
        <div class="rounded-xl border border-stone-300 bg-white p-4">
          <p class="text-xs font-medium text-stone-500">สถานะร้าน</p>
          <p class="mt-1 text-2xl font-bold text-emerald-800">เปิดให้บริการ</p>
        </div>
        <div class="rounded-xl border border-stone-300 bg-white p-4">
          <p class="text-xs font-medium text-stone-500">โหมดโครงสร้าง</p>
          <p class="mt-1 text-2xl font-bold text-stone-800">4 หน้า</p>
        </div>
      </div>
    </section>
  `
}