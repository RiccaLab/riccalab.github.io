(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // 画像が無い場合は商品名を表示
  document.querySelectorAll('.thumb img').forEach(function (img) {
    var mark = function () {
      img.parentElement.classList.add('no-image');
    };
    if (img.complete && img.naturalWidth === 0) {
      mark();
    } else {
      img.addEventListener('error', mark);
    }
  });

  document.querySelectorAll('.license-sheet img').forEach(function (img) {
    var hide = function () {
      img.parentElement.classList.add('missing');
    };
    if (img.complete && img.naturalWidth === 0) {
      hide();
    } else {
      img.addEventListener('error', hide);
    }
  });

  var year =document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
