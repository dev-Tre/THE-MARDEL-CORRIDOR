import s from './IndustrialDesigner.module.css';

// Only drawings of released work belong here, because this repository is public.
const DRAWINGS = ['twist-top.webp'];

export function IndustrialDesigner() {
  // The first drawing comes again at the end, so the loop has no jump.
  const roll = [...DRAWINGS, DRAWINGS[0]];
  return (
    <>
      <img className={s.full} src="/doors/industrial/door.webp" alt="" />
      <div className={s.glass}>
        <div className={s.drawings}>
          <div className={s.roll}>
            {roll.map((file, i) => <img key={i} src={`/doors/industrial/${file}`} style={{ top: `${i * -100}%` }} alt="" />)}
          </div>
        </div>
        <img src="/doors/industrial/lettering.webp" alt="" />
      </div>
      <img className={s.plate} src="/doors/industrial/plate.webp" alt="" />
    </>
  );
}
