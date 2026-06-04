(function() {
  let btn = null;
  let currentRange = null;

  function showBtn(x, y) {
    if (!btn) {
      btn = document.createElement('div');
      btn.className = 'float-btn';
      btn.innerText = '高亮';
      btn.onclick = () => {
        if (currentRange) {
          let span = document.createElement('span');
          span.className = 'highlight-marker';
          try {
            currentRange.surroundContents(span);
          } catch(e) {
            console.log('高亮失败', e);
          }
          currentRange = null;
          btn.style.display = 'none';
        }
      };
      document.body.appendChild(btn);
    }
    btn.style.display = 'block';
    btn.style.left = x + 'px';
    btn.style.top = (y - 30) + 'px';
    setTimeout(() => { if (btn) btn.style.display = 'none'; }, 3000);
  }

  document.addEventListener('mouseup', function(e) {
    let sel = window.getSelection();
    if (sel && !sel.isCollapsed && sel.toString().trim()) {
      currentRange = sel.getRangeAt(0).cloneRange();
      showBtn(e.clientX, e.clientY);
    }
  });
})();
