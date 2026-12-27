import { Thick } from './Thick';
import s from './Photographer.module.css';

export function Photographer() {
  return (
    <>
      <img className={s.full} src="/doors/photographer/door.webp" alt="" />
      <div className={s.finder}>
        <div className={s.reel}>
          <img src="/doors/photographer/playground.webp" alt="Black and white photo of a toy truck in a playground, seen through a fence" />
          <img src="/doors/photographer/van.webp" alt="White van passing behind a guardrail under a blue sky" />
          <img src="/doors/photographer/new-york.webp" alt="Black and white photo of a New York street beside a building dressed as a giant trunk" />
          <img src="/doors/photographer/plane.webp" alt="Small airplane passing a street light at dusk" />
          <img src="/doors/photographer/mowing.webp" alt="Black and white photo of a person mowing the lawn under dark leaves, seen from behind" />
          <img src="/doors/photographer/playground.webp" alt="" />
        </div>
        <span className={s.blink} data-part="blink" />
      </div>
      <img className={s.full} src="/doors/photographer/overlay.webp" alt="" />
      <div className={s.head}><Thick layers={9} depth={1.3} /></div>
      <button className={s.shutter} data-part="shutter" type="button" data-knob aria-label="Shutter button: open the door">
        <img data-part="cap" src="/doors/photographer/shutter.webp" alt="" />
      </button>
    </>
  );
}
