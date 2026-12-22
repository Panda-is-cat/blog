// 左右目录折叠按钮：状态保存在 localStorage 中。
(function () {
  var root = document.documentElement
  var storageKeys = {
    nav: "doc-nav-collapsed",
    toc: "doc-toc-collapsed"
  }

  function updateButton(button, kind, collapsed) {
    var labels = {
      nav: collapsed ? "展开左侧目录" : "折叠左侧目录",
      toc: collapsed ? "展开右侧目录" : "折叠右侧目录"
    }
    button.setAttribute("aria-expanded", collapsed ? "false" : "true")
    button.setAttribute("aria-label", labels[kind])
    button.setAttribute("title", labels[kind])
  }

  function updateButtons(kind, collapsed) {
    document.querySelectorAll('[data-sidebar-toggle="' + kind + '"]').forEach(function (button) {
      updateButton(button, kind, collapsed)
    })
  }

  function setCollapsed(kind, collapsed) {
    root.classList.toggle(storageKeys[kind], collapsed)
    try {
      localStorage.setItem(storageKeys[kind], collapsed ? "1" : "0")
    } catch (error) {}
    updateButtons(kind, collapsed)
  }

  function setup() {
    document.querySelectorAll("[data-sidebar-toggle]").forEach(function (button) {
      var kind = button.getAttribute("data-sidebar-toggle")
      var collapsed = root.classList.contains(storageKeys[kind])
      updateButton(button, kind, collapsed)
      button.addEventListener("click", function () {
        setCollapsed(kind, !root.classList.contains(storageKeys[kind]))
      })
    })
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup)
  } else {
    setup()
  }
})()
