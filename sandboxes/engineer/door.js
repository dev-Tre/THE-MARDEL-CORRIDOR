{
  // Moves the three cream dots around the circuit like current.
  // The rest of the door's motion is in style.css.
  const wire = document.getElementById('wire');
  const dots = [...document.querySelectorAll('#current circle')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const SPEED = 170; // artboard pixels a second
  const SOURCE = 80; // the stretch inside the AC source, where a dot is out of sight
  const TOP = 325.4;
  // Parts the current goes into and comes back out of, as left and right edges on the top wire.
  const PARTS = [[457, 545], [629, 721]];

  const length = wire.getTotalLength();
  const lap = length + SOURCE;
  const wireStart = wire.getPointAtLength(0).x;
  const home = dots.map((dot) => ({ x: dot.cx.baseVal.value, y: dot.cy.baseVal.value }));

  let frame = 0;
  let began = 0;

  function hidden(point) {
    return point.y === TOP && PARTS.some(([left, right]) => point.x > left && point.x < right);
  }

  function move(now) {
    began ||= now;
    const travelled = ((now - began) / 1000) * SPEED;
    dots.forEach((dot, i) => {
      const at = (home[i].x - wireStart + travelled) % lap;
      const point = wire.getPointAtLength(Math.min(at, length));
      dot.setAttribute('cx', point.x);
      dot.setAttribute('cy', point.y);
      dot.style.visibility = at > length || hidden({ x: point.x, y: Math.round(point.y * 10) / 10 }) ? 'hidden' : 'visible';
    });
    frame = requestAnimationFrame(move);
  }

  function update() {
    cancelAnimationFrame(frame);
    began = 0;
    if (!reduced.matches) {
      frame = requestAnimationFrame(move);
      return;
    }
    dots.forEach((dot, i) => {
      dot.setAttribute('cx', home[i].x);
      dot.setAttribute('cy', home[i].y);
      dot.style.visibility = 'visible';
    });
  }

  reduced.addEventListener('change', update);
  update();
}
