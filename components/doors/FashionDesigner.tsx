import s from './FashionDesigner.module.css';

export function FashionDesigner() {
  return (
    <>
      <img className={s.full} src="/doors/fashion/door.webp" alt="" />
      <div className={`${s.full} ${s.tapes}`} data-part="tapes">
        <span className={s.wood} />
      </div>
      <button className={`${s.mannequin} ${s.heart}`} data-part="heart" type="button" aria-label="Left mannequin: hand on heart" aria-pressed="false" style={{ left: '5.445%' }}>
        <img src="/doors/fashion/mannequin-body.webp" alt="" />
        <img className={s.head} src="/doors/fashion/mannequin-head.webp" alt="" />
        <span className={s.arm}>
          <img className={s.forearm} src="/doors/fashion/mannequin-fore.webp" alt="" />
          <img src="/doors/fashion/mannequin-arm.webp" alt="" />
        </span>
      </button>
      <button className={`${s.mannequin} ${s.hips}`} data-part="hips" type="button" aria-label="Middle mannequin: hands on hips" aria-pressed="false" style={{ left: '39.864%' }}>
        <img src="/doors/fashion/mannequin-body.webp" alt="" />
        <img className={s.head} src="/doors/fashion/mannequin-head.webp" alt="" />
        <span className={s.arm}>
          <img className={s.forearm} src="/doors/fashion/mannequin-fore.webp" alt="" />
          <img src="/doors/fashion/mannequin-arm.webp" alt="" />
        </span>
      </button>
      <button className={`${s.mannequin} ${s.wave}`} data-part="wave" type="button" aria-label="Right mannequin: wave" aria-pressed="false" style={{ left: '72.048%' }}>
        <img src="/doors/fashion/mannequin-body.webp" alt="" />
        <img className={s.head} src="/doors/fashion/mannequin-head.webp" alt="" />
        <span className={s.arm}>
          <img className={s.forearm} src="/doors/fashion/mannequin-fore.webp" alt="" />
          <img src="/doors/fashion/mannequin-arm.webp" alt="" />
        </span>
      </button>
      <div className={`${s.full} ${s.hoodie}`} data-part="hoodie" style={{ clipPath: 'url(#hoodie-shape)' }}>
        <svg className={s.full} viewBox="0 0 1125 2436" aria-hidden="true">
          <path id="hood" fill="none" stroke="#f7f4ea" strokeWidth="20" d="M423.1 216.0C403.5 240 386.9 266.6 380.8 297.0L380.8 297.0C377.5 313.7 389.4 329.4 397.2 342.4L397.2 342.4L385.3 348.1C362.3 359.2 349.5 379.8 336 400.4L336 400.4C325.5 416.4 313.3 429.8 304 447.1L304 447.1C283.2 485.8 266.8 525.1 252.9 567.3L252.9 567.3C218.6 670.8 196.6 777 187.5 885.8L187.5 885.8C185 914.7 184.5 980.4 194.6 995.9L194.6 995.9L206.7 1014.6L218.9 1056.2L313.7 1056.7L320.2 1030.2C323.7 1018 328.7 1007.1 338.3 998.6L338.3 998.6L365.6 941.5C491.9 922.5 621.8 922 748 942.1L748 942.1C758.9 960.6 767.6 978.2 775.6 997.5L775.6 997.5L787.7 1014.5C793.9 1028.2 796.9 1042.1 799.8 1057.8L799.8 1057.8L895.4 1057.7L902.4 1031.5C905.5 1018.5 911 1007.3 919.4 997.0L919.4 997.0C927.3 962.3 928.5 928.5 926 892.7L926 892.7C920.6 815.5 907.3 740.7 888.2 665.6L888.2 665.6C872.1 602.3 851.5 541.7 825.1 482.3L825.1 482.3C812.2 453.3 796.5 428.7 779.8 402.4L779.8 402.4C763.7 377 745.3 353.7 716.4 342.1L716.4 342.1C725.4 328.2 734.6 314.3 731.9 298.7L731.9 298.7C726.4 267.5 710.4 239.8 689.7 216.0L689.7 216.0Z" />
        </svg>
      </div>
      <img className={s.full} src="/doors/fashion/front.webp" alt="" />
      <button className={s.zipper} data-part="zipper" type="button" data-knob aria-label="Zipper: open the door">
        <span data-part="teeth" />
        <img className={s.pull} data-part="pull" src="/doors/fashion/pull.webp" alt="" />
      </button>
      <svg className={`${s.full} ${s.cross}`} viewBox="0 0 1125 2436" aria-hidden="true">
        <clipPath id="hoodie-shape" clipPathUnits="objectBoundingBox">
          <use href="#hood" transform="scale(0.000888889 0.000410509)" />
        </clipPath>
        <path fill="#7d8288" d="M806.9 1330.7L838.6 1314.0L805.4 1297.9C795.9 1293.9 786.6 1290.1 777.3 1286.6C763.7 1280.2 707.7 1256 624 1248.1C605.4 1170.5 580.4 1120.1 580.4 1120.1L561.5 1083.8L542.7 1121.4C523.1 1165.8 509 1208.6 499.3 1249.3C431.3 1256.6 381.5 1274.4 357.2 1284.7C343.7 1289.8 329.9 1295.4 315.9 1301.7L283.1 1318.3L315 1334.5C315 1334.5 341.9 1347.6 386 1360.8C417.9 1372.4 449.7 1379.8 480.7 1384.0C475 1546.5 531.1 1652.6 531.1 1652.6C564.4 1660.4 587.6 1652.6 587.6 1652.6C634.5 1560.5 646.7 1465.6 643.1 1382.0C668.3 1378.1 694 1372 719.8 1363.3C773.5 1347.8 806.9 1330.9 806.9 1330.9Z" />
      </svg>
    </>
  );
}
