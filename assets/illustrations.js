// Local SVG parts in a 160 × 130 frame. The card supplies the outline and topic color.
const checkArt = (() => {
  const ink='#171821', white='#fff', gold='#ffda67', orange='#ffac5c',
        pink='#ff91a8', blue='#8ec8ff', mint='#81e2be', lilac='#bcafff'
  const path=(d,fill='none',width=4)=>`<path d="${d}" fill="${fill}" stroke-width="${width}"/>`
  const box=(x,y,w,h,r,fill=white)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
  const circle=(x,y,r,fill=white,width=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${width}"/>`
  const dot=(x,y,r=4)=>circle(x,y,r,ink,0)
  const whiteLine=d=>`<path stroke="white" stroke-width="3" d="${d}"/>`
  const star=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/30})">`+
    path('M0 -30 10 -10 32 -7 16 9 20 31 0 20 -20 31 -16 9 -32 -7 -10 -10Z',gold,120/r)+'</g>'
  const alert=(x,y)=>circle(x,y,20,pink)+path(`M${x} ${y-10}v11`,ink,5)+dot(x,y+9,2.8)
  const question=(x,y)=>circle(x,y,21,gold)+path(`M${x-7} ${y-6}c0 -10 17 -9 14 1q-1 4 -7 6v2`)+dot(x,y+11,2.6)
  const eye=(x,y)=>path(`M${x-29} ${y}q29 -36 58 0q-29 36 -58 0Z`,white)+circle(x,y,10,blue)+dot(x,y,5)+circle(x-2,y-2,2,white,0)
  const link=(d,color)=>path(d,'none',19)+`<path d="${d}" stroke="${color}" stroke-width="10"/>`
  const cookie=path('M90 18A47 47 0 1 0 121 68Q100 70 101 50Q80 47 90 18Z','#f5b467')+
    path('M40 77Q56 111 93 98Q56 119 40 77Z','#dd8748',0)+
    whiteLine('M38 56Q41 38 60 31')+dot(57,48,6)+dot(48,76,5)+dot(81,68,6)+dot(72,90,4)
  const sheet=path('M40 15H95L118 38V111H40Z',white)+path('M95 15V38H118',blue)
  const browser=box(26,22,108,84,11)+path('M26 45H134')+dot(39,34,3)+dot(50,34,3)+dot(61,34,3)
  const envelope=box(27,30,106,73,10)+path('M30 98L68 61H92L130 98',blue)+
    path('M29 35L72 70Q80 76 88 70L131 35',white)
  const code=path('M60 62L47 74L60 86M100 62L113 74L100 86M86 57L74 91')
  const art = {
    // Privacy
    'CHK-05': cookie+dot(107,23,4)+dot(121,41,5)+box(76,79,65,35,18,mint)+circle(123,96.5,12),
    'CHK-01': link('M88 46L104 30A18 18 0 0 1 130 56L111 75Q100 86 88 76',blue)+
      link('M69 87L53 103A18 18 0 0 1 27 77L46 58Q57 47 69 57',white)+
      path('M46 23L58 35M76 14V31M103 96L115 108M85 101V116'),
    'CHK-04': sheet+path('M55 41H77M55 55H99M55 69H79M55 83H68')+
      '<g transform="translate(65 52) scale(.56)">'+cookie+'</g>'+dot(127,66,3),
    'CHK-06': envelope+path('M59 15L96 15L114 33L82 65L50 33Z',pink)+
      circle(72,28,4)+path('M85 28L74 47M91 43h.1','none',5)+
      box(97,75,39,38,9,mint)+path('M106 93L114 101L127 87'),
    'CHK-07': box(33,19,89,94,8)+box(56,11,43,17,6,gold)+circle(57,52,9,blue)+
      path('M42 80Q43 65 57 65Q71 65 72 80Z',blue)+path('M83 46H107M83 59H102M47 95H79')+question(114,90),
    'CHK-08': path('M40 40L50 87H120L135 40Z',blue)+path('M21 24H36L50 87H120')+
      circle(62,103,9)+circle(109,103,9)+path('M73 52L61 63L73 74M97 52L109 63L97 74M89 49L81 77')+question(110,30),
    'CHK-17': path('M37 54L37 17L65 34Q80 30 95 34L123 17V54Q143 114 80 114Q17 114 37 54Z',gold)+
      path('M45 32L54 39L45 44ZM115 32L106 39L115 44Z',pink,0)+
      dot(61,64,5)+dot(98,64,5)+path('M75 73H85L80 78Z',ink)+path('M67 81Q73 88 80 78Q87 88 93 81')+eye(114,97),
    'CHK-20': path('M37 40H110L103 109Q102 115 95 115H53Q45 115 44 107Z',lilac)+
      path('M57 34V24Q57 18 63 18H84Q90 18 90 24V34')+box(28,31,91,13,5)+
      path('M58 58L61 98M76 58V98M94 58L91 98')+circle(114,83,25)+circle(114,76,8,pink)+path('M99 100Q114 75 129 100Q115 114 99 100Z',pink),
    'GAP-01': path('M25 84Q59 86 80 58L93 41L81 32L127 23L133 69L118 58Q90 105 28 105Z',mint)+
      path('M49 30H72L88 46V69L72 85H49L33 69V46Z',pink)+box(43,52,35,11,4),

    // Legal
    'CHK-10': path('M39 14H115V111L102 102L90 111L77 102L64 111L52 102L39 111Z',white)+
      path('M54 33H83M96 33H101M54 47H75M96 47H101M54 65H97M54 79H66')+
      circle(111,86,28,gold)+path('M120 75C99 66 96 86 111 86S123 105 101 97M111 68V104'),
    'CHK-02': sheet+path('M54 41H78M54 55H99M54 70H70M64 80H55V98H64M79 80H88V98H79')+
      path('M86 104L91 85L124 52L138 66L105 99Z',gold)+path('M91 85L105 99M115 61L129 75')+path('M86 104L89 96L94 101Z',ink),
    'CHK-03': path('M31 42L80 17L129 42V94L80 116L31 94Z',orange)+path('M31 42L80 65L129 42L80 17Z',gold)+
      path('M80 65V116M56 30L105 54V74L115 69V49L67 24Z',white)+circle(54,85,26)+path('M39 81H57Q70 81 65 94H54M48 72L39 81L48 90'),
    'CHK-09': box(69,10,24,15,5,blue)+path('M81 25V31M112 40L122 28M117 23L128 33')+
      circle(79,72,44,pink)+circle(79,72,34)+path('M79 39V47M46 72H53M79 98V104M105 72H112M79 53V72L94 82')+dot(79,72,4)+
      circle(43,89,20,mint)+path('M35 83A10 10 0 1 1 34 94M34 76V85H43'),
    'CHK-11': path('M38 25H121Q132 25 132 37V84Q132 94 120 94H82L58 112V94H38Q27 94 27 83V37Q27 25 38 25Z',white)+
      star(79,55,23)+star(45,62,12)+star(113,57,12)+question(118,95),
    'CHK-12': path('M51 71L76 69L86 103Q87 112 78 112H70Q64 112 62 106Z',blue)+
      path('M44 41H69L114 19V93L69 77H44Q25 77 25 59Q25 41 44 41Z',white)+
      path('M69 41L114 19V93L69 77Z',pink)+path('M125 37L132 30M128 54H141M125 71L136 77')+question(103,91),
    'CHK-16': box(32,48,96,59,4)+box(44,69,24,38,3,blue)+box(79,69,36,24,3,mint)+
      path('M39 23H121L135 48Q135 69 108 55Q94 69 80 55Q66 69 52 55Q25 69 25 48Z',pink)+
      path('M58 23L52 55Q66 69 80 55V23ZM102 23L108 55Q135 69 135 48L121 23Z',white)+question(111,91),
    'CHK-18': envelope+circle(110,88,28,pink)+
      path('M97 88H123M112 77L123 88L112 99','none',5),
    'CHK-19': box(26,23,108,84,7)+box(36,33,88,58,3,blue)+circle(57,50,9,gold)+
      path('M36 85L66 62L78 72L100 49L124 74V91H36Z',mint)+question(115,94),
    'GAP-11': path('M79 38V23')+circle(79,17,8,pink)+box(21,54,119,28,9,lilac)+
      box(32,33,97,68,18)+box(44,45,73,35,14,ink)+
      whiteLine('M63 57V67M98 57V67')+path('M72 89Q79 96 88 89')+
      path('M97 72H127Q139 72 139 84V92Q139 104 127 104H118L106 115V104H97Q87 104 87 92V84Q87 72 97 72Z',mint)+dot(101,88,3)+dot(113,88,3)+dot(125,88,3),

    // Security
    'GAP-05': path('M43 70V44A29 29 0 0 1 101 44V47H86V44A14 14 0 0 0 58 44V70Z',white)+
      box(30,56,84,56,10,gold)+dot(70,78,8)+path('M70 78V94','none',7)+
      '<g transform="translate(77 55) scale(.51)">'+cookie+'</g>',
    'GAP-03': browser+code+path('M116 66L142 110H90Z',gold)+path('M116 82V92')+dot(116,101,2.7),
    'GAP-04': box(44,17,85,72,7,lilac)+box(34,27,85,72,7,blue)+box(24,37,85,72,7)+
      circle(49,65,10,pink)+path('M33 92Q48 66 64 92Z',pink)+path('M73 62H94M73 74H88')+eye(112,91),
    'GAP-06': path('M63 53L105 11L132 38L119 51L106 38L98 46L106 54L95 65L87 57L79 65A29 29 0 1 1 63 53Z',gold)+
      circle(46,88,9,white)+whiteLine('M34 73Q41 61 54 62')+path('M102 82L121 101M121 82L102 101','none',7),
    'GAP-07': path('M24 95V34Q24 26 33 26H63L75 39H121Q129 39 129 48V98Z',orange)+
      box(54,17,62,73,6)+path('M65 32H103M65 45H93')+
      path('M24 99L35 61H139L126 103Q125 109 118 109H31Q24 109 24 99Z',gold)+
      path('M76 93V66H62L86 43L109 66H95V93Z',mint),
    'GAP-08': browser+path('M44 68L55 79M55 68L44 79M77 68L88 79M88 68L77 79M56 94Q66 84 76 94')+
      alert(119,86),
    'GAP-12': envelope+path('M102 61L119 55L136 61V80Q136 99 119 111Q102 99 102 80Z',mint)+
      path('M110 80L117 87L129 73'),

    // Site speed and search
    'GAP-09': path('M19 90H88Q103 88 104 63V57Q104 42 116 42Q131 42 131 58V83Q133 107 108 107H54Q34 107 19 90Z',gold)+
      path('M110 45L104 29M123 44L130 30')+dot(103,26,5)+dot(131,28,5)+
      path('M110 60Q114 63 117 59M123 59Q126 62 129 59M115 72Q120 77 124 72','none',3)+
      circle(63,60,36,orange)+path('M63 96C27 94 25 45 58 44C87 43 86 81 65 78C49 76 52 58 63 61')+
      whiteLine('M37 49Q42 35 57 32')+path('M15 42H24M10 53H19'),
    'GAP-10': circle(70,57,41,white)+circle(70,57,31,blue)+
      path('M46 56L70 35L94 56H89V76H52V56Z',white)+path('M65 76V62H76V76Z',gold)+
      path('M99 87L109 97','none',10)+path('M103 102L116 89L138 109Q141 114 129 122Q126 125 122 121Z',ink)+
      circle(109,35,18,pink)+path('M101 35H117','none',5)
  }
  return art
})()
