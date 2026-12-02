/* ============================================
   script.js — 个人网站的交互脚本
   作用：让页面"动起来"，核心是操作 DOM + 监听事件
   要学的三件事：querySelector、classList、addEventListener
   ============================================ */

// 1. 汉堡菜单：点击按钮，展开/收起手机端的导航
// document.querySelector 用来选中页面上的元素（按 CSS 选择器）
const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#navLinks");

// addEventListener 用来"监听"某个事件，这里监听"点击"
hamburger.addEventListener("click", function () {
  // classList.toggle：如果菜单有 .open 类就移除，没有就加上（来回切换）
  navLinks.classList.toggle("open");
});

// 2. 点击任意导航链接后，自动收起手机菜单（更符合使用习惯）
navLinks.addEventListener("click", function (e) {
  // 如果点击的是 <a> 链接（标签名是 A），就收起菜单
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

// 3. 暗色模式切换
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {
  // document.documentElement 就是 <html> 元素
  // getAttribute 读取它的 data-theme 属性值
  const current = document.documentElement.getAttribute("data-theme");

  if (current === "dark") {
    // 已经是暗色，就切回亮色（移除属性）
    document.documentElement.removeAttribute("data-theme");
    themeBtn.textContent = "暗色";
  } else {
    // 否则切成暗色
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.textContent = "亮色";
  }
});

// 4.（进阶，可先跳过）导航栏滚动高亮：当前滚到哪个板块，就高亮对应菜单
// 原理：监听滚动事件，算出每个板块的位置，判断当前在哪一屏
const sections = document.querySelectorAll(".section, .hero");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  let currentId = "";

  // 遍历每个板块，看它是否滚过了视口上方
  sections.forEach(function (section) {
    // getBoundingClientRect 返回元素位置，top 是距离视口顶部的距离
    if (section.getBoundingClientRect().top <= 120) {
      currentId = section.getAttribute("id");
    }
  });

  // 给对应的导航链接加高亮
  navAnchors.forEach(function (a) {
    a.style.color = ""; // 先清掉所有高亮
    if (a.getAttribute("href") === "#" + currentId) {
      a.style.color = "var(--primary)"; // 当前板块对应的链接变主题色
    }
  });
});
