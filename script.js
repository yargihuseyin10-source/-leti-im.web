
document.addEventListener('DOMContentLoaded',()=>{
  // Popup
  const popup=document.getElementById('popup');
  const popupText=document.getElementById('popup-text');
  const popupClose=document.getElementById('popup-close');
  const devamBtns=document.querySelectorAll('.devam-btn');
  devamBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const card=btn.closest('.card');
      popupText.textContent=card.dataset.textTr;
      popup.style.display='flex';
    });
  });
  popupClose.addEventListener('click',()=>{popup.style.display='none';});
  popup.addEventListener('click',e=>{if(e.target===popup) popup.style.display='none';});

  // Card animation
  const cards=document.querySelectorAll('.card');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('show');});
  },{threshold:0.2});
  cards.forEach(card=>observer.observe(card));

  // Sepete ekle
  const cartBtns=document.querySelectorAll('.cart-btn');
  cartBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{alert('Ürün sepete eklendi!');});
  });
});
