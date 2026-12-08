export function homepage() {
  document.querySelector('#app').innerHTML = `
    <section class="rounded-xl border border-stone-300 bg-stone-50 p-8 shadow-sm sm:p-10">
      <span class="inline-block rounded border border-amber-800/30 bg-amber-100/70 px-3 py-1 text-xs font-semibold tracking-wider text-amber-950">
        CLASSIC BOOKSTORE
      </span>
      <h1 class="mt-4 font-serif text-3xl font-bold tracking-tight text-amber-950 sm:text-4xl">
        ตะวัน บุ๊คสโตร์
      </h1>
      <p class="mt-4 max-w-2xl leading-relaxed text-stone-700">
        ยินดีต้อนรับสู่ร้านหนังสือออนไลน์สไตล์คลาสสิก ที่รวบรวมวรรณกรรม งานเขียนทรงคุณค่า และเรื่องเล่าที่อ่านได้ทุกยุคสมัย คัดสรรมาเพื่อให้การอ่านแต่ละเล่มเป็นช่วงเวลาที่สงบและน่าจดจำ สามารถเข้าชมรายชื่อหนังสือ ผู้แต่ง และราคาได้ทันทีที่หน้าสินค้า
      </p>
      <div class="mt-7 flex flex-wrap gap-3">
        <a href="/products" class="rounded-md bg-amber-900 px-6 py-3 text-sm font-semibold text-amber-50 shadow-xs hover:bg-amber-950">
          ไปหน้าสินค้า
        </a>
        <a href="/cart" class="rounded-md border border-stone-400 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-100">
          ดูรายการที่จะซื้อ
        </a>
      </div>
    </section>
  `
}