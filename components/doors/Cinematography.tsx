import { Thick } from './Thick';
import s from './Cinematography.module.css';

export function Cinematography() {
  return (
    <>
      <div className={s.slab} />
      <video data-part="clip" className={`${s.screen} ${s.top}`} muted loop playsInline preload="none" poster="/doors/cinematography/frame-top.webp" aria-label="The Second Advent, silent clip">
        <source src="/doors/cinematography/clip-top.webm" type="video/webm" />
        <source src="/doors/cinematography/clip-top.mp4" type="video/mp4" />
      </video>
      <canvas data-part="static" className={`${s.static} ${s.top}`} width={360} height={270} aria-hidden="true" />
      <video data-part="clip" className={`${s.screen} ${s.middle}`} muted loop playsInline preload="none" poster="/doors/cinematography/frame-middle.webp" aria-label="The Making of The Faith Surfer, silent clip">
        <source src="/doors/cinematography/clip-middle.webm" type="video/webm" />
        <source src="/doors/cinematography/clip-middle.mp4" type="video/mp4" />
      </video>
      <canvas data-part="static" className={`${s.static} ${s.middle}`} width={360} height={270} aria-hidden="true" />
      <video data-part="clip" className={`${s.screen} ${s.bottom}`} muted loop playsInline preload="none" poster="/doors/cinematography/frame-bottom.webp" aria-label="The Making of The Faith Surfer, second silent clip">
        <source src="/doors/cinematography/clip-bottom.webm" type="video/webm" />
        <source src="/doors/cinematography/clip-bottom.mp4" type="video/mp4" />
      </video>
      <canvas data-part="static" className={`${s.static} ${s.bottom}`} width={480} height={270} aria-hidden="true" />
      <button className={s.switch} data-part="switch" type="button" aria-label="Play the clips" aria-pressed="false">
        <span className={s.logo} data-part="logo"><Thick layers={15} depth={5} shadowed={s.shadowed} /></span>
      </button>
    </>
  );
}
