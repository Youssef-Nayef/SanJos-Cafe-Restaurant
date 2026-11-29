const menuBtn = document.querySelector('#menuBtn');
const navLinks = document.querySelector('#navLinks');
const header = document.querySelector('header');

// فتح وإغلاق القائمة عند الضغط على الزر
menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// إغلاق القائمة عند اختيار أي رابط
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// تغيير خلفية الهيدر وإغلاق القائمة تلقائياً عند التمرير
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  navLinks.classList.remove('active');
});

// إغلاق القائمة تلقائياً عند الضغط في أي مكان خارجها
document.addEventListener('click', (e) => {
  if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('active');
  }
});