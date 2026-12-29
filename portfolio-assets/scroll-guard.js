/* Inside an embedded 3D view, the mouse wheel belongs to the view: it never scrolls the page around it.
   Panels in the view that have their own scrollbar still scroll, and stop at their ends. Ctrl + wheel is left alone. */
addEventListener('wheel', function (e) {
  if (window.self === window.top || e.ctrlKey) return;
  for (var n = e.target; n && n.nodeType === 1 && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) {
      var atEnd = e.deltaY > 0 ? n.scrollTop + n.clientHeight >= n.scrollHeight - 1 : n.scrollTop <= 0;
      if (!atEnd) return;
    }
  }
  e.preventDefault();
}, { passive: false, capture: true });
