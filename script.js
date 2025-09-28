
document.addEventListener('DOMContentLoaded',()=>{
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); history.pushState(null,'',`#${id}`); }
    });
  });
  const TG_CHANNEL = "https://t.me/PandaShop_Poizon";
  const params = new URLSearchParams(window.location.search);
  const utm = params.toString();
  document.querySelectorAll(`a[href^="${TG_CHANNEL}"]`).forEach(link=>{ if(utm) link.href = TG_CHANNEL + (TG_CHANNEL.includes('?')?'&':'?') + utm; });

  // Order form → open manager chat + share prefilled text
  const form = document.getElementById('order-form');
  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    const handle = form.querySelector('input[name="handle"]').value.trim();
    const phone = form.querySelector('input[name="phone"]').value.trim();
    const msg = form.querySelector('textarea[name="msg"]').value.trim();
    const text = encodeURIComponent(`Заявка PandaShop%0AИмя: ${name}%0ATG: @${handle}%0AТелефон: ${phone}%0AЗапрос: ${msg}`);
    window.open("https://t.me/manager_PandaShop_Poizon?start=1", "_blank", "noopener");
    setTimeout(()=>{ window.open(`https://t.me/share/url?url=&text=${text}`, "_blank", "noopener"); }, 500);
  });

  // Reviews form → share to TG reviews channel
  const rform = document.getElementById('review-form');
  rform?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const n = rform.querySelector('input[name="rname"]').value.trim();
    const p = rform.querySelector('input[name="rprod"]').value.trim();
    const t = rform.querySelector('textarea[name="rtext"]').value.trim();
    const text = encodeURIComponent(`Отзыв PandaShop%0AИмя: ${n}%0AПокупка: ${p}%0AТекст: ${t}`);
    window.open(`https://t.me/share/url?url=https://t.me/Panda_Otziv_Poizon&text=${text}`, "_blank", "noopener");
  });
});
