const btnEl = document.querySelectorAll('button');
if(btnEl.length > 0) {
  const handleClick = function(e) {
    this.innerText = 'clicked';
    console.log(this.innerText);

    btnEl.forEach(function(item) {
      item.removeEventListener('click', handleClick);
    })
  }

  btnEl.forEach(function(item) {
    item.addEventListener('click', handleClick);
    console.log(item)
  })
  

}