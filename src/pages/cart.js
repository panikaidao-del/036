export function cartpage() {
  document.querySelector('#app').innerHTML = `
    <section class="rounded-xl border border-stone-300 bg-stone-50 p-8 shadow-sm">
      <h1 class="font-serif text-3xl font-bold tracking-tight text-amber-950">รายการที่จะซื้อ</h1>
      <p class="mt-1 text-stone-600">หนังสือที่เลือกเตรียมสั่งซื้อ</p>

      <div class="mt-6 rounded-xl border border-dashed border-stone-400 bg-stone-100/70 p-6 text-center">
        <p class="font-medium text-stone-800">ยังไม่มีหนังสือในรายการที่จะซื้อ</p>
        <p class="mt-1 text-sm text-stone-600">กลับไปเลือกหนังสือเล่มที่สนใจได้ที่หน้าสินค้า</p>
        <a href="/products" class="mt-4 inline-block rounded-md bg-amber-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-amber-950">
          กลับไปเลือกหนังสือ
        </a>
      </div>
    </section>
  `
}