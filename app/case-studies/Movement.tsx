import styles from "./movement.module.css";

// A shared tooth pitch keeps adjacent wheels in step as their sizes change.
function wheel(teeth: number) {
  const points = [];
  for (let i = 0; i < teeth; i++) {
    for (const [fraction, inset] of [[0, 3], [.26, 3], [.4, -3], [.68, -3]]) {
      const a = (i + fraction) * 2 * Math.PI / teeth;
      const radius = teeth * 1.5 - inset;
      points.push([radius * Math.cos(a), radius * Math.sin(a)].map(n => n.toFixed(2)).join(","));
    }
  }
  return "M" + points.join("L") + "Z";
}

function Jewel({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="11" fill="#fffdf7" stroke="#b8b2a7" />
    <circle r="6.5" fill="#d6d1ff" /><circle r="4" fill="#5542f4" />
    <circle cx="-1" cy="-1.5" r="1.6" fill="white" />
  </g>;
}

function Gear({ x, y, teeth, reverse, solid }: {
  x: number; y: number; teeth: number; reverse?: boolean; solid?: boolean;
}) {
  const radius = teeth * 1.5 - 13;
  return <g transform={`translate(${x} ${y})`}>
    <g className={styles.turn} style={{ animationDuration: teeth * .9 + "s", animationDirection: reverse ? "reverse" : "normal" }}>
      <path fill="url(#ceramic)" fillRule="evenodd" d={wheel(teeth) + (solid ? "" :
        `M-${radius} 0a${radius} ${radius} 0 1 0 ${radius*2} 0a${radius} ${radius} 0 1 0 -${radius*2} 0`)} />
      <circle r={radius + 5} fill="none" />
      {solid ? <circle r={radius - 5} fill="none" /> :
        [0,120,240].map(angle => <rect key={angle} width={radius+1} height="7" y="-3.5"
          transform={`rotate(${angle+23})`} fill="url(#ceramic)" />)}
      <circle r="14" fill="#f8f6f0" />
      <circle r="9" fill="white" /><path d="M-6 -4L6 4" strokeWidth="2.5" />
    </g>
  </g>;
}

export default function Movement() {
  return <div className={styles.movement}>
    <input type="checkbox" aria-label="Pause clockwork animation" />
    <svg viewBox="0 0 570 540" aria-hidden="true" stroke="#c3bdb2" strokeLinejoin="round">
      <defs>
        <linearGradient id="ceramic" x2=".9" y2="1">
          <stop stopColor="white"/><stop offset=".57" stopColor="#f9f8f3"/><stop offset="1" stopColor="#e2dfd9"/>
        </linearGradient>
        <path id="bridge" fillRule="evenodd" d="M321 139L392 44Q400 34 414 35L432 35L459 57Q467 66 459 77L430 114Q421 126 436 137L501 182Q510 189 530 188C564 188 565 236 539 244L463 266Q432 275 406 254L324 185Q304 166 321 139ZM367 117L405 75L419 88L380 131Z"/>
      </defs>
      <g className={styles.raised}>
        <path fill="#e2ded6" d="M50 162C68 41 219-12 332 64S538 154 524 303Q518 366 407 374L244 451L195 304C112 307 31 263 50 162Z"/>
        <Gear x={181} y={166} teeth={87} solid />
        <Gear x={332} y={151} teeth={49} reverse />
        <Gear x={182} y={166} teeth={51} />
        <Gear x={220} y={51} teeth={30} reverse />
        <Gear x={420} y={224} teeth={27} />
        <Gear x={439} y={322} teeth={40} reverse />
        <Gear x={367} y={361} teeth={15} />
        <g transform="translate(244 406)">
          <circle r="104" fill="#dedbff"/><circle r="89" fill="url(#ceramic)"/>
          <g className={styles.pulse}>
            <circle r="79" fill="#f0eeff"/>
            {Array.from({length: 10}, (_, i) => <circle key={i} r={11+i*7} stroke="#7764fa" fill="none" />)}
            {[0,120,240].map(turn => <path key={turn} transform={`rotate(${turn-65})`} d="M0 -2H87V2H0Z" fill="white" />)}
          </g>
        </g>
      </g>
      <g className={styles.raised} fill="url(#ceramic)">
        <path d="M250 381L135 345Q99 346 118 383L235 433C268 445 294 395 250 381Z"/>
        <path d="M424 292L511 301C533 303 532 340 512 338L421 326Q391 309 424 292Z"/>
        <path d="M375 352L428 392Q439 412 416 410L360 373Q351 354 375 352Z"/>
        <Jewel x={244} y={406}/><Jewel x={424} y={309}/><Jewel x={370} y={364}/>
        {[[132,365],[510,319],[417,398]].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="8" /><path d="M-5 2L5 -2" strokeWidth="3" /></g>)}
      </g>
      <g className={styles.float}>
        <use href="#bridge" y="5" fill="#3625b5"/>
        <use href="#bridge" fill="#5943fb" stroke="#9389ff"/>
        <Jewel x={346} y={162}/><Jewel x={438} y={231}/><Jewel x={422} y={60}/>
        <circle cx="523" cy="217" r="9" fill="white"/><path d="M518 219L528 215" strokeWidth="3"/>
        <circle cx="513" cy="44" r="18" fill="url(#ceramic)"/><Jewel x={513} y={44}/>
        <path fill="#5845fb" fillRule="evenodd" d="M40 419L86 410L101 418L106 443L46 456ZM65 428L90 423L92 432L67 437Z" />
        <circle cx="54" cy="436" r="5" fill="white"/>
      </g>
    </svg>
  </div>;
}
