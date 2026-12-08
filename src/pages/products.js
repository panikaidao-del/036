export function productspage() {
  const books = [
    {
      title: 'คำพิพากษา',
      author: 'ชาติ กอบจิตติ',
      price: '250 บาท',
      tag: 'วรรณกรรมไทย',
    },
    {
      title: 'ประชาธิปไตยบนเส้นขนาน',
      author: 'วินทร์ เลียววาริณ',
      price: '320 บาท',
      tag: 'เรื่องสั้น / ประวัติศาสตร์',
    },
    {
      title: 'สนิมสร้อย',
      author: 'รงค์ วงษ์สวรรค์',
      price: '280 บาท',
      tag: 'บันทึก / งานเขียนคลาสสิก',
    },
  ]

  document.querySelector('#app').innerHTML = `
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="font-serif text-3xl font-bold tracking-tight text-amber-950">รายการหนังสือ</h1>
        <p class="mt-1 text-stone-600">เลือกดูรายชื่อหนังสือ ผู้แต่ง และราคาของร้าน</p>
      </div>
      <a href="/cart" class="rounded-md bg-amber-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-amber-950">
        ไปรายการที่จะซื้อ
      </a>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      ${books
        .map(
          (book) => `
            <article class="flex flex-col justify-between rounded-xl border border-stone-300 bg-stone-50 p-5 shadow-xs transition hover:border-amber-800/50 hover:shadow-md">
              <div>
                <span class="inline-block rounded border border-amber-900/20 bg-amber-100/70 px-2.5 py-1 text-xs font-medium text-amber-950">
                  ${book.tag}
                </span>
                <h2 class="mt-3 font-serif text-lg font-bold text-slate-900">${book.title}</h2>
                <p class="mt-1 text-sm text-stone-600">ผู้แต่ง: ${book.author}</p>
              </div>
              <div class="mt-5 flex items-center justify-between border-t border-stone-200 pt-4">
                <span class="text-base font-bold text-amber-950">${book.price}</span>
                <a href="/cart" class="text-sm font-semibold text-amber-900 hover:underline">
                  เลือกซื้อ →
                </a>
              </div>
            </article>
          `
        )
        .join('')}
    </div>
  `
}