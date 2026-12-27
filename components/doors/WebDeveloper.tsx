import { Thick } from './Thick';
import s from './WebDeveloper.module.css';

export function WebDeveloper() {
  return (
    <>
      <img className={s.full} src="/doors/web-developer/door.webp" alt="" />
      <div className={s.search} aria-hidden="true">
        <span data-part="typed">web development</span>
        <i className={s.caret} />
      </div>
      <button className={s.game} data-part="game" type="button" aria-label="Runner game. Press to jump.">
        <canvas data-part="screen" />
      </button>
      <div className={s.head} style={{ left: '17.067%', top: '67.939%' }}><Thick layers={15} depth={3} shadowed={s.shadowed} /></div>
      <div className={s.head} style={{ left: '38.622%', top: '80.480%', animationDelay: '-1.5s' }}><Thick layers={15} depth={3} shadowed={s.shadowed} /></div>
      <div className={s.head} style={{ left: '59.111%', top: '67.713%', animationDelay: '-3s' }}><Thick layers={15} depth={3} shadowed={s.shadowed} /></div>
    </>
  );
}
