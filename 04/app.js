const divEl = document.querySelectorAll('div');
const bodyEl = document.querySelector('body');

if(divEl.length > 0) {
  divEl.forEach(function(item) {
    item.addEventListener('click', function(e) {
      e.currentTarget.classList.add('clicked');
      console.log(e.currentTarget);
    })
  })
}

if(bodyEl) {
  const removeClass = function(e) {
    if(e.currentTarget === e.target) {
      divEl.forEach(function(item) {
        item.classList.remove('clicked');
      })
      console.log('clicked was delete');
    }
  }
  bodyEl.addEventListener('click', removeClass);
}


