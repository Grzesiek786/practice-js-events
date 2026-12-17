const divEl = document.querySelectorAll('div');
if(divEl.length > 0) {
  divEl.forEach(function(item) {
    item.addEventListener('click', function(e) {
      console.log(e.currentTarget);
    })
  })
}