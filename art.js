// Shared character drawings are reused by the landscape and detail covers.
const characters = {
  butterfly: `<g fill="none" stroke="#4b463a" stroke-width="2"><path d="M78 64Q67 38 58 43M80 64Q95 38 103 40"/></g><g class="flutter" style="--hinge:78px 73px"><path fill="#d9a050" d="M78 70C56 16 9 14 13 51c1 22 21 36 54 37-40 0-43 39-16 40 20 0 28-24 27-58Z"/><path fill="#f1cb78" d="M70 69C51 32 20 26 21 46c3 15 26 22 49 23Z"/><path fill="#b96e48" d="M70 86c-29 3-41 26-22 31 10 1 18-16 22-31Z"/><circle fill="#f7df9e" cx="42" cy="56" r="4"/></g><g class="flutter" style="--hinge:82px 73px"><path fill="#d39756" d="M81 71c21-55 70-60 69-22-1 21-19 37-58 40 43-1 47 35 18 40-20 2-32-23-29-58Z"/><path fill="#efbe77" d="M88 70c20-39 52-47 53-24-2 14-26 21-53 24Z"/><path fill="#a9634b" d="M92 88c30 1 43 24 25 30-11 3-20-14-25-30Z"/><circle fill="#f7df9e" cx="119" cy="54" r="4"/></g><ellipse cx="80" cy="82" rx="5" ry="25" fill="#463e37"/>`,
  squirrel: `<path class="tail" fill="#a4583e" d="M77 114C24 119 0 91 22 60 34 44 13 37 18 20 30-12 83 8 85 45c3 29-34 39-8 69Z"/><path fill="#cf8052" d="M30 53c8-20-11-25-4-37 12-18 48-6 51 18 7 29-34 38-33 65-23-16-23-30-14-46Z"/><path fill="#ae6145" d="M65 131c-17-23-1-54 20-59l37 5 12 41c8 16-48 26-69 13Z"/><path fill="#db9d6e" d="M100 77c24 2 30 33 17 47-9 9-23 5-24-9Z"/><path fill="#b86d4b" d="M86 57 83 24q20 2 24 23l12-20q15 14 9 27c25 12 23 35 2 41-24 9-54-14-44-38Z"/><path fill="#e5b18b" d="M122 71c9-5 20-5 26 1 3 13-15 22-28 15Z"/><circle cx="123" cy="62" r="3.4" fill="#322b26"/><circle cx="146" cy="73" r="3" fill="#322b26"/><path fill="#806148" d="M130 103h22q-6 25-15 19-6-5-7-19Z"/><path fill="#524937" d="M127 106q2-13 14-12 11 1 13 12Z"/><path d="m141 96 3-6" stroke="#524937" stroke-width="2"/><path d="M109 94q10 15 24 13" fill="none" stroke="#a85b41" stroke-width="8" stroke-linecap="round"/>`,
  beaver: `<path fill="#65564b" d="M69 113C22 80 4 94 6 112c3 20 39 24 68 15Z"/><path stroke="#9a8270" stroke-width="1.5" d="m19 102 18 18m-3-21 19 20m-32-2 21-15m-12 22 23-15"/><path fill="#8e674f" d="M52 111c-4-36 25-51 50-44 39-8 57 16 53 43-5 31-98 29-103 1Z"/><path fill="#ac8561" d="M64 102q21 16 73 11c-1 17-62 23-73-11Z"/><circle fill="#77543f" cx="103" cy="59" r="11"/><circle fill="#c19472" cx="103" cy="59" r="5"/><path fill="#a77c5a" d="M91 78c0-23 34-30 50-14 10 7 17 22 10 33-10 15-62 8-60-19Z"/><ellipse fill="#d0ac82" cx="138" cy="88" rx="19" ry="12"/><path class="sleep-eye" d="M111 75q5 6 10 0" fill="none" stroke="#352e27" stroke-width="2"/><circle class="wake-eye" cx="116" cy="76" r="2.4" fill="#352e27"/><ellipse fill="#514036" cx="151" cy="83" rx="6" ry="4"/><path fill="#f2dfb8" d="M138 94h9v9h-9Z"/><path d="M91 106q8 9 26 6" fill="none" stroke="#735540" stroke-width="8" stroke-linecap="round"/>`,
  mouse: `<path d="M70 119C45 137 14 135 15 116c0-10 10-14 18-10" fill="none" stroke="#b8847d" stroke-width="4" stroke-linecap="round"/><path fill="#a29a92" d="M55 115c-2-32 26-45 49-31q27 20 13 38c-16 10-60 12-62-7Z"/><path fill="#c6b7a5" d="M83 103q21-6 31 12c-3 14-29 16-31-12Z"/><g class="mouse-ear"><circle cx="78" cy="64" r="18" fill="#9a908c"/><circle cx="78" cy="64" r="11" fill="#c9938c"/><circle cx="109" cy="57" r="20" fill="#aca099"/><circle cx="110" cy="57" r="13" fill="#d2a198"/></g><path fill="#b8aaa0" d="M76 74c7-20 39-25 55-5l22 17q8 10-10 15c-32 15-78-3-67-27Z"/><circle cx="120" cy="77" r="3.2" fill="#372f2c"/><circle cx="153" cy="88" r="4" fill="#885c59"/><path d="m134 89 22-6m-21 11 24 4" stroke="#725a55" stroke-width="1" fill="none"/>`,
  sign: `<path fill="#785640" d="m76 53 12 1-2 85-13 2Z"/><path fill="#bea275" d="m14 40 111-7 24 17-20 25-116 4Z"/><path fill="#a8875c" d="m13 70 116-4 20-16-20 25-116 4Z"/><path fill="none" stroke="#94744f" d="M22 46q32-1 54-4m22 23 28-3" stroke-width="1.5"/><text x="76" y="59" text-anchor="middle" fill="#483827" font-size="15" font-family="Georgia,serif" transform="rotate(-3 76 59)">About Me</text><circle cx="25" cy="61" r="2" fill="#70583d"/>`
};
function character(kind) {
  return `<svg viewBox="0 0 160 145" aria-hidden="true">${characters[kind]}</svg>`;
}

const palettes = [
  ['#304e44','#406655','#53785d','#608367'],
  ['#537b68','#739278','#90a57c','#a6b488'],
  ['#688a78','#85a186','#a5b694','#bcc7a3']
];
let seed = 291;
function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function crown(x,y,w,h,palette) {
  let out = '';
  for(let i=0;i<14;i++){
    const cx=x+(random()-.5)*w, cy=y+(random()-.5)*h;
    const rx=64+random()*94, ry=25+random()*46;
    out+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${palette[i%4]}" transform="rotate(${random()*45-22} ${cx} ${cy})"/>`;
    if(i%2===0) out+=`<ellipse cx="${cx}" cy="${cy+ry*.25}" rx="${rx*.72}" ry="${ry*.67}" fill="#122f26" opacity=".23" filter="url(#grain)"/>`;
  }
  return out;
}
function fern(x,y,size,shade) {
  return `<g transform="translate(${x} ${y}) scale(${size})"><g class="fern" fill="${shade}">${[-44,-22,0,22,44].map((angle,i)=>`<path transform="rotate(${angle}) scale(${1-Math.abs(i-2)*.13})" d="M0 2Q-11-37 0-82 12-61 4-51l9-8Q13-40 4-34l11-7Q12-25 3-22l8-5Q13-12 0 2Z"/>`).join('')}</g></g>`;
}
function trees(count, color, opacity, start, stride) {
  return Array.from({length:count},(_,i)=>{
    const x=i*stride-60, y=start+random()*140, h=630+random()*620;
    return `<path fill="${color}" opacity="${opacity}" d="M${x-30} 1970q29-${h/2} 10-${h}l30-40q2 ${h/2} 37 ${h/2+30}Z"/><ellipse cx="${x}" cy="${y}" rx="${65+random()*55}" ry="${100+random()*90}" fill="${color}" opacity="${opacity}"/>`;
  }).join('');
}
const forest = document.getElementById('forest');
forest.innerHTML = `
<defs>
 <filter id="grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" seed="8" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2 -1.11"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <radialGradient id="warm"><stop stop-color="#ecd19e"/><stop offset="1" stop-color="#9c684b"/></radialGradient>
 <linearGradient id="air" x2="0" y2="1"><stop stop-color="#e8e8d2"/><stop offset=".44" stop-color="#c2ceab"/><stop offset="1" stop-color="#91a88e"/></linearGradient>
</defs>
<path fill="url(#air)" d="M0 0h1200v2110H0Z"/>
<g id="far"><circle cx="750" cy="356" r="205" fill="#f0edc7" opacity=".74"/>${trees(16,'#849e8a',.26,880,87)}<path fill="#b6c5a5" d="M0 1610q260-155 566-31t634-26v490H0Z"/></g>
<g id="middle">${trees(9,'#698a76',.33,1080,166)}${crown(29,1260,300,160,palettes[2])}${crown(1180,1130,320,200,palettes[2])}</g>
<path fill="#77865d" d="M0 1803q180-53 423 4t414-12q190-34 363 30v293H0Z"/>
<path fill="#917559" d="M0 2044q164-45 346-14t357 17q308-75 497-9v822H0Z"/>
<path fill="#79604f" d="M0 2105q270 65 489 15t711-42v782H0Z"/>
<path fill="#655246" d="M0 2301q267 90 488 39t712-17v537H0Z"/>
<path fill="#59493f" d="M0 2695q259 69 522 5t678 27v133H0Z"/>
<path fill="#3d382e" opacity=".37" filter="url(#grain)" d="M0 2044q164-45 346-14t357 17q308-75 497-9v822H0Z"/>
<path fill="#80624d" d="M562 375c85 190 58 318 116 430 42 76 141 122 256 126-107 48-228 24-296-41 35 246 107 651 89 805-12 127 38 221 215 278-123 22-222-31-267-70 12 125 79 223 165 339-101-47-178-144-219-266-61 118-155 234-269 267 134-128 152-181 172-318-87 57-195 74-330 54 206-67 291-148 313-281 28-165-32-367-40-498-187-27-263-113-302-244 116 102 212 147 296 133-15-168 13-326-14-468C340 597 220 535 193 459c103 50 167 72 240 60-28-108-42-173-27-262l87-48Z"/>
<path fill="#a78364" d="M474 363c-9 219 59 343 42 558-20 246 75 599 42 802-9 105-33 141-64 203 107-59 138-154 132-244-8-137-63-423-72-616-9-182 32-262-32-491Z"/>
<path fill="#322f29" opacity=".55" filter="url(#grain)" d="M587 634q46 111 69 281c31 234 99 613 72 776-12 127 43 225 189 270-207-22-251-132-265-268-18-177-56-360-75-504-31-217 18-383 10-555Z"/>
<g fill="none" stroke="#674f40" stroke-width="4" opacity=".55" stroke-linecap="round"><path d="M610 923q-11 112 10 230t22 183m-107 95q38 208 8 284m110-221q21 91 16 161m-263-694q52 27 94 20m161-172q80 81 196 76"/></g>
<path fill="#80624d" d="M534 1205q-125 68-303 49 108-13 185-74l113-81Z"/>
<path fill="#977457" d="M429 1184q-70 56-165 66 123 9 263-52l-6-40Z"/>
<path fill="#53785d" d="M613 715q96-76 240-31-66 69-232 46Z"/><path d="M620 724q101-32 209-32" stroke="#95aa7a" fill="none" stroke-width="3"/>
<g id="near">${crown(465,286,302,165,palettes[1])}${crown(64,293,480,480,palettes[0])}${crown(1132,248,430,430,palettes[0])}${crown(309,500,490,310,palettes[1])}${crown(940,500,290,290,palettes[1])}${crown(23,854,250,380,palettes[0])}${crown(1110,802,370,320,palettes[0])}${crown(17,1340,340,160,palettes[0])}${crown(1190,1450,318,340,palettes[0])}</g>
<g fill="#e5d2a1">${Array.from({length:52},()=>{const x=100+random()*1000,y=140+random()*1800;return `<circle class="pollen" style="animation-delay:-${random()*11}s" cx="${x}" cy="${y}" r="${1+random()*3}"/>`}).join('')}</g>
<path fill="#638986" d="M687 1960q49-53 199-39 148 9 139 52-7 41-163 50-183 13-175-63Z"/>
<path fill="#8ca6a0" d="M712 1956q47-39 161-29 97 5 109 28-43 32-156 36-103 8-114-35Z"/>
<ellipse class="ripple" cx="850" cy="1961" rx="82" ry="17" fill="none" stroke="#d2ded0" stroke-width="2"/>
<ellipse cx="850" cy="1961" rx="113" ry="24" fill="none" stroke="#bbcec0" stroke-width="2" opacity=".6"/>
<g fill="#597154">${Array.from({length:35},()=>{const x=random()*1200,y=1870+random()*153;return `<path d="M${x} ${y}q-15-15-12-28 11 5 14 17 5-15 14-21 3 13-16 32Z"/>`}).join('')}</g>
${fern(145,1950,1.38,'#506d52')}${fern(280,2015,.84,'#465e49')}${fern(1081,1995,1.82,'#425a48')}${fern(1008,1879,.9,'#687c54')}
<path fill="#443b35" d="M492 2060c13-52 81-53 109-15 13 17 18 47 0 63-24 29-19 106 14 158l-66 23c-26-79-40-147-36-198-16-7-22-18-21-31Z"/>
<path fill="#473931" d="M324 2601c-38-36-29-118 22-180 42-52 100-70 157-105 63-39 151-49 234-22 81 27 141 103 148 180 5 53-13 102-55 130-82 47-427 48-506-3Z"/>
<path fill="url(#warm)" d="M350 2574c-30-40-16-105 31-152 50-51 154-106 252-106 108 0 201 73 220 147 14 59-11 109-58 131-104 23-370 29-445-20Z"/>
<path fill="#947054" d="M350 2574q111-49 491-19l-46 39q-294 32-445-20Z"/>
<path d="M503 2358q28 38 61 62t17 51m145-127q-28 35-28 81" fill="none" stroke="#8a624c" stroke-width="7" stroke-linecap="round"/>
<g fill="#795540"><path d="M712 2498h105v11H712Zm7 8h7v45h-7Zm81 0h7v45h-7Z"/><path d="M442 2525h74v13h-74Zm7 9h7v39h-7Zm52 0h7v39h-7Z"/></g>
<path d="M759 2359v51" stroke="#634737" stroke-width="3"/><circle cx="759" cy="2428" r="34" fill="#f5d897" opacity=".24" class="light"/><path fill="#9d684d" d="m747 2411 24 0 10 22h-44Z"/><ellipse cx="759" cy="2433" rx="19" ry="4" fill="#f5d897"/>
<g fill="#af8b68" opacity=".7">${Array.from({length:95},()=>{const x=random()*1200,y=2065+random()*775;return (x>310&&x<890&&y>2290&&y<2645)?'':`<ellipse cx="${x}" cy="${y}" rx="${3+random()*10}" ry="${2+random()*4}" transform="rotate(-16 ${x} ${y})"/>`;}).join('')}</g>
`;
