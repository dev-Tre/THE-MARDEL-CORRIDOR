// A flat drawing turned sideways would vanish, so each head is a stack of the same picture, a few pixels thick.
const LAYERS = 15;
const DEPTH = 3; // percent of the artboard's width

for (const head of document.querySelectorAll('.head')) {
  for (let i = 0; i < LAYERS; i++) {
    const layer = document.createElement('i');
    layer.style.transform = `translateZ(${(i / (LAYERS - 1) - 0.5) * DEPTH}cqw)`;
    // One soft shadow is enough; fifteen would add up to black.
    if (i === 0) layer.className = 'shadowed';
    head.append(layer);
  }
}
