import './style.css'
import { homepage } from './pages/home.js'
import { productspage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'

const path = window.location.pathname

if (path === '/') {
  homepage()
} else if (path === '/products') {
  productspage()
} else if (path === '/cart') {
  cartpage()
} else if (path === '/admin') {
  adminpage()
} else {
  document.querySelector('#app').innerHTML = `
    <section class="rounded-xl border border-stone-300 bg-stone-50 p-8 text-center shadow-sm">
      <p class="text-sm font-bold text-amber-900">404</p>
      <h1 class="mt-1 font-serif text-3xl font-bold text-slate-900">ไม่พบหน้า</h1>
      <p class="mt-2 text-stone-600">ไม่พบหน้าที่คุณต้องการ (${path})</p>
      <a href="/" class="mt-6 inline-block rounded-md bg-amber-900 px-6 py-3 text-sm font-semibold text-amber-50 hover:bg-amber-950">
        กลับหน้าแรก
      </a>
    </section>
  `
}