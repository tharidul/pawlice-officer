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
  const group=(x,y,scale,shape)=>`<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${4/scale}">${shape}</g>`
  const tick=(x,y)=>circle(x,y,19,mint)+path(`M${x-9} ${y}l7 7 12 -14`)
  const cross=(x,y)=>circle(x,y,18,pink)+path(`M${x-7} ${y-7}l14 14m0 -14l-14 14`)
  const clock=(x,y,r)=>circle(x,y,r,white)+path(`M${x} ${y-r*.58}v${r*.58}l${r*.43} ${r*.22}`)+dot(x,y,3)
  const glass=(x,y)=>circle(x,y,23,blue)+whiteLine(`M${x-15} ${y}q1 -12 13 -14`)+path(`M${x+17} ${y+17}l14 14`,ink,9)
  const person=(x,y,color)=>circle(x,y,12,color)+path(`M${x-20} ${y+34}q2 -33 20 -26q18 -7 20 26Z`,color)
  const lock=path('M58 61V42A22 22 0 0 1 102 42V61H91V42A11 11 0 0 0 69 42V61Z',white)+
    box(43,55,74,54,10,gold)+dot(80,77,7)+path('M80 80V93',ink,6)
  const globe=circle(77,65,44,blue)+path('M77 21C37 47 43 87 77 109C111 87 117 47 77 21ZM34 65H120M43 39Q77 53 111 39M43 91Q77 77 111 91','none',3)
  const photo=box(30,22,100,84,10)+box(39,31,82,58,4,blue)+circle(58,48,9,gold)+path('M39 86L65 60L76 71L95 47L121 72V89H39Z',mint)
  const folder=path('M27 94V33Q27 24 36 24H62L76 38H126Q133 38 133 46V98Z',orange)+
    path('M27 53H136L128 105H34Z',gold)
  const server=(y,color)=>box(33,y,94,26,7,color)+dot(47,y+13,3)+dot(58,y+13,3)+path(`M90 ${y+13}h24`)
  const phone=box(50,12,60,106,10)+box(56,28,48,70,3,blue)+path('M74 20H86M77 108H83')
  const lightning=path('M89 12L41 71H71L61 116L119 49H86Z',gold)
  const pin=path('M80 113Q40 69 42 49A38 38 0 1 1 118 49Q120 69 80 113Z',pink)+circle(80,50,17)
  const play=path('M69 47L98 65L69 83Z',white)
  const pointer=path('M91 63L136 85L119 90L128 107L116 113L106 95L95 109Z',white)
  const nodes=path('M80 42V63M37 79V63H123V79')+box(58,15,44,28,6,gold)+
    box(21,79,32,29,6,white)+box(64,79,32,29,6,white)+box(107,79,32,29,6,white)+path('M80 63V79')
  const hourglass=path('M48 24Q48 51 72 64Q48 79 48 105H112Q112 79 88 64Q112 51 112 24Z',white)+
    path('M58 39H102Q98 50 80 59Q62 50 58 39ZM56 101Q80 75 104 101Z',gold,0)+
    box(39,14,82,10,5,orange)+box(39,105,82,10,5,orange)+path('M80 64V73M80 82v1','none',3)
  const lines=path('M54 47H100M54 62H100M54 77H77')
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
      circle(109,35,18,pink)+path('M101 35H117','none',5),
    // Privacy choices and records
    'PRV-01': box(27,31,105,46,23,mint)+circle(106,54,17)+
      path('M56 108L26 87L56 66V79Q107 76 119 113Q92 91 56 96Z',white),
    'PRV-02': group(-1,12,.9,folder)+clock(108,54,32)+path('M96 15H120M108 15V21'),
    'PRV-03': sheet+lines+glass(103,83)+path('M92 85H113M92 76H105','none',3),
    'PRV-04': box(22,29,113,74,9)+person(50,57,blue)+path('M81 49H120M81 64H111')+
      path('M73 105L79 86L124 41L138 55L93 100Z',gold)+path('M79 86L93 100M114 51L128 65'),
    'PRV-05': box(31,17,89,78,5)+path('M31 39H120V21Q119 17 114 17H37Q31 17 31 23Z',mint)+
      path('M61 39V95M91 39V95M31 57H120M31 76H120','none',3)+
      path('M89 62H110V88H126L100 116L73 88H89Z',blue),
    'PRV-06': path('M34 34V90C34 114 120 114 120 90V34Z',blue)+
      path('M34 58C34 82 120 82 120 58M34 80C34 104 120 104 120 80')+
      '<ellipse cx="77" cy="34" rx="43" ry="16" fill="white"/>'+circle(111,88,25,gold)+path('M104 78V98M118 78V98',ink,7),

    // Orders and advertising
    'LAW-01': path('M23 49H121L107 105H39Z',gold)+path('M46 50L64 19M100 50L82 19','none',8)+
      path('M53 66L58 89M73 66V89M93 66L88 89')+circle(117,50,23,pink)+path('M104 50H130M117 37V63'),
    'LAW-02': box(19,35,121,55,15,ink)+box(19,27,121,55,15,mint)+
      circle(48,54,19,gold)+path('M54 46Q41 42 42 51Q42 54 49 54Q61 55 53 63H42M48 41V68M80 54H117M106 44L117 54L106 64')+pointer,
    'LAW-03': path('M27 53L80 15L133 53V109H27Z',blue)+box(47,22,67,68,4)+
      path('M59 36H94M59 48H102M59 60H85')+path('M27 53L80 86L133 53V109H27Z',white)+tick(112,92),
    'LAW-04': box(27,15,98,98,12)+circle(44,32,6,lilac)+path('M59 31H99')+
      box(45,56,53,41,3,pink)+box(41,49,61,13,3,gold)+path('M71 50V96M71 49Q47 43 58 38Q65 34 71 49Q78 34 85 38Q96 43 71 49')+
      path('M96 51H126L142 67L120 89L96 65Z',gold)+dot(106,60,3),
    'LAW-05': group(-2,16,.96,envelope)+group(57,-3,.69,pin),

    // Security
    'SEC-01': path('M27 50H70V30L107 63L70 96V77H27Z',mint)+group(64,13,.68,lock)+path('M15 46H20M11 57H19'),
    'SEC-02': path('M42 40V20M63 40V20')+box(28,38,49,32,8,white)+path('M52 70V90Q52 112 82 109T111 79','none',7)+
      box(88,41,46,39,9,blue)+path('M100 54V65M122 54V65')+alert(87,33),
    'SEC-03': box(30,23,99,87,10)+path('M30 49H129V33Q129 23 119 23H40Q30 23 30 33Z',pink)+
      path('M50 14V32M107 14V32M46 66H55M69 66H78M46 85H55M69 85H78')+group(60,41,.67,lock),
    'SEC-04': sheet+path('M55 37H72M55 51H94')+path('M27 66H92L115 87L92 108H27Z',mint)+circle(93,87,4)+
      path('M52 77L42 87L52 97M68 77L78 87L68 97'),
    'SEC-05': box(22,21,116,87,8,lilac)+box(34,33,92,63,4)+path('M22 21L34 33M138 21L126 33M22 108L34 96M138 108L126 96')+
      group(31,21,.62,lock)+path('M122 14L38 115','none',6),
    'SEC-06': box(21,39,99,51,23)+circle(42,64,8,mint)+path('M58 64H94','none',8)+
      path('M85 36H118V20L142 45L118 70V55H85Z',gold)+eye(102,93),
    'SEC-07': circle(78,65,34,white)+person(78,54,gold)+
      path('M31 59Q34 16 88 15L90 6L112 26L84 36L86 26Q52 24 31 59ZM126 70Q125 111 72 115L70 124L47 104L75 94L73 104Q108 104 126 70Z',mint),
    'SEC-08': box(33,18,74,93,4)+path('M33 18L83 30V119L33 111Z',blue)+dot(69,72,4)+
      path('M95 53H117V38L143 65L117 93V78H95Z',pink),
    'SEC-09': clock(74,63,46)+path('M74 24V31M35 63H42M74 96V102M106 63H113')+
      path('M128 71A23 23 0 1 1 103 101Q135 105 128 71Z',lilac),
    'SEC-10': circle(57,59,32,gold)+circle(47,59,10)+path('M85 48H137V75H121V65H109V75H96V69H85Z',gold)+clock(103,93,24),
    'SEC-11': person(42,41,pink)+person(114,41,blue)+person(78,66,gold)+
      path('M78 40V20M60 20H96M60 20V27M96 20V27')+tick(117,96),
    'SEC-12': path('M26 76H49V88H110V76H133V111H26Z',blue)+
      path('M66 78V51H44L79 14L115 51H93V78Z',white)+tick(112,84),
    'SEC-13': box(38,15,86,99,8,white)+path('M54 15V114M30 32H46M30 53H46M30 74H46M30 95H46')+
      path('M68 34H109M68 57H104M68 81H110',ink,10)+path('M68 98H92'),

    // Search
    'SEO-01': browser+circle(79,76,22,mint)+path('M67 75L76 84L93 66','none',5),
    'SEO-02': path('M40 95V57M113 95V57M31 100H49M104 100H122','none',7)+
      box(21,44,113,32,4,white)+path('M25 76L47 44H67L45 76ZM69 76L91 44H111L89 76Z',orange)+
      circle(43,32,10,pink)+circle(112,32,10,pink),
    'SEO-03': group(-6,11,.9,sheet)+group(27,11,.9,sheet)+
      path('M61 41L81 54L95 27L110 54L132 41L122 79H69Z',gold)+path('M71 67H124')+dot(95,56,4),
    'SEO-04': path('M79 22V111M61 111H97','none',8)+
      path('M38 23H128V57H38L20 40Z',white)+path('M31 65H118L138 82L118 99H31Z',mint)+
      path('M49 40H99M53 82H108'),
    'SEO-05': nodes+group(45,19,.45,globe),
    'SEO-06': box(26,32,90,80,5,lilac)+box(36,23,90,80,5,blue)+box(46,14,90,80,5)+
      path('M60 32H120M60 47H120M60 62H95')+alert(112,92),
    'SEO-07': box(22,25,116,81,9,white)+path('M22 53V35Q22 25 32 25H128Q138 25 138 35V53Z',gold)+
      path('M34 39H51M62 39H104M53 65H105M79 65V95M70 95H88','none',6),
    'SEO-08': box(23,23,75,70,6,white)+box(30,32,61,16,4,pink)+path('M35 60H77M35 73H60')+
      box(64,45,75,70,6,white)+box(71,54,61,16,4,pink)+path('M76 83H118M76 96H105'),
    'SEO-09': box(20,21,116,90,10)+path('M35 40H102','none',7)+box(32,57,91,39,5,gold)+
      path('M43 69H105M43 83H90')+glass(109,84),
    'SEO-10': browser+path('M41 61H101M41 75H87M41 89H74','none',5)+pointer,
    'SEO-11': link('M70 80L57 93A19 19 0 0 1 30 66L49 47Q61 35 76 48',mint)+
      link('M90 49L103 36A19 19 0 0 1 130 63L111 82Q99 94 84 81',blue)+path('M58 66H103',ink,7)+question(108,94),
    'SEO-12': path('M22 86Q71 59 138 86L120 104H40Z',gold)+
      path('M68 76Q74 49 61 36L70 33Q88 49 80 76Z',orange)+
      path('M64 35Q36 40 24 61Q15 32 49 26Q34 20 29 17Q52 7 65 23Q90 4 107 28Q85 25 76 35Q98 36 98 55Q79 43 64 35Z',mint)+
      path('M20 103Q31 94 45 103T70 103T95 103T120 103T144 103')+group(80,18,.43,sheet),
    'SEO-13': sheet+path('M51 30H74M58 55L70 67M70 55L58 67M88 55L100 67M100 55L88 67M65 91Q79 76 93 91'),
    'SEO-14': path('M26 97V69Q26 33 62 33H99V14L137 47L99 80V61H66Q55 61 55 73V97Z',blue)+
      path('M26 110H55M72 96H131M99 85L112 96L99 107','none',5),
    'SEO-15': box(18,20,105,70,7,white)+box(26,28,89,50,3,lilac)+
      path('M68 91V105M47 106H86','none',7)+path('M39 42H92M39 56H75')+group(55,28,.76,phone)+path('M104 63H124M104 75H117'),
    'SEO-16': globe+path('M18 44L36 26V37H65V52H36V62ZM139 84L121 66V77H92V92H121V102Z',white),
    'SEO-17': path('M40 25H60M40 25V102H60M120 25H100M120 25V102H100','none',8)+
      box(56,42,48,47,6,gold)+path('M65 42Q65 13 80 13Q95 13 95 42')+tick(113,95),
    'SEO-18': photo+glass(99,79)+path('M83 86L94 73L102 82L111 72L118 85','none',3),
    'SEO-19': box(21,22,72,84,7,white)+path('M35 40H74M35 55H69M35 70H60M35 85H58')+
      box(101,22,34,84,7,white)+circle(97,68,28,gold)+path('M85 68H110M98 55L111 68L98 81','none',5),

    // Performance
    'SPD-01': server(19,white)+server(52,blue)+server(85,white)+clock(111,88,26),
    'SPD-02': group(-3,20,.88,photo)+path('M80 28H102L80 50H102M110 12H129L110 30H129','none',5),
    'SPD-03': group(-1,16,.83,photo)+group(50,3,.73,hourglass),
    'SPD-04': box(31,14,95,101,7)+box(41,25,75,39,4,blue)+path('M43 62L64 44L74 54L87 38L114 62Z',mint)+
      path('M44 81H88M44 97H79M110 71V109M99 82L110 71L121 82M99 98L110 109L121 98'),
    'SPD-05': browser+box(19,36,122,29,6,pink)+path('M33 50H86M112 44L125 57M125 44L112 57M39 79H83M39 91H68')+
      path('M102 68H120V88H132L111 112L90 88H102Z',gold),
    'SPD-06': hourglass+path('M22 42H35M15 59H44M24 76H36')+group(72,42,.57,lightning),
    'SPD-07': circle(75,61,44,white)+circle(75,61,32,pink)+path('M75 41V63M75 73V75','none',7)+pointer,
    'SPD-08': photo+path('M43 47V35H56M103 35H116V47M43 73V85H56','none',5)+group(72,48,.57,phone),
    'SPD-09': path('M32 20H122V108H32Z',gold)+path('M77 20V74M69 28H77M77 37H85M69 46H77M77 55H85','none',6)+
      box(64,65,26,31,7,white)+dot(77,84,4)+path('M22 52H48M39 43L48 52L39 61M133 52H107M116 43L107 52L116 61'),
    'SPD-10': server(36,white)+server(68,blue)+path('M38 26Q77 -1 117 25L99 24M117 25L113 10M122 103Q81 128 42 104L60 104M42 104L46 119'),
    'SPD-11': box(28,19,102,91,10)+path('M43 88L67 38L90 88M54 71H80','none',8)+clock(111,84,25),
    'SPD-12': box(22,26,115,79,9,ink)+box(35,34,89,63,4,lilac)+play+
      whiteLine('M28 38V43M28 55V60M28 72V77M28 88V93M131 38V43M131 55V60M131 72V77M131 88V93')+cross(118,94),
    'SPD-13': path('M24 27L60 40L98 25L136 38V110L98 97L60 112L24 99Z',mint)+
      path('M60 40L98 25V97L60 112Z',white)+path('M25 75L59 88L101 60L135 74','none',6)+group(26,1,.68,pin),
    'SPD-14': path('M28 28H55Q49 7 68 7Q87 7 81 28H104V53Q125 48 125 65Q125 82 104 76V104H80Q87 83 68 83Q50 83 55 104H28V78Q49 85 49 66Q49 48 28 55Z',lilac)+
      group(65,45,.61,lightning)
  }
  return art
})()
