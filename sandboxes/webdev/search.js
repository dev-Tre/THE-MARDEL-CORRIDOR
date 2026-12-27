// Types the words into the search bar, lets the gold shine for a while, clears them and starts again.
{
  const typed = document.getElementById('typed');
  const words = typed.textContent;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timer = 0;

  function type(count) {
    typed.textContent = words.slice(0, count);
    // A little unevenness, so it feels like someone's hands.
    if (count < words.length) timer = setTimeout(type, 90 + Math.random() * 110, count + 1);
    else timer = setTimeout(clear, 7000, count - 1);
  }

  function clear(count) {
    typed.textContent = words.slice(0, count);
    if (count > 0) timer = setTimeout(clear, 45, count - 1);
    else timer = setTimeout(type, 900, 1);
  }

  function begin() {
    clearTimeout(timer);
    if (reduced.matches) typed.textContent = words;
    else type(0);
  }

  reduced.addEventListener('change', begin);
  begin();
}
