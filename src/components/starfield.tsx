// A fixed seed keeps this server-rendered sky stable across navigation and hydration.
const stars = Array.from({ length: 170 }, (_, index) => {
  const random = (salt: number) => {
    const value = Math.sin((index + 1) * salt) * 43758.5453;
    return value - Math.floor(value);
  };
  return { x: random(12.9898) * 1600, y: random(78.233) * 1000, r: .45 + random(39.425) * .8, opacity: .18 + random(53.14) * .5 };
});

export function Starfield() {
  return <div className="starfield" aria-hidden="true"><svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
    <g fill="#e3e6ef">{stars.map((star, index) => <circle key={index} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />)}</g>
    <g fill="#eef0f7" className="sky-glints">
      <path d="M1320 129 1322 144 1337 146 1322 148 1320 163 1318 148 1303 146 1318 144Z" />
      <path d="M112 655 113.3 664 122 665 113.3 666.3 112 675 110.7 666.3 102 665 110.7 664Z" />
      <path d="M1034 806 1035.5 817 1046 818 1035.5 819.5 1034 830 1032.5 819.5 1022 818 1032.5 817Z" />
      <circle cx="1470" cy="584" r="2" /><circle cx="613" cy="61" r="1.8" />
    </g>
  </svg></div>;
}
