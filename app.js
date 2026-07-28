const products=[
{name:'توپ فوتبال حرفه‌ای',price:'۱,۸۹۰,۰۰۰ تومان',icon:'⚽'},
{name:'کفش ورزشی حرفه‌ای',price:'۳,۴۵۰,۰۰۰ تومان',icon:'👟'},
{name:'ست دمبل ورزشی',price:'۲,۲۵۰,۰۰۰ تومان',icon:'🏋️'},
{name:'کوله‌پشتی ورزشی',price:'۱,۳۵۰,۰۰۰ تومان',icon:'🎒'},
{name:'راکت تنیس',price:'۲,۹۰۰,۰۰۰ تومان',icon:'🎾'},
{name:'لباس ورزشی',price:'۱,۱۰۰,۰۰۰ تومان',icon:'👕'}
];
let cart=0;
function render(){
document.getElementById('app').innerHTML=`
<header class="header"><div class="container nav"><div class="logo">SPORTMAX</div><nav><a href="#home">خانه</a><a href="#products">محصولات</a><a href="#account">حساب کاربری</a></nav><button class="btn" onclick="login()">ورود / ثبت‌نام</button></div></header>
<main id="home"><section class="hero"><div class="container"><h1>قدرتت را بیشتر کن</h1><p>فروشگاه آنلاین لوازم ورزشی با محصولات منتخب برای ورزشکاران</p><a class="btn" href="#products">مشاهده محصولات</a></div></section>
<section class="section" id="products"><div class="container"><h2>محصولات پیشنهادی</h2><div class="products">${products.map((p,i)=>`<article class="card"><div class="pic">${p.icon}</div><h3>${p.name}</h3><div class="price">${p.price}</div><div class="actions"><button class="btn" onclick="addCart()">افزودن به سبد</button><button class="btn outline" onclick="alert('جزئیات محصول به‌زودی اضافه می‌شود')">جزئیات</button></div></article>`).join('')}</div></div></section>
<section class="section" id="account"><div class="container"><div class="card"><h2>حساب کاربری</h2><p>ثبت‌نام و ورود با ایمیل در مرحله بعد به سایت اضافه می‌شود.</p><button class="btn" onclick="login()">ورود / ثبت‌نام با ایمیل</button></div></div></section></main>
<div class="cart">🛒 سبد خرید: <span id="count">${cart}</span></div><footer class="footer">© 2026 SPORTMAX — فروشگاه لوازم ورزشی</footer>`;
}
function addCart(){cart++;document.getElementById('count').textContent=cart;alert('محصول به سبد خرید اضافه شد');}
function login(){alert('سیستم ورود و ثبت‌نام با ایمیل در مرحله بعد فعال می‌شود.');}
render();
