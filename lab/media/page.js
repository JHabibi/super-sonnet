(() => {
  var __defProp = Object.defineProperty;
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // ../../vendor/pixelfx/src/fx/impacts/hit-spark.js
  var exports_hit_spark = {};
  __export(exports_hit_spark, {
    create: () => create,
    meta: () => meta
  });

  // ../../vendor/pixelfx/src/fx/spawn/poof.js
  var exports_poof = {};
  __export(exports_poof, {
    create: () => create2,
    meta: () => meta2
  });

  // ../../hooks/clawd-frames.ts
  var BOX = { width: 37, height: 23 };
  var FRAMES = [
    "77g1578g117922199223b9821j9223l92213b4157bg11nb4153co317fg417j241bj241hj241lj241",
    "78g153a41579g213bk113cg113d6119d313cd711jc223lc2217eg11ne3157fj217hi117ig217k231bk231hk231lk231",
    "78g153a41579g213bk113cg113d6119d313cd711jc223lc2217eg21nf3157gj217ii117jg117k231bk231hk231lk231",
    "o4214o5414q651477g15s731478g11o8714l9211n9115o93117922199223b9821j9223la6113c4157bk213dn113em113fk117gg317j241bj241hj241lj241",
    "t0154o5614n6115o631177g15n741178k11l96117922199223b9821j9223la2113c4157bg213dk317gg317j241bj241hj241lj241",
    "77g1578g21xa2143b4157a2219a223ba821ja223la221wb4143ck11nc215vc514pd115vd4143dm21pe9147fi11pf7147gk317j241bj241hj241lj241",
    "77g1578g217a2219a223ba821ja223la2213c4157cg113dk317gg11ng415zh1147hk21yi214lj611xj214wk214vl2147j241bj241hj241lk231qm614",
    "77g1578g213a4157a2113b6119a223ba821ja223la221nb4153co217ek117fg41zj214xk214vl2147j241bj241hj241lj241qm614",
    "b3415l3415a5115b4421l4421p5115a6511f6615l6511a7g21a9e11aa121ba223da821la223na121zg114yh214862d2ace71xi214wj214vk214ql6148j1429j141cj241ij241mj241",
    "d8c15d9c21qa215qb211sb115p9142qc311db231fb233hb631nb233pd212rd211pe312se111pf412dec31zh114984b2dhg21yi214xj2149j222dj221jj221nj621wk2148l312cl311il311ml711vl2148m212cm211im211mm211qm614",
    "d9c15dac21dc221fc223hc621nc223dec21pf315zg114yh214dgf31sg132xi214994b2djc11pj412wj2149k212dk211jk211nk211vk2148l312cl311il311ml311ql6148m212cm211im211mm211",
    "d9c15dac21dc221fc223hc621nc223dec11pe315dff31zh114yi214994b2dic21xj2149k212dk211jk211nk211wk2148l312cl311il311ml311pj432vl2148m212cm211im211mm211qm614",
    "d9c15dac21dc221fc223hc621nc223dec21pe422zh114sg132yi214994b2dgf41xj2149k212dk211jk211nk511wk2148l312cl311il311ml311vl2148m212cm211im211mm211qm614",
    "d9c15dac21dc221fc223hc621nc223dec11pe315dff31zh114yi214994b2dic21xj2149k212dk211jk211nk211wk2148l312cl311il311ml311pj432vl2148m212cm211im211mm211pm411tm314",
    "d9c15dac21dc221fc223hc621nc223dec21pe422zh114dgf31sg132yi214994b2djg11xj2149k212dk211jk211nk611wk2148l312cl311il311ml711vl2148m212cm211im211mm211pm411tm314",
    "c8c15c9c21pa215pb211rb115o9142pc311cb231eb233gb631mb233od212qd211yd114oe312re111xe214cec21of412wf214cge11vg214uh214884b2chg21si314mj7119j222dj221jj221nk6118l312cl311il311ml7118m212cm211im211mm211",
    "97e1598e21772429a2117b412ba223da821la2235c2157c311bcc11nc215pc214bdf11qd214beg11re3145d531ac1427g412bfi21tf2249hf11oh7149ie117h262bj241hj241lj241",
    "78g153a41579g213bk113c6219c223bc821jc223lc2217eg21nf3157gj217ii117jg117k231bk231hk231lk231",
    "78g153a41579g213bk113c6219c223bc821jc223lc2217eg21nf2157gi317jg117k231bk231hk231lk231",
    "77g1578g117922199223b9821j9223l92213c4157bg21nc4153do317gg317j241bj241hj241lj241",
    "g6815c7415g781198315c8911d9811l8223n8121p931599221b9223dab11881429bf115c3158cg11o9142pa3314c1425dj319gf319j711mj2118g1529k111dk211ij2218l211cl311hl311lk3217l1228m111cm211hm211",
    "d7c15b8215d8c11b9221d9223f9821n9223qa31598242bbe117c2159cg11pa142qb3315c2427di31bge21bif119g242bjg118k212ak111dk311kk311pk2117l2129l111cl3117m1128m111cm211ll221ql221",
    "e7c15c8215e8c11c9221e9223g9821o9223ra315a8242cbe118c215acg11qa142rb3316c2428di31cge21ag242cig219k212bk111ek311lk3118l212al111dl3117m212cm211ll221qk231",
    "e7c15c8215e8c11c9221e9223g9821o9223ra315a8242cbe118c215acg11qa142rb3316c2428di31ag112bgf11che11ah232cig219k212bk111ek311lk3118l212al111dl3117m212cm211ll221qk231",
    "g6815c7415g7811a8215c8911d9811l8223n8121p9315a9121b9223dab1188242abe116c2158cg11o9142pa3314c2426di31age31aj611mj2118g252dk211ij2217l2129l111cl311hl311lk3217m1128m111cm211hm211",
    "6681567811e741598911i8315293156812178223998116ab11h9223j92216bf11l81422a331591426cg11mc3156dj31pc1426gf316j211ej711aj221fk211lg1526k321al311fl311kk121ll212bm211gm211lm111mm112",
    "57c1558c11h82151a3155922379821f9223h92215be11j82425cg11lc2151b3314a1425di31nc2425ge214if113jg11jg2423k2117k311ek311jk111kk212fl311kl111ll2122l2217l221gm211lm111mm112",
    "47c1548c11g82150a3154922369821e9223g92214be11i82424cg11kc2150b3313a1424di31mc2424ge212ig21ig2426k311dk311ik111jk212el311jl111kl2122k2317l221gm211lm212",
    "e7c1568815e8c1169c11aa811i9223k96216a2218a223abd115d1156ch213e2155ei113fk213h3117hg217j211bj211hj211lj2116k311ak311hk311lk3116l221al221il221ml221",
    "g3415g4421g641297715g74115841598b114a11559b21g9223i92214b2216b2238bc21kc1154dh21le1154fi213h1154h3118he11mh1153i4117h1228if11bj211hj2113j3217j221ak311hk311lj221nk1156l221al221il221ml221",
    "f3415f4421f641297615f74116831598a11j81155911569e114b1155ab21ga223ia2218cc11kc1154c2216c2238dd114eh11le1154fi218he11mh1158if11bj211hj2114h3417h1428j121ak311hk311lj221nk1154l2116l2126m211al221il221ml221",
    "f3415f4421f641297615f74116831598a11j81155911569e114b1155ab21ga223ia2218cc11kc1154c2216c2238dd114eh11le1154fi31mh1158if11bj211hj2114i3317i1328j121ak311hk311lj221nk1154l2116l2126m211al221il221ml221",
    "47c1548c11g8815c9c1149621a9223ca8117bd11ka223ma2217ch21od1157ei11pe2157fk21oh3117hg217j211bj211hj211lj2116k311ak311hk311lk3116l221al221il221ml221",
    "a3415a4421a6412a7411e7715a8b11l8415a9221c9223e9b21pa1159c115abc21mb223ob2218e1159dh218fi217h1158he11nh311qh1157if11mh122ni411bj211hj2116k1157j221ak311hk311lj221oj3216l221al221il221ml221",
    "b3415b4421b6412b7411f7615a8115b8a11l8315a9e11o9115aa221ca223eab21pb1159c115acc119dd11mc223oc2218e1159eh117h1158fi317if11bj211hj2116k1157j221ak311hk311lj121mi132ni331ml212ol2116l221al221il221mm211",
    "e691577715e791178c11b9811j8223l82217922199223bac11na4153b4157bk113co213ek117fg317i711hi2117j211bj211hj311li3216k311ak311ik211mk2116l221al221",
    "7681577811f7815b8c117822198223b98113a4157ac11j9223l92213bk11nb4153co217ek117fg317i211bi211fi8116j311aj3116k211ak211hj241lj241",
    "a7d15a8d1177342a9221c9223e9721l9223ob2154b3427bg41nb142oc231afd317f342aie11bj231mj2317j242hj241",
    "a6d15a7d1176342a8221c8223e8721l8223oa2154a3427ag41na142ob2317e342aed41ai311hi311li2116i322lj311ij2216k222aj241mk231",
    "a6d15a7d1176342a8221c8223e8721l8223oa2154a3427ag41na142ob231aed317e342ahe117i212ai311ii3116j312aj231mi2416k232jj241",
    "a7d15a8d1177342a9221c9223e9721l9223ob2154b3427bg41nb142oc2317f332afd316i412ai411hi6116j232bj241ij241lj241",
    "a7d15a8d1177342a9221c9223e9721l9223ob2154b3427bg41nb142oc231afd317f342aie117j232bj231mj2317m1118m112hj241",
    "7611586212a6d15a7d1177332a8221c8223e8721l8223oa2154a3427ag41na142ob2317e342aed41ai311hi311li2116i322ij2216k222aj241mj241",
    "a6d15a7d1176342a8221c8223e8721l8223oa2154a3427ag41na142ob231aed317e342ahe117i212ai311ii311aj231mi2416j242jj241",
    "a7d15a8d1177342a9221c9223e9721l9223ob2154b3427bg41nb142oc2317f3326i412afd416j232bj241ij241lj241",
    "b7c1578415b8c1179g117a2119a213ba811ja213la2113c4157bg21nc4153do317gg317j7117k2127l221bk231hj241lj241",
    "d8a1579615d9a117ag317d2119d213bd811jd213ld211nd4153e4157ek113fo213hk117ig217k911hk212lk2127l212bl2127m211bm211hl221ll221",
    "e891579715e99117ag419e113ae111be113je113ke111le113me111ne4153f4157e2219f313ce721jf313mf5113go213ik117jg117kc11lk2117l212bl212hl212ll2127m211bm211hm211lm211",
    "b0414d1214c2214b3214b4414e8111f881579415b9c117ag513f4157f2119f113af111bf113jf113kf111lf113mf111nf4153g6119g313cf721jg313mg5113ho217jg117kc11lk2117l212bl212hl212ll2127m211bm211hm211lm211",
    "b0414i0414d1214k1214c2214j2214b3214i3214b4414i4414e8111f8315i8411m811579415b9c117ag513f4157f2119f113af111bf113jf113kf111lf113mf111nf4153g6119g313cf721jg313mg5113ho217jg117kc11lk2117l212bl212hl212ll2127m211bm211hm211lm211",
    "b0414i0414p0414d1214k1214r1214c2214j2214q2214b3214i3214p3214b4414i4414p4414e8111f8315i8411m811579415b9c117ag513f4157f2119f113af111bf113jf113kf111lf113mf111nf215pf2113g6119g313cf721jg313mg5113ho217jg117kc11lk2117l212bl212hl212ll2127m211bm211hm211lm211",
    "b0414i0414p0414d1214k1214r1214c2214j2214q2214b3214i3214p3214b4414i4414p4414e7111f7315i7411m711578415b8c1179g513e4157e2119e113ae111be113je113ke111le113me111ne215pe2113f6119f313ce721jf313mf5113go217ig117jc11lj2117k212bk212hk212lk2127l221bl221hl221ll221",
    "b0414d1214c2214b3214b4414e7111f781578415b8c1179g513e4157e2119e113ae111be113je113ke111le113me111ne4153f6119f313ce721jf313mf5113go217ig117jc11lj2117k212bk212hk212lk2127l221bl221hl221ll221"
  ];
  var HEADS = [[7, 23, 7], [7, 23, 8], [7, 23, 8], [7, 23, 7], [7, 27, 7], [7, 23, 7], [7, 23, 7], [7, 23, 7], [8, 26, 6], [9, 25, 8], [9, 25, 9], [9, 25, 9], [9, 25, 9], [9, 25, 9], [9, 25, 9], [8, 24, 8], [7, 23, 7], [7, 23, 8], [7, 23, 8], [7, 23, 7], [12, 24, 7], [13, 25, 7], [14, 26, 7], [14, 26, 7], [12, 24, 7], [6, 18, 7], [5, 17, 7], [4, 16, 7], [14, 26, 7], [9, 20, 7], [9, 19, 7], [9, 19, 7], [4, 16, 7], [10, 21, 7], [11, 21, 7], [7, 23, 7], [7, 23, 7], [7, 23, 7], [7, 23, 6], [7, 23, 6], [7, 23, 7], [7, 23, 7], [7, 23, 6], [7, 23, 6], [7, 23, 7], [11, 23, 7], [13, 23, 8], [7, 23, 9], [7, 23, 9], [7, 23, 9], [7, 23, 9], [7, 23, 8], [7, 23, 8]];
  var ANIMS = { Laptop: [0, 0, 0, 0, 1, 2, 1, 2, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10, 11, 12, 10, 11, 12, 10, 11, 12, 10, 11, 12, 10, 11, 12, 10, 13, 14, 15, 16, 17, 17, 18, 19, 0, 0], Stretching: [0, 20, 20, 21, 21, 22, 22, 22, 21, 21, 23, 23, 23, 21, 21, 24, 24, 0, 0, 25, 25, 26, 26, 27, 27, 27, 26, 26, 27, 27, 27, 26, 26, 25, 25, 0, 0, 28, 29, 29, 30, 30, 29, 29, 31, 31, 29, 29, 28, 28, 0, 0, 32, 33, 33, 34, 34, 33, 33, 34, 34, 33, 33, 35, 36, 0, 0, 0, 0, 0, 0, 0], CrabWalking: [37, 38, 39, 40, 41, 42, 43, 44, 37, 38, 39, 40, 41, 42, 43, 44, 0, 0, 0, 0], Snooze: [0, 0, 0, 0, 45, 45, 46, 46, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 51, 51, 51, 51, 52, 52, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 51, 51, 52, 52, 52, 52, 48, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50] };

  // ../../vendor/pixelfx/src/core/math.js
  var TAU = Math.PI * 2;
  var clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  var seg = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
  var smooth = (e0, e1, x) => {
    const t = seg(x, e0, e1);
    return t * t * (3 - 2 * t);
  };
  var ease = {
    linear: (t) => t,
    inQuad: (t) => t * t,
    outQuad: (t) => 1 - (1 - t) * (1 - t),
    inOutQuad: (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    inCubic: (t) => t * t * t,
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    inOutCubic: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    inQuart: (t) => t * t * t * t,
    outQuart: (t) => 1 - Math.pow(1 - t, 4),
    inExpo: (t) => t <= 0 ? 0 : Math.pow(2, 10 * t - 10),
    outExpo: (t) => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
    inSine: (t) => 1 - Math.cos(t * Math.PI / 2),
    outSine: (t) => Math.sin(t * Math.PI / 2),
    inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
    inBack: (t, s = 1.70158) => t <= 0 ? 0 : t >= 1 ? 1 : (s + 1) * t * t * t - s * t * t,
    outBack: (t, s = 1.70158) => t <= 0 ? 0 : t >= 1 ? 1 : 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
    outElastic: (t) => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1,
    outBounce: (t) => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d)
        return n * t * t;
      if (t < 2 / d)
        return n * (t -= 1.5 / d) * t + 0.75;
      if (t < 2.5 / d)
        return n * (t -= 2.25 / d) * t + 0.9375;
      return n * (t -= 2.625 / d) * t + 0.984375;
    }
  };
  class Rng {
    constructor(seed = 1) {
      this.s = seed >>> 0 || 1;
    }
    next() {
      let t = this.s = this.s + 1831565813 >>> 0;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    range(a, b) {
      return a + (b - a) * this.next();
    }
    int(a, b) {
      return Math.floor(this.range(a, b + 1));
    }
    chance(p) {
      return this.next() < p;
    }
    sign() {
      return this.next() < 0.5 ? -1 : 1;
    }
    pick(list) {
      return list[Math.floor(this.next() * list.length)];
    }
    gauss() {
      return (this.next() + this.next() + this.next() + this.next() - 2) * 1.732;
    }
  }
  // ../../vendor/pixelfx/src/core/color.js
  var rgb = (r, g, b) => 255 << 24 | (b & 255) << 16 | (g & 255) << 8 | r & 255;
  var red = (c) => c & 255;
  var green = (c) => c >>> 8 & 255;
  var blue = (c) => c >>> 16 & 255;
  function hex(h) {
    if (typeof h === "number")
      return h;
    let s = h.replace("#", "");
    if (s.length === 3)
      s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    const v = parseInt(s.slice(0, 6), 16);
    return rgb(v >> 16 & 255, v >> 8 & 255, v & 255);
  }
  var toHex = (c) => "#" + [red(c), green(c), blue(c)].map((v) => v.toString(16).padStart(2, "0")).join("");
  function mix(a, b, t) {
    t = clamp(t);
    return rgb(red(a) + (red(b) - red(a)) * t, green(a) + (green(b) - green(a)) * t, blue(a) + (blue(b) - blue(a)) * t);
  }
  var scale = (c, k) => rgb(Math.min(255, red(c) * k), Math.min(255, green(c) * k), Math.min(255, blue(c) * k));
  var ramp = (list) => list.map(hex);
  function fit(r, n) {
    r = r.map(hex);
    if (r.length === n)
      return r;
    return Array.from({ length: n }, (_, i) => r[Math.round(i * (r.length - 1) / Math.max(1, n - 1))]);
  }
  var PAL = {
    fire: ["#1f0b10", "#4a1118", "#8c1d1c", "#cc3a1a", "#f2701f", "#ffae35", "#ffe27a", "#fff8d6"],
    ember: ["#1a0a0e", "#3d1012", "#701a14", "#a8301a", "#e0561e", "#ff8a2a", "#ffc46a"],
    lava: ["#14060a", "#380a10", "#6e1210", "#ac2410", "#e8501a", "#ff8c2a", "#ffd25a"],
    smoke: ["#0e0c12", "#1d1a22", "#2e2a35", "#433e4b", "#5c5664", "#7b7484", "#a39cab"],
    dust: ["#1c1610", "#33281c", "#4f3f2c", "#6e5a40", "#927a58", "#b89f78", "#dcc8a2"],
    ice: ["#0c1430", "#162c5c", "#1f4f94", "#2f7fcc", "#58b4ec", "#9bdcff", "#d8f4ff", "#ffffff"],
    water: ["#081830", "#0e2e5a", "#14508c", "#1c76bc", "#36a2e0", "#78ccf4", "#c4ecff", "#ffffff"],
    electric: ["#0a0f2e", "#172a78", "#2550d0", "#3f8cff", "#7cc8ff", "#c8f0ff", "#ffffff"],
    volt: ["#24160a", "#5e3a0c", "#a8680f", "#e8a218", "#ffd23c", "#fff08a", "#ffffff"],
    poison: ["#0d1a0c", "#173a14", "#265e18", "#3f8a1e", "#6cb82a", "#a8e04a", "#e0ff8a"],
    holy: ["#2a1c08", "#5a3e10", "#9a6c18", "#d8a428", "#ffd84a", "#fff09a", "#fffbe6", "#ffffff"],
    heal: ["#08201a", "#0f3f2c", "#17663e", "#24924e", "#3ec466", "#7ee88a", "#c8ffc4", "#ffffff"],
    arcane: ["#140a26", "#2b1252", "#481c88", "#6b2cc0", "#9a48ec", "#c684ff", "#ecc8ff", "#ffffff"],
    shadow: ["#050308", "#0f0a18", "#1c1230", "#2c1a4a", "#432468", "#5e3290", "#8048b8", "#a970e0"],
    blood: ["#14040a", "#3a0a14", "#6a101c", "#a01824", "#d42a30", "#ff5a50", "#ff9a8a"],
    earth: ["#140e0a", "#2a1e14", "#47321e", "#69492a", "#8e6638", "#b88a52", "#dcb47c"],
    stone: ["#0e0e12", "#1c1c24", "#2c2c38", "#42424f", "#5c5c6b", "#7d7d8c", "#a4a4b2", "#d0d0da"],
    gold: ["#1e1206", "#4a2c08", "#86520c", "#c48412", "#f0b424", "#ffe066", "#fff6c4", "#ffffff"],
    leaf: ["#0c1a0e", "#163418", "#225224", "#357530", "#4f9a3a", "#7cc048", "#b4e070", "#e4ffb0"],
    wood: ["#160c06", "#2e1a0c", "#4a2c14", "#6a421e", "#8e5c2c", "#b47c40", "#d8a464"],
    metal: ["#0c0e14", "#1c2230", "#2e3648", "#4a5468", "#6e7a90", "#9aa6ba", "#d0d8e6", "#ffffff"],
    bone: ["#1a1814", "#3a352c", "#5e5648", "#8a806c", "#b8ad96", "#e4dcc8", "#fffaf0"],
    neon: ["#1a0516", "#3d0a33", "#701560", "#b0228f", "#f53cd1", "#ff86e6", "#ffd2f6", "#ffffff"],
    cyber: ["#041418", "#08303a", "#0c5260", "#108088", "#18b4b0", "#4ce8d8", "#b4fff0", "#ffffff"],
    matrix: ["#020a04", "#05200c", "#0a3c16", "#106624", "#1a9a34", "#3cd650", "#a4ffa8", "#e8ffe8"],
    candy: ["#ff4a5a", "#ff9a2a", "#ffe03c", "#5ad84a", "#3cc8ff", "#7a6cff", "#f53cd1"],
    night: ["#07060d", "#0c0a18", "#131026", "#1b1734", "#241f44", "#2f2956"]
  };
  var RAMP = Object.fromEntries(Object.entries(PAL).map(([k, v]) => [k, ramp(v)]));
  var WHITE = hex("#ffffff");
  var BLACK = hex("#000000");
  var INK = hex("#0b0a10");
  var PATCH = hex("#f53cd1");
  // ../../vendor/pixelfx/src/core/sim.js
  var GRAVITY = 950;
  var CROSS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  var DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  var HOT = ["#fff3a6", "#ffe26b", "#ff8a2a", "#f2561d"].map(hex);
  var FIRE_RAMP = ["#ffffff", "#fff3a6", "#ffe26b", "#ffc23d", "#ff8a2a", "#f2561d", "#c9281f", "#8a1f17", "#4a1712"].map(hex);
  var SMOKE_RAMP = ["#7b6f72", "#5d5660", "#433d48", "#2b2630", "#1a171e"].map(hex);
  var rampAt = (r, t) => r[Math.min(r.length - 1, Math.max(0, Math.floor(t * r.length)))];
  var P = { SPARK: 0, MOTE: 1, STREAK: 2, FLAKE: 3, VAPOUR: 4, DUST: 5, STAR: 6, EMBER: 7, SMOKE: 8, FIRE: 9, BRAND: 10, GRIT: 11 };
  var PF = { SMOKES: 1, BIG: 2, BACK: 4 };
  var SOFT = new Set([P.VAPOUR, P.DUST, P.SMOKE]);

  class Particles {
    constructor(opts = {}) {
      this.R = opts.rng ?? new Rng(opts.seed ?? 1);
      this.list = [];
      this.t = 0;
      this.ground = opts.ground ?? (() => Infinity);
      this.sparks = (opts.sparks ?? HOT).map(hex);
      this.haze = opts.haze === undefined ? null : hex(opts.haze);
      this.onLand = opts.onLand ?? null;
    }
    spawn(k, x, y, vx, vy, life, col = WHITE, size = 1, delay = 0, flag = 0) {
      this.list.push({ k, x, y, vx, vy, life, max: life, col: col ? hex(col) : 0, size, seed: this.R.next() * 100, delay, flag });
    }
    get count() {
      return this.list.length;
    }
    update(dt) {
      this.t += dt;
      const R = this.R, t = this.t;
      for (let i = this.list.length - 1;i >= 0; i--) {
        const p = this.list[i];
        if (p.delay > 0) {
          p.delay -= dt;
          continue;
        }
        if ((p.life -= dt) <= 0) {
          if (p.k === P.FIRE && p.flag & PF.SMOKES) {
            const big = p.flag & PF.BIG;
            this.spawn(P.SMOKE, p.x, p.y, p.vx * 0.6, p.vy * 0.6 - 6, big ? R.range(1.3, 2.3) : R.range(0.8, 1.4), 0, p.size * (big ? 0.85 : 0.7), 0, big ? PF.BIG : 0);
          }
          this.list.splice(i, 1);
          continue;
        }
        switch (p.k) {
          case P.FIRE:
            p.vy -= 95 * dt;
            p.vx += Math.sin(t * 17 + p.seed) * 30 * dt;
            p.vx -= p.vx * 5 * dt;
            p.vy -= p.vy * 3.2 * dt;
            break;
          case P.GRIT: {
            p.vy += GRAVITY * dt;
            p.vx -= p.vx * 0.8 * dt;
            const g = this.ground(p.x), ny = p.y + p.vy * dt;
            p.x += p.vx * dt;
            if (p.vy > 0 && p.y <= g && ny >= g) {
              p.y = g - 0.25;
              if (p.vy > 130 && R.chance(0.4))
                p.vy = -p.vy * 0.25, p.vx = p.vx * 0.5 + R.range(-10, 10);
              else
                p.vx = p.vy = 0, p.life = Math.min(p.life, 0.5);
            } else
              p.y = ny;
            continue;
          }
          case P.BRAND: {
            p.vy += GRAVITY * 0.8 * dt;
            p.vx -= p.vx * 0.9 * dt;
            if (R.chance(0.9 * Math.min(1, dt * 60)))
              this.spawn(P.FIRE, p.x, p.y, p.vx * 0.1 + R.range(-7, 7), p.vy * 0.1 - 10, R.range(0.16, 0.32), 0, R.range(0.9, 1.7) * (0.5 + p.life / p.max * 0.6), 0, R.chance(0.4) ? PF.SMOKES : 0);
            const g = this.ground(p.x), ny = p.y + p.vy * dt;
            p.x += p.vx * dt;
            if (p.vy > 0 && p.y <= g && ny >= g) {
              this.onLand?.(p.x, g);
              this.list.splice(i, 1);
            } else
              p.y = ny;
            continue;
          }
          case P.SPARK: {
            p.vy += GRAVITY * 0.45 * dt;
            p.vx -= p.vx * 2.2 * dt;
            p.vy -= p.vy * 2.2 * dt;
            const g = this.ground(p.x), ny = p.y + p.vy * dt;
            p.x += p.vx * dt;
            if (p.vy > 0 && p.y <= g && ny >= g)
              p.vy = -p.vy * 0.45, p.vx *= 0.7, p.y = g - 0.25;
            else
              p.y = ny;
            continue;
          }
          case P.STREAK:
            p.vx += p.vx * 3 * dt, p.vy += p.vy * 3 * dt;
            break;
          case P.FLAKE:
            p.vx -= p.vx * 2.2 * dt;
            p.vy -= p.vy * 2.2 * dt - 35 * dt;
            p.x += Math.sin(this.t * 2.5 + p.seed) * 7 * dt;
            break;
          case P.EMBER:
            p.vy += (-30 + Math.sin(t * 3 + p.seed) * 20) * dt;
            p.vx += Math.cos(t * 2.3 + p.seed) * 45 * dt;
            p.vx -= p.vx * 1.6 * dt;
            p.vy -= p.vy * 1.6 * dt;
            break;
          case P.SMOKE: {
            const big = p.flag & PF.BIG;
            p.vy -= (big ? 23 : 16) * dt;
            p.vx += Math.sin(t * 1.3 + p.seed) * 8 * dt;
            p.vx -= p.vx * 1.6 * dt;
            p.vy -= p.vy * 1.2 * dt;
            break;
          }
          case P.MOTE:
            p.vx -= p.vx * 0.6 * dt;
            p.vy -= p.vy * 0.6 * dt;
            break;
          default: {
            const drag = SOFT.has(p.k) ? 4 : 1.6;
            p.vx -= p.vx * drag * dt;
            p.vy -= p.vy * drag * dt + 5 * dt;
          }
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
    draw(p, layer) {
      for (const q of this.list) {
        if (q.delay > 0)
          continue;
        if (layer && (SOFT.has(q.k) || q.flag & PF.BACK ? "back" : "front") !== layer)
          continue;
        const k = q.life / q.max, { x, y } = q, sp = Math.hypot(q.vx, q.vy) || 1, ux = q.vx / sp, uy = q.vy / sp;
        switch (q.k) {
          case P.SPARK: {
            const S = this.sparks, head = k > 0.6 ? S[0] : k > 0.3 ? S[1] : S[2], len = Math.min(9, 1 + sp * 0.022);
            p.line(x - ux * len, y - uy * len, x - ux * len * 0.4, y - uy * len * 0.4, k > 0.5 ? head : S[S.length - 1]);
            p.line(x - ux * len * 0.45, y - uy * len * 0.45, x, y, head);
            p.glow(x, y, 3, head, 0.45 * k);
            break;
          }
          case P.MOTE: {
            const len = Math.min(16, 0.5 + sp * 0.026) * q.size, a = k < 0.35 ? k / 0.35 : 1;
            p.line(x - ux * len, y - uy * len, x - ux * len * 0.35, y - uy * len * 0.35, scale(q.col, 0.55), a);
            p.line(x - ux * len * 0.4, y - uy * len * 0.4, x, y, q.col, a);
            p.glow(x, y, 2.5 + q.size, q.col, 0.4 * k);
            break;
          }
          case P.STREAK: {
            const L = clamp(sp / 30, 1, 7);
            for (let d = L;d >= 0; d -= 0.5)
              p.dot(x - ux * d, y - uy * d, d < 1 ? WHITE : d < L * 0.5 ? q.col : scale(q.col, 0.6), d < L * 0.5 ? 1 : 1.2 - d / L);
            p.glow(x, y, 4, q.col, 0.4);
            break;
          }
          case P.FLAKE: {
            const a = Math.min(1, k * 3);
            p.dot(x, y, q.col, a);
            if (q.size > 1.3)
              for (const [dx, dy] of CROSS)
                p.dot(x + dx, y + dy, scale(q.col, 0.8), a * 0.8);
            break;
          }
          case P.VAPOUR: {
            const r = q.size * (0.6 + (1 - k) * 0.9);
            p.disc(x, y, r, q.col, Math.pow(k, 1.3) * 0.45);
            if (this.haze)
              p.glow(x, y, r * 1.8, this.haze, 0.16 * k);
            break;
          }
          case P.DUST:
            p.disc(x, y, q.size * (0.6 + (1 - k) * 0.9), q.col, Math.pow(k, 1.3) * 0.7);
            break;
          case P.SMOKE: {
            const age = 1 - k, big = q.flag & PF.BIG;
            const r = q.size * (0.65 + Math.min(1, age * 2.5) * 0.45 + age * (big ? 0.5 : 0.4));
            const a = Math.min(1, age * 12) * Math.min(1, k * 2.4) * (big ? 0.7 : 0.58);
            const c = q.col ? mix(q.col, rampAt(SMOKE_RAMP, age), age) : rampAt(SMOKE_RAMP, age * 1.05);
            p.disc(x, y, r, c, a * 0.45);
            p.disc(x + r * 0.05, y + r * 0.06, r * 0.74, c, a * 0.62);
            if (age < 0.5)
              p.disc(x - r * 0.22, y - r * 0.3, r * 0.5, mix(c, WHITE, 0.12), a * 0.4 * (1 - age * 2));
            break;
          }
          case P.FIRE: {
            const age = 1 - k, heat = Math.min(0.999, Math.pow(age, 0.62) + q.seed % 1 * 0.1), F = FIRE_RAMP, n = F.length;
            const idx = Math.min(n - 2, Math.floor(heat * (n - 1)));
            const r = q.size * (0.55 + 0.45 * Math.min(1, age * 7)) * (1 - age * 0.55), c = F[idx];
            if (idx >= n - 2)
              p.disc(x, y, r, c, Math.min(1, k * 3) * 0.85);
            else {
              p.circle(x, y, r, F[Math.min(n - 1, idx + 2)]);
              p.circle(x - r * 0.16, y - r * 0.22, r * 0.78, c);
              if (r > 1.6)
                p.circle(x, y - r * 0.9, r * 0.42, c);
              if (idx <= 3 && r > 1.8)
                p.circle(x - r * 0.28, y - r * 0.34, r * 0.36, F[Math.max(0, idx - 1)]);
              if (idx < 6)
                p.glow(x, y, r * 2.4 + 2, c, 0.18 * k);
            }
            break;
          }
          case P.BRAND:
            p.circle(x, y, 1.6, HOT[3]);
            p.px(x, y, Math.sin(this.t * 40 + q.seed) > 0 ? HOT[0] : HOT[1]);
            p.px(x + 1, y, HOT[1]);
            p.glow(x, y, 7, HOT[2], 0.45);
            break;
          case P.GRIT:
            if (k > 0.25 || k * 4 > 0.5) {
              p.px(x, y, q.col);
              if (q.size >= 2)
                p.px(x + 1, y, q.col), p.px(x, y + 1, scale(q.col, 0.8)), p.px(x + 1, y + 1, scale(q.col, 0.7));
            }
            break;
          case P.EMBER: {
            const c = k > 0.6 ? this.sparks[0] : k > 0.3 ? this.sparks[1] : this.sparks[2];
            if (k < 0.25 && Math.sin(this.t * 40 + q.seed) < 0)
              break;
            p.px(x, y, c);
            if (q.size > 1.5)
              p.px(x, y + 1, this.sparks[this.sparks.length - 1]);
            p.glow(x, y, 3 + q.size, c, 0.35 * k);
            break;
          }
          default: {
            const tw = 0.6 + 0.4 * Math.sin(this.t * (8 + q.seed % 5) + q.seed);
            if (q.size < 1) {
              if (tw * k > 0.25)
                p.px(x, y, tw > 0.8 ? WHITE : q.col);
              p.glow(x, y, 3, q.col, 0.4 * k * tw);
              break;
            }
            sparkle(p, x, y, q.size * tw * Math.min(1, k * 3), q.col, scale(q.col, 0.75), 0.5 * k * tw);
          }
        }
      }
    }
  }
  class Lights {
    constructor() {
      this.list = [];
    }
    add(x, y, r, color, k, life) {
      this.list.push({ x, y, r, color: hex(color), k, life, max: life });
    }
    update(dt) {
      for (let i = this.list.length - 1;i >= 0; i--)
        if ((this.list[i].life -= dt) <= 0)
          this.list.splice(i, 1);
    }
    draw(p) {
      for (const l of this.list) {
        const k = l.life / l.max;
        p.glow(l.x, l.y, l.r * (0.55 + 0.45 * k), l.color, l.k * k * k);
      }
    }
  }
  function sparkle(p, x, y, arm, c, tip = c, k = 0.6) {
    const n = Math.round(arm);
    if (n < 1)
      return;
    const X = Math.floor(x), Y = Math.floor(y);
    for (let d = 1;d <= n; d++) {
      const cc = d > n * 0.6 ? tip : c;
      for (const [dx, dy] of CROSS)
        p.px(X + dx * d, Y + dy * d, cc);
    }
    if (n >= 3)
      for (const [dx, dy] of DIAG)
        p.px(X + dx, Y + dy, c);
    if (n >= 6)
      for (const [dx, dy] of DIAG)
        p.px(X + dx * 2, Y + dy * 2, tip);
    p.px(X, Y, WHITE);
    p.glow(x, y, 4 + n * 2, c, k);
  }
  function flare(p, x, y, L, k, ramp) {
    if (L < 1)
      return;
    const R = ramp.map(hex), n = R.length;
    for (let i = 0;i < 8; i++) {
      const an = i * Math.PI / 4, len = i % 4 === 0 ? L : i % 2 === 0 ? L * 0.6 : L * 0.3, ca = Math.cos(an), sa = Math.sin(an);
      for (let d = 0;d <= len; d += 0.5) {
        const u = d / len;
        p.dot(x + ca * d, y + sa * d, u < 0.35 ? WHITE : u < 0.7 ? R[n - 2] : R[n - 3], u < 0.6 ? 1 : k * 1.5 * (1 - u) + 0.2);
      }
    }
  }
  // ../../vendor/pixelfx/src/core/font.js
  var MINI = {
    A: ".#.|#.#|###|#.#|#.#",
    B: "##.|#.#|##.|#.#|##.",
    C: ".##|#..|#..|#..|.##",
    D: "##.|#.#|#.#|#.#|##.",
    E: "###|#..|##.|#..|###",
    F: "###|#..|##.|#..|#..",
    G: ".##|#..|#.#|#.#|.##",
    H: "#.#|#.#|###|#.#|#.#",
    I: "###|.#.|.#.|.#.|###",
    J: "..#|..#|..#|#.#|.#.",
    K: "#.#|#.#|##.|#.#|#.#",
    L: "#..|#..|#..|#..|###",
    M: "#.#|###|###|#.#|#.#",
    N: "##.|#.#|#.#|#.#|#.#",
    O: ".#.|#.#|#.#|#.#|.#.",
    P: "##.|#.#|##.|#..|#..",
    Q: ".#.|#.#|#.#|##.|.##",
    R: "##.|#.#|##.|#.#|#.#",
    S: ".##|#..|.#.|..#|##.",
    T: "###|.#.|.#.|.#.|.#.",
    U: "#.#|#.#|#.#|#.#|###",
    V: "#.#|#.#|#.#|#.#|.#.",
    W: "#.#|#.#|###|###|#.#",
    X: "#.#|#.#|.#.|#.#|#.#",
    Y: "#.#|#.#|.#.|.#.|.#.",
    Z: "###|..#|.#.|#..|###",
    0: "###|#.#|#.#|#.#|###",
    1: ".#.|##.|.#.|.#.|###",
    2: "##.|..#|.#.|#..|###",
    3: "##.|..#|.#.|..#|##.",
    4: "#.#|#.#|###|..#|..#",
    5: "###|#..|##.|..#|##.",
    6: ".##|#..|###|#.#|###",
    7: "###|..#|.#.|.#.|.#.",
    8: "###|#.#|###|#.#|###",
    9: "###|#.#|###|..#|##.",
    "+": "...|.#.|###|.#.|...",
    "-": "...|...|###|...|...",
    "!": "#|#|#|.|#",
    "?": "##.|..#|.#.|...|.#.",
    ".": ".|.|.|.|#",
    ",": "..|..|..|.#|#.",
    ":": ".|#|.|#|.",
    "/": "..#|..#|.#.|#..|#..",
    "%": "#.#|..#|.#.|#..|#.#",
    x: "...|#.#|.#.|#.#|...",
    "*": "#.#|.#.|#.#|...|...",
    "'": "#|#|.|.|.",
    "(": ".#|#.|#.|#.|.#",
    ")": "#.|.#|.#|.#|#.",
    "<": "..#|.#.|#..|.#.|..#",
    ">": "#..|.#.|..#|.#.|#..",
    "=": "...|###|...|###|...",
    _: "...|...|...|...|###",
    "#": "#.#|###|#.#|###|#.#"
  };
  var BIG = {
    A: ".###.|#...#|#...#|#####|#...#|#...#|#...#",
    B: "####.|#...#|#...#|####.|#...#|#...#|####.",
    C: ".###.|#...#|#....|#....|#....|#...#|.###.",
    D: "####.|#...#|#...#|#...#|#...#|#...#|####.",
    E: "#####|#....|#....|####.|#....|#....|#####",
    F: "#####|#....|#....|####.|#....|#....|#....",
    G: ".###.|#...#|#....|#.###|#...#|#...#|.####",
    H: "#...#|#...#|#...#|#####|#...#|#...#|#...#",
    I: "###|.#.|.#.|.#.|.#.|.#.|###",
    J: "..###|...#.|...#.|...#.|...#.|#..#.|.##..",
    K: "#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",
    L: "#....|#....|#....|#....|#....|#....|#####",
    M: "#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",
    N: "#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",
    O: ".###.|#...#|#...#|#...#|#...#|#...#|.###.",
    P: "####.|#...#|#...#|####.|#....|#....|#....",
    Q: ".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",
    R: "####.|#...#|#...#|####.|#.#..|#..#.|#...#",
    S: ".####|#....|#....|.###.|....#|....#|####.",
    T: "#####|..#..|..#..|..#..|..#..|..#..|..#..",
    U: "#...#|#...#|#...#|#...#|#...#|#...#|.###.",
    V: "#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",
    W: "#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",
    X: "#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",
    Y: "#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",
    Z: "#####|....#|...#.|..#..|.#...|#....|#####",
    0: ".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",
    1: ".#.|##.|.#.|.#.|.#.|.#.|###",
    2: ".###.|#...#|....#|...#.|..#..|.#...|#####",
    3: "#####|...#.|..#..|...#.|....#|#...#|.###.",
    4: "...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",
    5: "#####|#....|####.|....#|....#|#...#|.###.",
    6: "..##.|.#...|#....|####.|#...#|#...#|.###.",
    7: "#####|....#|...#.|..#..|.#...|.#...|.#...",
    8: ".###.|#...#|#...#|.###.|#...#|#...#|.###.",
    9: ".###.|#...#|#...#|.####|....#|...#.|.##..",
    "!": "#|#|#|#|#|.|#",
    "?": ".###.|#...#|....#|...#.|..#..|.....|..#..",
    "+": ".....|..#..|..#..|#####|..#..|..#..|.....",
    "-": "....|....|....|####|....|....|....",
    ".": ".|.|.|.|.|.|#",
    ",": "..|..|..|..|..|.#|#.",
    ":": ".|.|#|.|.|#|.",
    "/": "....#|....#|...#.|..#..|.#...|#....|#....",
    "%": "##...|##..#|...#.|..#..|.#...|#..##|...##",
    x: ".....|.....|#...#|.#.#.|..#..|.#.#.|#...#",
    "*": ".....|..#..|#.#.#|.###.|#.#.#|..#..|.....",
    "'": "#|#|.|.|.|.|.",
    "<": "...#|..#.|.#..|#...|.#..|..#.|...#",
    ">": "#...|.#..|..#.|...#|..#.|.#..|#...",
    "=": "....|....|####|....|####|....|....",
    "(": "..#|.#.|#..|#..|#..|.#.|..#",
    ")": "#..|.#.|..#|..#|..#|.#.|#..",
    "#": ".#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#."
  };
  function build(table, h) {
    const out = {};
    for (const [ch, src] of Object.entries(table)) {
      const rows = src.split("|");
      out[ch] = { w: rows[0].length, rows: rows.map((r) => [...r].map((c) => c === "#")) };
      if (rows.length !== h)
        throw new Error(`glyph ${ch} has ${rows.length} rows, expected ${h}`);
    }
    return out;
  }
  var FONTS = {
    mini: { h: 5, space: 2, gap: 1, glyphs: build(MINI, 5) },
    big: { h: 7, space: 3, gap: 1, glyphs: build(BIG, 7) }
  };
  function textWidth(str, font = "mini") {
    const F = FONTS[font];
    let w = 0;
    for (const ch of String(str)) {
      const g = F.glyphs[ch] ?? F.glyphs[ch.toUpperCase()];
      w += (g ? g.w : F.space) + F.gap;
    }
    return Math.max(0, w - F.gap);
  }
  function rasterText(str, font, plot) {
    const F = FONTS[font];
    let x = 0;
    for (const ch of String(str)) {
      const g = F.glyphs[ch] ?? F.glyphs[ch.toUpperCase()];
      if (!g) {
        x += F.space + F.gap;
        continue;
      }
      for (let r = 0;r < F.h; r++)
        for (let c = 0;c < g.w; c++)
          if (g.rows[r][c])
            plot(x + c, r);
      x += g.w + F.gap;
    }
  }

  // ../../vendor/pixelfx/src/core/painter.js
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  var OUT = { c: 0, a: 1, l: 0, k: 0 };
  var sprites = new WeakMap;
  var call = (v, ...args) => typeof v === "function" ? v(...args) : v;

  class Painter {
    constructor(frame) {
      this.frame = frame;
      this.reset();
    }
    reset() {
      const f = this.frame;
      this.w = f.w;
      this.h = f.h;
      this.ox = f.ox | 0;
      this.oy = f.oy | 0;
      this.C = f.color;
      this.L = f.light;
      this.tx = 0;
      this.ty = 0;
      this.fx = 1;
      this.cs = 1;
      this.sn = 0;
      this.fade = 1;
      this.lightK = 1;
      this.layer = "front";
      return this;
    }
    place(x, y, flip = false, angle = 0) {
      this.tx = x;
      this.ty = y;
      this.fx = flip ? -1 : 1;
      this.cs = Math.cos(angle);
      this.sn = Math.sin(angle);
      return this;
    }
    toX(x, y) {
      return this.tx + x * this.fx * this.cs - y * this.sn;
    }
    toY(x, y) {
      return this.ty + x * this.fx * this.sn + y * this.cs;
    }
    fromX(sx, sy) {
      const dx = sx - this.tx, dy = sy - this.ty;
      return (dx * this.cs + dy * this.sn) * this.fx;
    }
    fromY(sx, sy) {
      const dx = sx - this.tx, dy = sy - this.ty;
      return -dx * this.sn + dy * this.cs;
    }
    cellX(x, y) {
      return Math.floor(this.toX(Math.floor(x) + 0.5, Math.floor(y) + 0.5));
    }
    cellY(x, y) {
      return Math.floor(this.toY(Math.floor(x) + 0.5, Math.floor(y) + 0.5));
    }
    put(sx, sy, c, a = 1) {
      if (!c)
        return;
      a *= this.fade;
      if (a < 1 && a <= BAYER[(sy & 3) << 2 | sx & 3])
        return;
      const x = sx - this.ox, y = sy - this.oy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h)
        return;
      this.C[y * this.w + x] = c;
    }
    add(sx, sy, c, k = 1) {
      k *= this.fade * this.lightK;
      if (k <= 0.004)
        return;
      const x = sx - this.ox, y = sy - this.oy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h)
        return;
      const i = y * this.w + x, d = this.L[i];
      const r = Math.min(255, (d & 255) + (c & 255) * k) | 0;
      const g = Math.min(255, (d >>> 8 & 255) + (c >>> 8 & 255) * k) | 0;
      const b = Math.min(255, (d >>> 16 & 255) + (c >>> 16 & 255) * k) | 0;
      this.L[i] = 255 << 24 | b << 16 | g << 8 | r;
    }
    blendPx(sx, sy, c, a) {
      a *= this.fade;
      if (!c || a <= 0.004)
        return;
      const x = sx - this.ox, y = sy - this.oy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h)
        return;
      const i = y * this.w + x, d = this.C[i], da = (d >>> 24) / 255, oa = a + da * (1 - a), k = a / oa;
      const ch = (s) => (c >>> s & 255) * k + (d >>> s & 255) * (1 - k) & 255;
      this.C[i] = (oa * 255 & 255) << 24 | ch(16) << 16 | ch(8) << 8 | ch(0);
    }
    blend(x, y, c, a) {
      this.blendPx(this.cellX(x, y), this.cellY(x, y), c, a);
    }
    disc(cx, cy, r, c, a) {
      if (r < 0.5)
        return this.blend(cx, cy, call(c, 0, 0), call(a, 0, 0));
      this.each(cx - r, cy - r, cx + r, cy + r, (x, y, sx, sy) => {
        const dx = x - cx, dy = y - cy, d2 = dx * dx + dy * dy;
        if (d2 > r * r)
          return;
        const d = Math.sqrt(d2) / r, ang = Math.atan2(dy, dx);
        this.blendPx(sx, sy, call(c, d, ang), call(a, d, ang));
      });
    }
    get(x, y) {
      const sx = this.cellX(x, y) - this.ox, sy = this.cellY(x, y) - this.oy;
      return sx < 0 || sy < 0 || sx >= this.w || sy >= this.h ? 0 : this.C[sy * this.w + sx];
    }
    px(x, y, c) {
      this.put(this.cellX(x, y), this.cellY(x, y), c, 1);
    }
    dot(x, y, c, a = 1) {
      if (a > 0)
        this.put(this.cellX(x, y), this.cellY(x, y), c, a);
    }
    light(x, y, c, k = 1) {
      this.add(this.cellX(x, y), this.cellY(x, y), c, k);
    }
    each(x0, y0, x1, y1, fn) {
      let ax = Infinity, bx = -Infinity, ay = Infinity, by = -Infinity;
      for (let k = 0;k < 4; k++) {
        const x = k & 1 ? x1 : x0, y = k & 2 ? y1 : y0, sx = this.toX(x, y), sy = this.toY(x, y);
        if (sx < ax)
          ax = sx;
        if (sx > bx)
          bx = sx;
        if (sy < ay)
          ay = sy;
        if (sy > by)
          by = sy;
      }
      const sx0 = Math.max(Math.floor(ax), this.ox), sx1 = Math.min(Math.ceil(bx), this.ox + this.w - 1);
      const sy0 = Math.max(Math.floor(ay), this.oy), sy1 = Math.min(Math.ceil(by), this.oy + this.h - 1);
      for (let sy = sy0;sy <= sy1; sy++)
        for (let sx = sx0;sx <= sx1; sx++) {
          const cx = sx + 0.5, cy = sy + 0.5;
          fn(this.fromX(cx, cy), this.fromY(cx, cy), sx, sy);
        }
    }
    shade(x0, y0, x1, y1, fn) {
      const o = OUT;
      this.each(x0, y0, x1, y1, (lx, ly, sx, sy) => {
        o.c = 0;
        o.a = 1;
        o.l = 0;
        o.k = 0;
        const c = fn(lx, ly, o) || o.c;
        if (c)
          this.put(sx, sy, c, o.a);
        if (o.k > 0)
          this.add(sx, sy, o.l || c, o.k);
      });
    }
    line(x0, y0, x1, y1, c, a = 1) {
      let sx = this.cellX(x0, y0), sy = this.cellY(x0, y0);
      const ex = this.cellX(x1, y1), ey = this.cellY(x1, y1);
      const dx = Math.abs(ex - sx), dy = -Math.abs(ey - sy), stepx = sx < ex ? 1 : -1, stepy = sy < ey ? 1 : -1;
      const n = Math.max(dx, -dy) || 1, fc = typeof c === "function", fa = typeof a === "function";
      let err = dx + dy, i = 0;
      for (;; ) {
        const u = i++ / n;
        this.put(sx, sy, fc ? c(u) : c, fa ? a(u) : a);
        if (sx === ex && sy === ey)
          break;
        const e2 = 2 * err;
        if (e2 >= dy) {
          err += dy;
          sx += stepx;
        }
        if (e2 <= dx) {
          err += dx;
          sy += stepy;
        }
      }
    }
    polyline(pts, c, a = 1) {
      for (let i = 1;i < pts.length; i++)
        this.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c, a);
    }
    beam(x0, y0, x1, y1, width, c, a = 1) {
      const r = width / 2, dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy || 0.000000001;
      this.shade(Math.min(x0, x1) - r, Math.min(y0, y1) - r, Math.max(x0, x1) + r, Math.max(y0, y1) + r, (x, y, o) => {
        const u = clamp(((x - x0) * dx + (y - y0) * dy) / L2), px = x0 + dx * u - x, py = y0 + dy * u - y;
        const d2 = px * px + py * py;
        if (d2 > r * r)
          return;
        const v = Math.sqrt(d2) / r;
        o.c = call(c, u, v);
        o.a = call(a, u, v);
      });
    }
    circle(cx, cy, r, c, a = 1) {
      if (r < 0.6)
        return this.dot(cx, cy, call(c, 0, 0), call(a, 0, 0));
      this.shade(cx - r, cy - r, cx + r, cy + r, (x, y, o) => {
        const dx = x - cx, dy = y - cy, d2 = dx * dx + dy * dy;
        if (d2 > r * r)
          return;
        const d = Math.sqrt(d2) / r, ang = Math.atan2(dy, dx);
        o.c = call(c, d, ang);
        o.a = call(a, d, ang);
      });
    }
    ellipse(cx, cy, rx, ry, c, a = 1) {
      if (rx <= 0 || ry <= 0)
        return;
      this.shade(cx - rx, cy - ry, cx + rx, cy + ry, (x, y, o) => {
        const dx = (x - cx) / rx, dy = (y - cy) / ry, d2 = dx * dx + dy * dy;
        if (d2 > 1)
          return;
        const d = Math.sqrt(d2), ang = Math.atan2(dy, dx);
        o.c = call(c, d, ang);
        o.a = call(a, d, ang);
      });
    }
    ring(cx, cy, r, w, c, a = 1) {
      const r0 = Math.max(0, r - w);
      this.shade(cx - r, cy - r, cx + r, cy + r, (x, y, o) => {
        const dx = x - cx, dy = y - cy, d2 = dx * dx + dy * dy;
        if (d2 > r * r || d2 < r0 * r0)
          return;
        const v = w > 0 ? (Math.sqrt(d2) - r0) / (r - r0 || 1) : 1, ang = Math.atan2(dy, dx);
        o.c = call(c, v, ang);
        o.a = call(a, v, ang);
      });
    }
    arc(cx, cy, r, w, a0, a1, c, a = 1) {
      const span = a1 - a0, wf = typeof w === "function";
      this.shade(cx - r, cy - r, cx + r, cy + r, (x, y, o) => {
        const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
        if (d > r)
          return;
        let ang = Math.atan2(dy, dx) - a0;
        ang -= Math.floor(ang / (Math.PI * 2)) * Math.PI * 2;
        if (ang > span)
          return;
        const u = ang / span, ww = wf ? w(u) : w;
        if (ww <= 0 || d < r - ww)
          return;
        const v = (d - (r - ww)) / ww;
        o.c = call(c, u, v);
        o.a = call(a, u, v);
      });
    }
    rect(x, y, w, h, c, a = 1) {
      if (this.sn === 0) {
        const X0 = Math.round(x), Y0 = Math.round(y), X1 = Math.round(x + w), Y1 = Math.round(y + h);
        for (let yy = Y0;yy < Y1; yy++)
          for (let xx = X0;xx < X1; xx++)
            this.put(this.cellX(xx, yy), this.cellY(xx, yy), c, a);
        return;
      }
      this.shade(x, y, x + w, y + h, (lx, ly, o) => {
        if (lx < x || ly < y || lx >= x + w || ly >= y + h)
          return;
        o.c = c;
        o.a = a;
      });
    }
    poly(pts, c, a = 1) {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const [x, y] of pts) {
        if (x < x0)
          x0 = x;
        if (x > x1)
          x1 = x;
        if (y < y0)
          y0 = y;
        if (y > y1)
          y1 = y;
      }
      const n = pts.length;
      this.shade(x0, y0, x1, y1, (x, y, o) => {
        let inside = false;
        for (let i = 0, j = n - 1;i < n; j = i++) {
          const [xi, yi] = pts[i], [xj, yj] = pts[j];
          if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi)
            inside = !inside;
        }
        if (!inside)
          return;
        o.c = call(c, x, y);
        o.a = call(a, x, y);
      });
    }
    tri(x0, y0, x1, y1, x2, y2, c, a = 1) {
      this.poly([[x0, y0], [x1, y1], [x2, y2]], c, a);
    }
    glow(x, y, r, c, k = 0.5) {
      if (r < 1 || k <= 0.004)
        return;
      const cx = this.toX(x, y), cy = this.toY(x, y);
      const x0 = Math.floor(cx - r), x1 = Math.ceil(cx + r), y0 = Math.floor(cy - r), y1 = Math.ceil(cy + r);
      for (let sy = y0;sy <= y1; sy++) {
        const dy = (sy + 0.5 - cy) / r;
        for (let sx = x0;sx <= x1; sx++) {
          const dx = (sx + 0.5 - cx) / r, d = dx * dx + dy * dy;
          if (d >= 1)
            continue;
          const f = 1 - Math.sqrt(d);
          this.add(sx, sy, c, f * f * k);
        }
      }
    }
    glowLine(x0, y0, x1, y1, r, c, k = 0.5) {
      if (r < 1 || k <= 0.004)
        return;
      const ax = this.toX(x0, y0), ay = this.toY(x0, y0), bx = this.toX(x1, y1), by = this.toY(x1, y1);
      const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 0.000000001;
      const X0 = Math.floor(Math.min(ax, bx) - r), X1 = Math.ceil(Math.max(ax, bx) + r);
      const Y0 = Math.floor(Math.min(ay, by) - r), Y1 = Math.ceil(Math.max(ay, by) + r);
      for (let sy = Y0;sy <= Y1; sy++)
        for (let sx = X0;sx <= X1; sx++) {
          const px = sx + 0.5, py = sy + 0.5, u = clamp(((px - ax) * dx + (py - ay) * dy) / L2);
          const ex = ax + dx * u - px, ey = ay + dy * u - py, d = Math.sqrt(ex * ex + ey * ey) / r;
          if (d >= 1)
            continue;
          const f = 1 - d;
          this.add(sx, sy, c, f * f * k);
        }
    }
    glowRing(x, y, R, r, c, k = 0.5) {
      if (r < 1 || k <= 0.004)
        return;
      const cx = this.toX(x, y), cy = this.toY(x, y), E = R + r;
      for (let sy = Math.floor(cy - E);sy <= Math.ceil(cy + E); sy++)
        for (let sx = Math.floor(cx - E);sx <= Math.ceil(cx + E); sx++) {
          const d = Math.abs(Math.hypot(sx + 0.5 - cx, sy + 0.5 - cy) - R) / r;
          if (d >= 1)
            continue;
          const f = 1 - d;
          this.add(sx, sy, c, f * f * k);
        }
    }
    sprite(rows, pal, x, y, opts = {}) {
      let s = sprites.get(rows);
      if (!s)
        sprites.set(rows, s = rows.map((r) => [...r]));
      const k = opts.scale ?? 1, a = opts.a ?? 1, W = s[0]?.length ?? 0, cache = {};
      for (let r = 0;r < s.length; r++)
        for (let q = 0;q < s[r].length; q++) {
          const ch = s[r][q];
          if (ch === "." || ch === " ")
            continue;
          let c = opts.tint;
          if (c === undefined) {
            c = cache[ch];
            if (c === undefined)
              c = cache[ch] = pal[ch] === undefined ? 0 : hex(pal[ch]);
          }
          if (!c)
            continue;
          const col = opts.flip ? W - 1 - q : q, row = opts.flipY ? s.length - 1 - r : r;
          if (k === 1)
            this.dot(x + col, y + row, c, a);
          else
            this.rect(x + col * k, y + row * k, k, k, c, a);
        }
    }
    text(str, x, y, c, opts = {}) {
      const font = opts.font ?? "mini", k = opts.scale ?? 1, a = opts.a ?? 1, w = textWidth(str, font) * k;
      const left = Math.round(opts.align === "center" ? x - w / 2 : opts.align === "right" ? x - w : x), top = Math.round(y);
      const { outline: ol, shadow: sh } = opts;
      if (ol !== undefined)
        rasterText(str, font, (gx, gy) => this.rect(left + gx * k - 1, top + gy * k - 1, k + 2, k + 2, ol, a));
      if (sh !== undefined)
        rasterText(str, font, (gx, gy) => this.rect(left + gx * k + 1, top + gy * k + 1, k, k, sh, a));
      rasterText(str, font, (gx, gy) => this.rect(left + gx * k, top + gy * k, k, k, call(c, gx, gy), a));
    }
    measure(str, opts = {}) {
      const k = opts.scale ?? 1;
      return [textWidth(str, opts.font ?? "mini") * k, FONTS[opts.font ?? "mini"].h * k];
    }
    mask(m, x, y, c, a = 1) {
      for (let my = 0;my < m.h; my++)
        for (let mx = 0;mx < m.w; mx++)
          if (m.data[my * m.w + mx])
            this.dot(x + mx, y + my, call(c, mx, my), call(a, mx, my));
    }
    outline(m, x, y, c, a = 1) {
      const at = (mx, my) => mx >= 0 && my >= 0 && mx < m.w && my < m.h && m.data[my * m.w + mx];
      for (let my = -1;my <= m.h; my++)
        for (let mx = -1;mx <= m.w; mx++)
          if (!at(mx, my) && (at(mx - 1, my) || at(mx + 1, my) || at(mx, my - 1) || at(mx, my + 1)))
            this.dot(x + mx, y + my, call(c, mx, my), call(a, mx, my));
    }
  }
  // ../../vendor/pixelfx/src/core/actor.js
  var HERO = [
    "....kkkkk...",
    "..kkhhhhhk..",
    ".khhhhhhhhk.",
    ".khhhhhhhhhk",
    ".khhssssshhk",
    ".khsessesshk",
    ".khsessesshk",
    "..ksssssssk.",
    "...kkSSSkk..",
    "..kttttttk..",
    ".kttTttTttk.",
    ".ksttTTttsk.",
    ".kstttttttk.",
    "..kbbbbbbk..",
    "..kppkkppk..",
    "..kppk.kppk.",
    "..kppk.kppk.",
    "..koook.kook",
    "..kkkkk.kkkk"
  ];
  var HERO_PAL = {
    k: "#17121f",
    h: "#7a4128",
    s: "#f3c49d",
    S: "#c98b6c",
    e: "#17121f",
    t: "#5f6f94",
    T: "#46536f",
    b: "#8a5a32",
    p: "#38334a",
    o: "#6a4030",
    H: "#a35d34",
    w: "#ffffff",
    m: "#a3564a",
    g: "#e8c060",
    L: "#7f90b6",
    O: "#8f5a3f",
    P: "#4b4560",
    c: "#f53cd1",
    C: "#ff8fe6",
    D: "#a31f8a"
  };
  var DUMMY_PAL = {
    k: "#0e0c14",
    A: "#e4e6ec",
    B: "#b6b9c3",
    C: "#868995",
    D: "#5c5e6a",
    E: "#6e707c",
    F: "#4b4d58",
    G: "#34353f",
    J: "#2a2b33",
    m: "#f53cd1"
  };
  var HERO2 = [
    "...........kkk..........",
    "..........kAABk.........",
    ".........kAAABJk........",
    ".........kABBJJk........",
    ".........kBBBJCDk.......",
    ".........kBCJDDDk.......",
    ".........kkJJJDk........",
    ".......kkkkABBJCkk......",
    "......kAABCJBCCCkDk.....",
    "......kABBCJCCCmDkDk....",
    "......kBBCDDJCDDDkDk....",
    "......kABCDJDDDDDkk.....",
    ".....kAABDkDDDDJkk......",
    ".....kABCDkDDJJGkk......",
    ".....kABCkJJJGGGkk......",
    "....kJJCDkFFFGGGk.......",
    "....kAJJDkJJJGGGk.......",
    "....kJCJJkABBJGGk.......",
    ".....kJCCkBBCDJJJk......",
    ".....kCCCJBBCDJJDk......",
    ".....kCCCDJCCDkJDDk.....",
    "......kCDDJBCDkDDDk.....",
    ".......kDJJJCDkDDDkk....",
    ".......kJBCJCDkDDDkk....",
    ".......kBDJBCDkCDDkk....",
    "........kJJBCDkCDDk.....",
    "........kBBBCDkCCDDk....",
    "........kBBBCDkCCDDk....",
    ".........kBBCDkJDDDk....",
    "........kBJJJJkCJJJk....",
    "........kBBCCDkCCDDk....",
    "........kBBCDDkCDDk.....",
    "........kBBCDkCCDDk.....",
    "........kBCCDkCCDDk.....",
    "........kBCDDkCDDDk.....",
    ".......kJBCJkkkDJkkkk...",
    ".......kAJJAAAAkCCCCCk..",
    "........kkkkkkkkkkkkk..."
  ];
  function maskOf(rows, k = 1) {
    const h = rows.length * k, w = rows[0].length * k, data = new Uint8Array(w * h);
    rows.forEach((r, y) => [...r].forEach((ch, x) => {
      if (ch === ".")
        return;
      for (let j = 0;j < k * k; j++)
        data[(y * k + (j / k | 0)) * w + x * k + j % k] = 1;
    }));
    return { w, h, data };
  }
  var MASKS = { 1: maskOf(HERO, 1), 2: maskOf(HERO2, 1) };
  function pixelsOf(rows, pal) {
    const w = rows[0].length, data = new Uint32Array(w * rows.length);
    rows.forEach((r, y) => [...r].forEach((ch, x) => data[y * w + x] = ch === "." ? 0 : hex(pal[ch])));
    return data;
  }
  var PIXELS = { 1: pixelsOf(HERO, HERO_PAL), 2: pixelsOf(HERO2, DUMMY_PAL) };
  function stockActor(k = 1) {
    k = k === 2 ? 2 : 1;
    const m = MASKS[k], x = -Math.floor(m.w / 2), y = -m.h;
    return { mask: m, pixels: PIXELS[k], x, y, w: m.w, h: m.h, k, head: [0, y], chest: [0, k === 2 ? -26 : y + 11], ...k === 2 ? { eyes: [[13, 3], [15, 3]] } : {} };
  }

  // ../../vendor/pixelfx/src/core/fx.js
  function createFrame(w, h, ox = 0, oy = 0) {
    return { w, h, ox, oy, color: new Uint32Array(w * h), light: new Uint32Array(w * h) };
  }
  function clearFrame(f) {
    f.color.fill(0);
    f.light.fill(0);
    return f;
  }
  var painters = new WeakMap;
  function painterFor(frame) {
    let p = painters.get(frame);
    if (!p)
      painters.set(frame, p = new Painter(frame));
    return p.reset();
  }
  var FADE = 0.3;
  var isRamp = (v) => Array.isArray(v) && v.length > 0 && v.every((c) => typeof c === "number" || /^#[0-9a-f]{3,8}$/i.test(c));
  function resolveOptions(meta, o = {}) {
    const opts = { ...meta.options ?? {}, ...o };
    for (const [k, def] of Object.entries(meta.options ?? {}))
      if (isRamp(def) && isRamp(o[k]) && o[k].length !== def.length)
        opts[k] = fit(o[k], def.length).map(toHex);
    if (meta.actor && !opts.actor)
      opts.actor = stockActor(meta.actor === 2 ? 2 : 1);
    return opts;
  }
  function createFx(mod, o = {}) {
    const meta = mod.meta ?? {};
    const opts = resolveOptions(meta, o);
    const impl = mod.create ? mod.create(opts) : mod;
    const D = meta.duration ?? 1;
    let t = 0, stopAt = Infinity;
    return {
      meta,
      options: opts,
      get t() {
        return t;
      },
      update(dt) {
        t += dt;
        if (!impl.update)
          return;
        const n = Math.max(1, Math.ceil(dt * 120 - 0.000000001));
        for (let i = 0;i < n; i++)
          impl.update(dt / n, opts);
      },
      draw(frame, layer) {
        const p = painterFor(frame);
        p.place(opts.x ?? 0, opts.y ?? 0, !!opts.flip, opts.angle ?? 0);
        p.fade = stopAt === Infinity ? 1 : clamp(1 - (t - stopAt) / FADE);
        p.lightK = opts.light ?? 1;
        const tt = meta.loop ? t % D : Math.min(t, D);
        if (layer !== "front" && impl.drawBack) {
          p.layer = "back";
          impl.drawBack(p, tt, opts);
        }
        if (layer !== "back") {
          p.layer = "front";
          impl.draw(p, tt, opts);
        }
      },
      stop() {
        if (stopAt === Infinity)
          stopAt = t;
      },
      done() {
        return t - stopAt >= FADE || !meta.loop && t >= D;
      }
    };
  }
  // ../../vendor/pixelfx/src/core/scene.js
  var SKY = hex("#15131d");
  var SKY_TOP = hex("#0d0b14");
  var SKY_LOW = hex("#221d33");
  var FLOOR_EDGE = hex("#4a4263");
  var FLOOR = hex("#2b2639");
  var FLOOR_DARK = hex("#211d2d");
  var MORTAR = hex("#1a1724");
  // ../../vendor/pixelfx/src/core/rig.js
  var PAL2 = Object.fromEntries(Object.entries(DUMMY_PAL).map(([k, v]) => [k, hex(v) >>> 0]));
  var INK2 = PAL2.k;
  var SEAM = PAL2.J;
  var MARK = PAL2.m;
  var SHELL = [PAL2.A, PAL2.B, PAL2.C, PAL2.D];
  var CORE = [PAL2.E, PAL2.F, PAL2.G, PAL2.G];
  var DEG = Math.PI / 180;
  var add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  var mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  var len = (a) => Math.hypot(a[0], a[1], a[2]);
  var unit = (a) => mul(a, 1 / (len(a) || 0.000001));
  var rotY = (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    return [c, 0, s, 0, 1, 0, -s, 0, c];
  };
  var rotZ = (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    return [c, -s, 0, s, c, 0, 0, 0, 1];
  };
  var mm = (A, B) => {
    const o = new Array(9);
    for (let r = 0;r < 3; r++)
      for (let c = 0;c < 3; c++)
        o[r * 3 + c] = A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c];
    return o;
  };
  var mv = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
  var clamp01 = (v) => Math.max(0, Math.min(1, v));
  var M = {
    pelvis: 19.7,
    spine1: 2.8,
    spine2: 4.6,
    shoulderUp: 2.5,
    shoulderOut: 5.9,
    neckUp: 4,
    headUp: 3.1,
    hipDown: 1.1,
    hipOut: 2.8,
    thigh: 8.6,
    shin: 8.3,
    upper: 7.6,
    fore: 7.4,
    turn: 36 * DEG
  };
  var STAND = { lean: 0, crouch: 0, yaw: 0, fx: -3, fy: -15, bx: 5, by: -15, ffx: -2, ffy: -4, fbx: 3, fby: -4 };
  function ik(a, target, L1, L2, pole) {
    let to = sub(target, a), d = len(to);
    const reach = L1 + L2 - 0.02;
    if (d > reach) {
      to = mul(to, reach / d);
      d = reach;
    }
    const u = unit(to), along = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - along * along));
    let v = sub(pole, mul(u, dot(pole, u)));
    v = len(v) < 0.0001 ? unit(cross(u, [0, 0, 1])) : unit(v);
    return { joint: add(a, add(mul(u, along), mul(v, h))), end: add(a, to), u, v };
  }
  function frame(t, R) {
    return { t, R };
  }
  function boneFrame(a, b, pole) {
    const x = unit(sub(b, a));
    let y = sub(pole, mul(x, dot(pole, x)));
    y = len(y) < 0.0001 ? unit(cross(x, [0, 0, 1])) : unit(y);
    const z = cross(x, y);
    return frame(a, [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]);
  }
  var weaponOf = (name) => WEAPONS[name];
  function solve(pose) {
    const q = { ...STAND, ...pose }, lean = q.lean, W = q.weapon && weaponOf(q.weapon), OW = q.offWeapon && weaponOf(q.offWeapon);
    const sa = q.sa ?? 0, wl = q.wl ?? 1, axisZ = Math.sqrt(Math.max(0, 1 - wl * wl)) * (q.wz ?? 1);
    const axis = [Math.cos(sa) * wl, -Math.sin(sa) * wl, axisZ], side = [-Math.sin(sa), -Math.cos(sa), 0];
    const two = !!(q.two && W), nearZ = q.fz ?? (two ? 3 : 4.5);
    const fwd = (q.fx - STAND.fx) / 24, farFwd = two ? 0 : (q.bx - STAND.bx) / 22;
    let turn = M.turn + (fwd >= 0 ? -44 * DEG * Math.min(1, fwd) : 28 * DEG * Math.min(1, -fwd * 1.8));
    turn += (farFwd > 0 ? 34 * DEG * Math.min(1, farFwd) : 0) + (q.twist ?? 0) * 4 * DEG;
    if (q.turn !== undefined)
      turn = q.turn;
    const hipTurn = M.turn + (turn - M.turn) * 0.45, tilt = Math.atan2(lean, 13);
    const Rp = mm(rotZ(-tilt * 0.25), rotY(-hipTurn)), Rc = mm(rotZ(-tilt), rotY(-turn));
    const ankleN = [q.ffx, -q.ffy - 1.8, q.fzz ?? 2.4], ankleF = [q.fbx, -q.fby - 1.8, q.bzz ?? -2.4];
    let pelvis = [lean * 0.2, M.pelvis - q.crouch, 0];
    const hipAt = (s) => add(pelvis, mv(Rp, [0, -M.hipDown, s * M.hipOut]));
    const maxLeg = (M.thigh + M.shin) * 0.995;
    for (const [s, a] of [[1, ankleN], [-1, ankleF]]) {
      const h = hipAt(s), dx = h[0] - a[0], dz = h[2] - a[2], flat = dx * dx + dz * dz;
      if (flat < maxLeg * maxLeg) {
        const top = a[1] + Math.sqrt(maxLeg * maxLeg - flat);
        if (h[1] > top)
          pelvis = [pelvis[0], pelvis[1] - (h[1] - top), pelvis[2]];
      }
    }
    const waist = add(pelvis, [Math.sin(tilt * 0.45) * M.spine1, Math.cos(tilt * 0.45) * M.spine1, 0]);
    const chest = add(waist, [Math.sin(tilt) * M.spine2, Math.cos(tilt) * M.spine2, 0]);
    const neck = add(chest, mv(Rc, [0, M.neckUp, 0]));
    const headTurn = M.turn * 0.9 + (turn - M.turn) * 0.35, nod = tilt * 0.35 + (q.hy ?? 0) * 7 * DEG, roll = (q.hx ?? 0) * 7 * DEG;
    const Rh = mm(rotZ(-nod - roll), rotY(-headTurn));
    const head = add(neck, mv(Rh, [0.15, M.headUp, 0]));
    const pick = (s, target) => {
      const base = add(chest, mv(Rc, [0, M.shoulderUp, s * M.shoulderOut])), to = sub(target, base), d = len(to);
      return add(base, mul(unit(to), Math.min(1.8, Math.max(0, d - 11) * 0.35)));
    };
    const nearT = [q.fx, -q.fy, nearZ];
    const farT = two ? [q.fx + axis[0] * W.two, -q.fy + axis[1] * W.two, nearZ + axis[2] * W.two] : [q.bx, -q.by, q.bz ?? (q.armsFront ? 5.5 : -4.5)];
    const sN = pick(1, nearT), sF = pick(-1, farT);
    const pole = (s, T, shoulder, hold) => {
      const up = clamp01((T[1] - shoulder[1] + 2) / 10);
      const base = [-0.55 + up * 1.1, -1 + up * 0.9, s * (0.45 + up * 0.5)];
      if (!hold)
        return base;
      const u = unit(sub(T, shoulder));
      let best = base, score = Infinity;
      for (let i = 0;i < 16; i++) {
        const a = i / 16 * Math.PI * 2, x = unit(cross(u, [0.3, 1, 0.2])), y = cross(u, x), v = add(mul(x, Math.cos(a)), mul(y, Math.sin(a)));
        const A = ik(shoulder, T, M.upper, M.fore, v), f = unit(sub(A.end, A.joint));
        const cost = Math.abs(dot(f, hold)) * 0.7 + (1 - dot(unit(base), v)) * 0.55;
        if (cost < score) {
          score = cost;
          best = v;
        }
      }
      return best;
    };
    const holdN = W ? W.across ? side : axis : null, holdF = two ? W.across ? side : axis : OW ? [Math.cos(q.sb ?? Math.PI), -Math.sin(q.sb ?? Math.PI), 0] : null;
    const armN = ik(sN, nearT, M.upper, M.fore, pole(1, nearT, sN, holdN)), armF = ik(sF, farT, M.upper, M.fore, pole(-1, farT, sF, holdF));
    const kneePole = (s) => mv(Rp, [1, 0, s * 0.35]);
    const hipN = hipAt(1), hipF = hipAt(-1);
    const legN = ik(hipN, ankleN, M.thigh, M.shin, kneePole(1)), legF = ik(hipF, ankleF, M.thigh, M.shin, kneePole(-1));
    const footDir = (s) => {
      const t = hipTurn * 0.6 + s * 8 * DEG;
      return [Math.cos(t), 0, Math.sin(t)];
    };
    const B = {
      pelvis: frame(pelvis, Rp),
      waist: frame(waist, mm(rotZ(-tilt * 0.6), rotY(-(turn + hipTurn) / 2))),
      chest: frame(chest, Rc),
      head: frame(head, Rh),
      neck: frame(neck, Rh),
      upperN: boneFrame(sN, armN.joint, armN.v),
      foreN: boneFrame(armN.joint, armN.end, armN.v),
      upperF: boneFrame(sF, armF.joint, armF.v),
      foreF: boneFrame(armF.joint, armF.end, armF.v),
      thighN: boneFrame(hipN, legN.joint, legN.v),
      shinN: boneFrame(legN.joint, legN.end, legN.v),
      thighF: boneFrame(hipF, legF.joint, legF.v),
      shinF: boneFrame(legF.joint, legF.end, legF.v)
    };
    B.footN = frame(legN.end, mm(rotY(-Math.atan2(footDir(1)[2], footDir(1)[0])), rotZ(q.toeF ? -55 * DEG : 0)));
    B.footF = frame(legF.end, mm(rotY(-Math.atan2(footDir(-1)[2], footDir(-1)[0])), rotZ(q.toeB ? -55 * DEG : 0)));
    return { B, W, OW, q, axis, side, armN, armF, legN, legF, sN, sF, hipN, hipF, turn };
  }
  var BW = 300;
  var BH = 240;
  var OX = 150;
  var OY = 180;
  var Zb = new Float32Array(BW * BH);
  var Tone = new Float32Array(BW * BH);
  var Part = new Int8Array(BW * BH);
  var Mat = new Int8Array(BW * BH);
  var Fr = new Int8Array(BW * BH);
  var LX = new Float32Array(BW * BH);
  var LY = new Float32Array(BW * BH);
  var Col = new Uint32Array(BW * BH);
  var touched = [];
  var LIGHT = unit([-0.55, 0.72, 0.5]);
  var curFrameIndex = 0;
  var onlyPart = 0;
  function plot(i, z, tone, part, mat, wx, wy, color) {
    if (onlyPart && part !== onlyPart)
      return;
    if (Part[i] === 0)
      touched.push(i);
    else if (z <= Zb[i])
      return;
    Zb[i] = z;
    Tone[i] = tone;
    Part[i] = part;
    Mat[i] = mat;
    Fr[i] = curFrameIndex;
    LX[i] = wx;
    LY[i] = wy;
    Col[i] = color;
  }
  var PART = { pelvis: 1, waist: 2, chest: 3, neck: 4, head: 5, face: 6, upperN: 7, elbowN: 8, foreN: 9, handN: 10, upperF: 11, elbowF: 12, foreF: 13, handF: 14, thighN: 15, kneeN: 16, shinN: 17, footN: 18, thighF: 19, kneeF: 20, shinF: 21, footF: 22, weapon: 23, offWeapon: 24 };
  var STEEL = Object.fromEntries(Object.entries({ hi: "#ffffff", a: "#e8edf6", b: "#a4afc6", d: "#68748f", gold: "#ffd84a", goldD: "#b8862a", grip: "#7a3a2a", gripD: "#4a2018", wood: "#8a5a32", woodD: "#5a3820", dark: "#3a3448", darkD: "#262033", olive: "#58663f", oliveA: "#7d8c58", oliveD: "#3a4529" }).map(([k, v]) => [k, hex(v) >>> 0]));
  function blade(T, from, length, w) {
    for (let i = from;i <= from + length + 0.01; i += 0.4) {
      const r = i - from, wd = r > length - 5 ? Math.max(0, (length - r) / 5 * w) : w;
      for (let k = -wd;k <= wd + 0.01; k += 0.4)
        T(i, k, k < -w * 0.4 ? STEEL.hi : k > w * 0.4 ? STEEL.d : STEEL.a);
    }
  }
  var haft = (T, from, to, a, d, r = 0.8) => {
    for (let i = from;i <= to; i += 0.4)
      for (let k = -r;k <= r + 0.01; k += 0.4)
        T(i, k, k > 0.1 ? d : a);
  };
  var WEAPONS = {
    sword: { two: -4.4, draw(T, q) {
      const end = q.two ? -6.5 : -2.6;
      haft(T, end, 2.2, STEEL.grip, STEEL.gripD);
      for (let k = -1.4;k <= 1.4; k += 0.4)
        T(end - 0.4, k, STEEL.gold);
      for (let k = -4.6;k <= 4.6; k += 0.4)
        T(2.6, k, Math.abs(k) > 3.8 ? STEEL.goldD : STEEL.gold), T(3, k, STEEL.goldD);
      blade(T, 3.2, 25, 2.2);
    } },
    greatsword: { two: -4.8, draw(T) {
      haft(T, -7.2, 2.2, STEEL.grip, STEEL.gripD);
      for (let k = -1.8;k <= 1.8; k += 0.4)
        T(-7.6, k, STEEL.gold);
      for (let k = -6.6;k <= 6.6; k += 0.4)
        T(2.6, k, Math.abs(k) > 5.6 ? STEEL.goldD : STEEL.gold), T(3, k, STEEL.goldD);
      blade(T, 3.2, 31, 3);
      for (let i = 4;i <= 28; i += 0.4)
        T(i, 0, STEEL.b);
    } },
    dagger: { draw(T) {
      haft(T, -2.4, 1.8, STEEL.grip, STEEL.gripD);
      for (let k = -2.6;k <= 2.6; k += 0.4)
        T(2.2, k, STEEL.goldD);
      blade(T, 2.6, 10, 1.3);
    } },
    spear: { two: -12, draw(T) {
      haft(T, -18, 36, STEEL.wood, STEEL.woodD, 0.5);
      blade(T, 36, 11, 2);
      for (let k = -2.4;k <= 2.4; k += 0.4)
        T(36, k, STEEL.goldD);
    } },
    hammer: { two: -7, draw(T) {
      for (const lift of [-0.8, 0, 0.8])
        for (let i = -10;i <= 18; i += 0.4)
          for (let k = -0.8;k <= 0.81; k += 0.4)
            T(i, k, k > 0.1 ? STEEL.woodD : STEEL.wood, lift);
      for (let i = 18;i <= 28; i += 0.4)
        for (let k = -9;k <= 9; k += 0.4) {
          const face = Math.abs(k) > 7.4 ? k < 0 ? STEEL.a : STEEL.d : i < 20 ? STEEL.hi : i > 26.4 ? STEEL.d : Math.abs(k) < 2 ? STEEL.gold : STEEL.b;
          T(i, k, face, 4.5);
          T(i, k, face, -4.5);
          if (i < 18.4 || i > 27.6 || Math.abs(k) > 8.6)
            for (let l = -4;l <= 4; l += 0.4)
              T(i, k, k < 0 ? STEEL.a : i > 27.6 ? STEEL.d : STEEL.b, l);
        }
    } },
    scythe: { two: -11, draw(T) {
      haft(T, -16, 31, STEEL.dark, STEEL.darkD, 0.5);
      for (let j = 0;j <= 28; j += 0.4) {
        const u = j / 28, w = 3.2 * (1 - u) + 0.3, b = 31.5 - u * u * 12;
        for (let k = -w;k <= w; k += 0.4)
          T(b + k, j + 0.8, k > w * 0.3 ? STEEL.hi : k < -w * 0.4 ? STEEL.d : STEEL.b);
      }
    } },
    claw: { draw(T) {
      for (const q0 of [-2.4, 0, 2.4])
        for (let i = 2;i <= 9.5; i += 0.4) {
          const u = (i - 2) / 7.5, k = q0 + u * u * 1.8;
          T(i, k, u > 0.55 ? STEEL.hi : STEEL.a);
          if (u < 0.6)
            T(i, k + 0.8, STEEL.d);
        }
    } },
    bow: { across: true, draw(T, q, off) {
      for (let u = -1;u <= 1.001; u += 0.025) {
        const k = u * 17, i = 6 * (1 - u * u) - 1;
        T(i, k, Math.abs(u) > 0.85 ? STEEL.goldD : STEEL.wood);
        T(i + 0.8, k, STEEL.woodD);
      }
      const tipA = T.at(-1, -17), tipB = T.at(-1, 17), mid = q.pull ? off : T.at(-1, 0);
      const line = (A, B, c) => {
        const n = Math.max(2, Math.ceil(len(sub(B, A)) / 0.4)), Z = STEEL.a;
        for (let k = 0;k <= n; k++) {
          const P = add(A, mul(sub(B, A), k / n)), wx = Math.round(P[0]), wy = Math.round(P[1]), idx = (OY - wy) * BW + (OX + wx);
          curFrameIndex = -1;
          plot(idx, P[2] + 0.05, 2, PART.weapon, 2, wx, wy, c ?? Z);
        }
      };
      line(tipA, mid);
      line(tipB, mid);
      if (q.nocked) {
        const nock = mid, tip = T.at(13, 0);
        line(nock, tip, STEEL.wood);
        for (let i = 9;i <= 13; i += 0.4)
          for (let k = -(13 - i) * 0.45;k <= (13 - i) * 0.45; k += 0.4)
            T(i, k, STEEL.hi);
      }
    } },
    pistol: { across: true, draw(T) {
      for (let i = -1;i <= 9.5; i += 0.4)
        for (let k = -4.2;k <= -2.4; k += 0.4)
          T(i, k, k < -3.6 ? STEEL.a : k > -2.9 ? STEEL.d : STEEL.b);
      for (let i = -1.2;i <= 1.2; i += 0.4)
        for (let k = -2.4;k <= 2.4; k += 0.4)
          T(i, k, STEEL.gripD);
      T(9, -4.6, STEEL.hi);
    } },
    launcher: { two: -9, draw(T) {
      for (let i = -14;i <= 22; i += 0.4)
        for (let k = -6;k <= -1; k += 0.4)
          T(i, k, k < -4.8 ? STEEL.oliveA : k > -2.2 ? STEEL.oliveD : Math.abs(i - 3) < 1.4 ? STEEL.gold : STEEL.olive);
      for (let k = -6.8;k <= -0.2; k += 0.4)
        T(22.4, k, STEEL.b), T(-14.4, k, STEEL.d);
    } },
    handle: { draw(T) {
      haft(T, -2.6, 6, STEEL.grip, STEEL.gripD);
      for (let k = -1.6;k <= 1.6; k += 0.4)
        T(-3, k, STEEL.gold), T(6.4, k, STEEL.gold);
    } }
  };
  var REST_FRAMES = null;
  REST_FRAMES = solve({}).B;
  var CACHE = new Map;

  // ../../vendor/pixelfx/src/core/act.js
  var TW = 38;
  var TH = 52;
  var TP = Object.fromEntries(Object.entries({ ink: "#0b0a1a", wood: "#724c2e", woodL: "#a0703a", woodD: "#4e331f", straw: "#d2aa55", strawL: "#f0d98a", burlapD: "#86643a", burlap: "#b38b57", burlapL: "#c9a26c", red: "#9a2f3c", redL: "#c4434f", white: "#ffffff" }).map(([k, v]) => [k, hex(v)]));
  var DUST = ["#efe7dc", "#c9bfb8", "#8f8693", "#5a5468"].map(hex);
  var DUMMY = new Uint32Array(TW * TH);
  (function buildDummy() {
    const px = (x, y, c) => {
      if (x >= 0 && y >= 0 && x < TW && y < TH)
        DUMMY[y * TW + x] = c;
    };
    const R = (x, y, w, h, c) => {
      for (let j = 0;j < h; j++)
        for (let i = 0;i < w; i++)
          px(x + i, y + j, c);
    };
    R(15, 38, 8, 14, TP.ink);
    R(16, 34, 6, 18, TP.wood);
    R(16, 34, 2, 18, TP.woodL);
    R(20, 34, 2, 18, TP.woodD);
    R(1, 18, 36, 1, TP.ink);
    R(1, 23, 36, 1, TP.ink);
    R(1, 19, 36, 4, TP.wood);
    R(1, 19, 36, 1, TP.woodL);
    R(1, 22, 36, 1, TP.woodD);
    for (const [bx, s] of [[0, -1], [33, 1]]) {
      R(bx, 17, 5, 8, TP.straw);
      for (const [dx, dy, c] of [[2, 16, TP.straw], [3, 15, TP.strawL], [1, 17, TP.strawL], [2, 25, TP.straw], [1, 26, TP.strawL], [3, 25, TP.burlapD], [2, 19, TP.strawL], [3, 21, TP.strawL], [1, 22, TP.burlapD], [2, 23, TP.strawL]])
        px(bx + dx, dy, c);
      px(s < 0 ? bx - 1 : bx + 5, 19, TP.straw);
      px(s < 0 ? bx - 1 : bx + 5, 22, TP.strawL);
    }
    const sack = (x, y, w, h) => {
      R(x + 1, y, w - 2, 1, TP.ink);
      R(x + 1, y + h - 1, w - 2, 1, TP.ink);
      R(x, y + 1, 1, h - 2, TP.ink);
      R(x + w - 1, y + 1, 1, h - 2, TP.ink);
      R(x + 1, y + 1, w - 2, h - 2, TP.burlap);
      R(x + w - 4, y + 1, 3, h - 2, TP.burlapD);
      R(x + 1, y + h - 3, w - 2, 2, TP.burlapD);
      R(x + 1, y + 1, 1, h - 4, TP.burlapL);
      R(x + 1, y + 1, w - 6, 1, TP.burlapL);
      for (let j = y + 2;j < y + h - 2; j += 3)
        for (let i = x + 3 + j % 2;i < x + w - 4; i += 4)
          px(i, j, TP.burlapD);
    };
    sack(9, 17, 20, 24);
    for (let y = 19;y < 36; y++)
      for (let x = 11;x < 27; x++) {
        const d = Math.hypot(x - 18.5, y - 27);
        if (d > 4 && d < 5.4 || d < 1.9)
          px(x, y, x + y < 45 ? TP.redL : TP.red);
      }
    for (let x = 10;x < 28; x++) {
      px(x, 36, x & 1 ? TP.woodL : TP.straw);
      px(x, 37, x & 1 ? TP.woodD : TP.wood);
    }
    for (const [x, y, c] of [[11, 41, TP.straw], [12, 42, TP.strawL], [14, 41, TP.strawL], [15, 42, TP.straw], [23, 41, TP.straw], [24, 42, TP.strawL], [26, 41, TP.straw], [13, 43, TP.straw], [25, 43, TP.straw]])
      px(x, y, c);
    sack(10, 1, 18, 16);
    for (const ex of [14, 23])
      for (let d = -2;d <= 2; d++) {
        px(ex + d, 7 + d, TP.ink);
        px(ex - d, 7 + d, TP.ink);
      }
    for (let x = 14;x < 24; x++)
      px(x, 12, x & 1 ? TP.ink : TP.burlapD);
    for (const x of [15, 18, 21]) {
      px(x, 11, TP.ink);
      px(x, 13, TP.ink);
    }
    for (let x = 12;x < 26; x++) {
      px(x, 16, x & 1 ? TP.woodL : TP.straw);
      px(x, 17, x & 1 ? TP.wood : TP.woodD);
    }
    for (const [x, y, c] of [[13, 0, TP.straw], [15, 0, TP.strawL], [18, 0, TP.straw], [21, 0, TP.strawL], [24, 0, TP.straw], [9, 4, TP.straw], [28, 6, TP.straw], [8, 7, TP.strawL], [29, 3, TP.strawL]])
      px(x, y, c);
  })();
  var SKINS = { flash: [TP.white, 1], char: [hex("#1a0c0e"), 0.72], ice: [hex("#a8e8ff"), 0.72], shadow: [hex("#3a1a70"), 0.5], holy: [hex("#fff4c0"), 0.5], red: [hex("#ff2040"), 0.45], shock: [hex("#8fd6ff"), 0.6], poison: [hex("#58c43a"), 0.5] };
  var STRAW = [TP.strawL, TP.straw, TP.straw, TP.burlapD, TP.burlapD];
  var REST_MASK = new Uint8Array(24 * 38);
  var REST_PX = new Uint32Array(24 * 38);
  HERO2.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch !== ".") {
      REST_MASK[r * 24 + c] = 1;
      REST_PX[r * 24 + c] = hex(DUMMY_PAL[ch]);
    }
  }));
  var NEAREST = new Int16Array(24 * 38).fill(-1);
  for (let r = 0;r < 38; r++)
    for (let c = 0;c < 24; c++) {
      let best = -1, bd = 1e9;
      for (let y = Math.max(0, r - 7);y < Math.min(38, r + 8); y++)
        for (let x = Math.max(0, c - 7);x < Math.min(24, c + 8); x++) {
          const d = (x - c) * (x - c) + (y - r) * (y - r);
          if (REST_MASK[y * 24 + x] && d < bd) {
            bd = d;
            best = y * 24 + x;
          }
        }
      NEAREST[r * 24 + c] = best;
    }
  // ../../vendor/pixelfx/src/fx/impacts/hit-spark.js
  var meta = {
    name: "Hit spark",
    desc: "The everyday hit: a sharp, lopsided cross flare with one long ray along the blow round a white diamond core, then a cone of sparks and hot chips that fall and bounce.",
    tags: ["impact", "hit", "spark", "combat", "directional", "one-shot"],
    size: [136, 80],
    origin: [44, 64],
    duration: 0.5,
    loop: false,
    fps: 30,
    bg: "ground",
    options: { palette: ["#4a1712", "#c9281f", "#f2561d", "#ff8a2a", "#ffe26b", "#fff3a6", "#ffffff"], height: 20, aim: 0.1, seed: 4 }
  };
  function ray(p, x, y, a, L, w, C, from = 0) {
    const c = Math.cos(a), s = Math.sin(a);
    for (let d = from * L;d <= L; d += 0.5) {
      const u = d / L, hw = w * Math.pow(1 - u, 1.6);
      const col = u < 0.3 ? WHITE : u < 0.62 ? C[5] : u < 0.88 ? C[4] : C[3];
      p.px(x + c * d, y + s * d, col);
      if (hw > 0.45)
        for (let o = 0.5;o <= hw; o += 0.5)
          for (const e of [-o, o])
            p.px(x + c * d - s * e, y + s * d + c * e, u < 0.3 && o < 1 ? C[5] : C[4]);
    }
  }
  function diamond(p, x, y, r, C) {
    for (let dy = -r - 1;dy <= r + 1; dy++)
      for (let dx = -r - 1;dx <= r + 1; dx++) {
        const m = Math.abs(dx) + Math.abs(dy);
        if (m <= r)
          p.px(x + dx, y + dy, WHITE);
        else if (m === r + 1)
          p.px(x + dx, y + dy, C[3]);
      }
  }
  function create(o) {
    const C = fit(o.palette, 7), R = new Rng(o.seed), X = 0, Y = -o.height, A = o.aim, floor = () => 0;
    const ps = new Particles({ rng: R, ground: floor, sparks: [C[6], C[5], C[4], C[2]] });
    const lights = new Lights;
    const tilt = R.range(-0.08, 0.08);
    const rays = [
      { a: A + tilt, L: R.range(33, 37), w: 2.2 },
      { a: A + Math.PI + tilt, L: R.range(8, 10), w: 2.2 },
      { a: A - Math.PI / 2 + tilt, L: R.range(15, 18), w: 2.6 },
      { a: A + Math.PI / 2 + tilt, L: R.range(10, 12), w: 2.3 },
      { a: A - Math.PI / 4 + tilt, L: R.range(5, 7), w: 1 }
    ];
    lights.add(X, Y, 38, C[4], 0.35, 0.18);
    lights.add(X + Math.cos(A) * 10, Y + Math.sin(A) * 10, 22, C[5], 0.45, 0.1);
    lights.add(X, -2, 26, C[3], 0.22, 0.22);
    for (let i = 0;i < 9; i++) {
      const a = A + R.range(-0.6, 0.6) - 0.15, v = R.range(170, 360);
      ps.spawn(P.SPARK, X + 1, Y, Math.cos(a) * v, Math.sin(a) * v - 40, R.range(0.25, 0.45), WHITE, 1, i > 6 ? R.range(0.01, 0.03) : 0);
    }
    for (let i = 0;i < 6; i++) {
      const a = A + R.range(-1.1, 0.5) - 0.3, v = R.range(70, 170);
      ps.spawn(P.GRIT, X + 1, Y, Math.cos(a) * v, Math.sin(a) * v - R.range(30, 80), R.range(0.35, 0.45), R.pick([C[5], C[4], C[4], C[3]]), 1);
    }
    let t = 0;
    return {
      update(dt) {
        t += dt;
        ps.update(dt);
        lights.update(dt);
      },
      draw(p) {
        ps.draw(p);
        if (t < 0.025) {
          for (const r of rays)
            ray(p, X, Y, r.a, r.L, r.w, C);
          diamond(p, X, Y, 4, C);
        } else if (t < 0.058) {
          for (const r of rays)
            ray(p, X, Y, r.a, r.L * 1.2, r.w * 0.55, C, 0.12);
          diamond(p, X, Y, 3, C);
        } else if (t < 0.092) {
          const r = rays[0];
          ray(p, X, Y, r.a, r.L * 1.3, 0.6, [C[0], C[1], C[2], C[3], C[3], C[4]], 0.4);
        }
        const pop = Math.exp(-t / 0.045);
        if (pop > 0.02) {
          p.glow(X, Y, 22, C[4], 0.3 * pop);
          p.glow(X, Y, 7, WHITE, 0.15 * pop);
          p.glowLine(X, Y, X + Math.cos(A) * 26, Y + Math.sin(A) * 26, 4, C[5], 0.25 * pop);
        }
        lights.draw(p);
      }
    };
  }

  // ../../vendor/pixelfx/src/fx/spawn/poof.js
  var meta2 = {
    name: "Poof",
    desc: "A cartoon death poof: a white pop, a ring of soft round smoke balls bursting out between speed lines, little stars spinning off, and the cloud lifting and thinning away.",
    tags: ["spawn", "death", "despawn", "smoke", "poof", "cartoon", "one-shot"],
    size: [112, 92],
    origin: [56, 80],
    duration: 1.6,
    loop: false,
    fps: 30,
    bg: "ground",
    options: {
      palette: ["#2a2440", "#5e5878", "#9a94b4", "#cdc8e0", "#f2f0fa", "#ffffff"],
      stars: ["#ffd84a", "#fff3a6", "#ffffff"],
      seed: 21
    }
  };
  var CY = -17;
  function create2(o) {
    const C = fit(o.palette, 6), S = fit(o.stars, 3), R = new Rng(o.seed), floor = () => 0;
    const ps = new Particles({ rng: R, ground: floor, sparks: [WHITE, S[1], S[0], C[2]] }), lights = new Lights;
    const balls = [], lines = [];
    const ring = 9;
    for (let i = 0;i < ring; i++) {
      const a = i / ring * TAU + R.range(-0.2, 0.2), sp = R.range(95, 140), r = R.range(5, 7);
      balls.push({ x: Math.cos(a) * 3, y: CY + Math.sin(a) * 3, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.8 - 12, r0: r * 0.5, r1: r, life: R.range(0.7, 1.05), delay: R.range(0, 0.03) });
    }
    for (let i = 0;i < 5; i++) {
      const a = R.range(0, TAU), sp = R.range(20, 60);
      balls.push({ x: Math.cos(a) * 2, y: CY + Math.sin(a) * 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 16, r0: 4, r1: R.range(6.5, 8.5), life: R.range(0.85, 1.2), delay: R.range(0.02, 0.06) });
    }
    for (let i = 0;i < 7; i++) {
      const a = R.range(0, TAU), sp = R.range(170, 240), r = R.range(2.2, 3.6);
      balls.push({ x: Math.cos(a) * 4, y: CY + Math.sin(a) * 4, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.75 - 10, r0: r * 0.6, r1: r, life: R.range(0.32, 0.5), delay: R.range(0.01, 0.04) });
    }
    for (const b of balls)
      b.max = b.life;
    for (let i = 0;i < 12; i++) {
      const a = i / 12 * TAU + R.range(-0.12, 0.12) + 0.13, sa = Math.sin(a);
      lines.push({ a, r1: Math.min(R.range(24, 34), sa > 0.1 ? (-2 - CY) / sa : 99), d: R.range(0, 0.04) });
    }
    for (let i = 0;i < 7; i++) {
      const a = R.range(-Math.PI, 0.3), sp = R.range(70, 125);
      ps.spawn(P.STAR, Math.cos(a) * 6, CY + Math.sin(a) * 6, Math.cos(a) * sp, Math.sin(a) * sp - 30, R.range(0.55, 0.95), R.pick([S[2], S[1], S[1], S[0]]), R.range(1.3, 2.4), R.range(0.02, 0.1));
    }
    for (let i = 0;i < 10; i++) {
      const a = R.range(0, TAU), sp = R.range(40, 110);
      ps.spawn(P.STAR, Math.cos(a) * 5, CY + Math.sin(a) * 5, Math.cos(a) * sp, Math.sin(a) * sp - 20, R.range(0.3, 0.6), R.pick([WHITE, S[1]]), 0.6, R.range(0, 0.08));
    }
    for (let i = 0;i < 6; i++) {
      const s = R.sign();
      ps.spawn(P.DUST, s * R.range(1, 6), -1, s * R.range(25, 70), -R.range(2, 10), R.range(0.4, 0.7), C[2], R.range(1.6, 3), R.range(0.02, 0.08));
    }
    lights.add(0, CY, 46, C[4], 0.8, 0.4);
    lights.add(0, CY, 22, WHITE, 0.8, 0.1);
    let t = 0;
    const radius = (b) => {
      const age = b.max - b.life, u = age / b.max;
      const grow = b.r0 + (b.r1 - b.r0) * ease.outBack(clamp(age / 0.22), 2), breathe = 1 + 0.06 * Math.sin(age * 14 + b.r1);
      return grow * breathe * (u < 0.62 ? 1 : 1 - ease.inBack(clamp((u - 0.62) / 0.38), 1.4));
    };
    const drawBall = (p, b, layer) => {
      const age = b.max - b.life, r = radius(b), a = Math.min(1, age * 20), lit = age < 0.12;
      if (r < 0.6)
        return;
      const hy = (b.y - CY + 6) / 14, lo = hy > 0.4, hi = hy < -0.3;
      if (layer === "shade")
        p.disc(b.x + r * 0.16, b.y + r * 0.2, r, lit ? C[3] : lo ? C[1] : C[2], 0.8 * a);
      else if (layer === "body")
        p.disc(b.x - r * 0.06, b.y - r * 0.08, r * 0.86, lit ? C[4] : lo ? C[2] : C[3], 0.88 * a);
      else if (!lo || lit) {
        p.disc(b.x - r * 0.28, b.y - r * 0.34, r * 0.42, lit || hi ? WHITE : C[4], 0.85 * a);
        if (age < 0.25)
          p.disc(b.x - r * 0.3, b.y - r * 0.38, r * 0.2, WHITE, 0.9 * a * (1 - age / 0.25));
      }
    };
    return {
      update(dt) {
        t += dt;
        for (let i = balls.length - 1;i >= 0; i--) {
          const b = balls[i];
          if (b.delay > 0) {
            b.delay -= dt;
            continue;
          }
          if ((b.life -= dt) <= 0) {
            if (b.r1 > 4)
              ps.spawn(P.STAR, b.x, b.y, 0, -8, 0.22, WHITE, 0.6);
            balls.splice(i, 1);
            continue;
          }
          b.vx -= b.vx * 7 * dt;
          b.vy -= b.vy * 7 * dt + 30 * dt;
          b.x += b.vx * dt;
          b.y = Math.min(b.y + b.vy * dt, -radius(b) * 0.7);
        }
        ps.update(dt);
        lights.update(dt);
      },
      drawBack(p) {
        const s = 1 - smooth(0.1, 0.9, t);
        if (s > 0)
          p.glow(0, -1, 26, C[4], 0.25 * s);
        ps.draw(p, "back");
      },
      draw(p) {
        const live = balls.filter((b) => b.delay <= 0);
        for (const layer of ["shade", "body", "cap"])
          for (const b of live)
            drawBall(p, b, layer);
        if (t < 0.07) {
          const k = t / 0.07;
          p.circle(0, CY, 9 + 3 * k, C[4]);
          p.circle(0, CY, 7 + 3 * k, WHITE);
          flare(p, 0, CY, 20 * (1 - k * 0.5), 1 - k, C);
        }
        const rk = (t - 0.03) / 0.2;
        if (rk > 0 && rk < 1)
          p.ring(0, CY, 8 + 18 * ease.outCubic(rk), Math.max(1, 2.5 * (1 - rk)), rk < 0.3 ? WHITE : C[4], 1.1 - rk);
        for (const l of lines) {
          const u = (t - l.d) / 0.2;
          if (u <= 0 || u >= 1)
            continue;
          const head = 8 + (l.r1 - 8) * ease.outExpo(clamp(u / 0.6)), tail = 8 + (l.r1 - 8) * ease.inCubic(u), ca = Math.cos(l.a), sa = Math.sin(l.a);
          p.line(ca * tail, CY + sa * tail, ca * head, CY + sa * head, (v) => v > 0.6 ? WHITE : C[4]);
          p.glowLine(ca * tail, CY + sa * tail, ca * head, CY + sa * head, 3, C[4], 0.25);
        }
        ps.draw(p, "front");
        lights.draw(p);
      }
    };
  }

  // ../../hooks/fx.ts
  var EFFECTS = { hitSpark: exports_hit_spark, poof: exports_poof };
  function spawnEffect(name, x, y, px, step, options = {}) {
    const mod = EFFECTS[name];
    const [w = 64, h = 64] = mod.meta?.size ?? [];
    const [ox = w / 2, oy = h] = mod.meta?.origin ?? [];
    const frame = createFrame(w, h, -ox, -oy);
    const live = createFx(mod, { x: 0, y: 0, ...options });
    return { live, frame, x, y, px, step };
  }
  var hex2 = (v) => (v < 16 ? "0" : "") + v.toString(16);
  function colorOf(c, alphaK = 1) {
    const r = c & 255;
    const g = c >>> 8 & 255;
    const b = c >>> 16 & 255;
    const a = Math.round((c >>> 24) / 255 * alphaK * 8) / 8;
    if (a <= 0)
      return "";
    const q = (v) => Math.min(255, Math.round(v / 17) * 17);
    return "#" + hex2(q(r)) + hex2(q(g)) + hex2(q(b)) + (a >= 1 ? "" : hex2(Math.round(a * 255)));
  }
  function lightOf(l, k) {
    const r = l & 255;
    const g = l >>> 8 & 255;
    const b = l >>> 16 & 255;
    const m = Math.max(r, g, b);
    if (m < 12)
      return "";
    const s = 255 / m;
    const q = (v) => Math.min(255, Math.round(v * s / 17) * 17);
    const a = Math.round(Math.min(1, m / 255 * k) * 6) / 6;
    return a <= 0 ? "" : "#" + hex2(q(r)) + hex2(q(g)) + hex2(q(b)) + hex2(Math.round(a * 255));
  }
  function boxes(put, e, buf, paint) {
    const step = e.step;
    const W = e.frame.w;
    const w = Math.floor(W / step);
    const h = Math.floor(e.frame.h / step);
    const px = e.px * step;
    const x0 = e.x + e.frame.ox * e.px;
    const y0 = e.y + e.frame.oy * e.px;
    const at = (x, y) => buf[(y * step + (step >> 1)) * W + x * step + (step >> 1)] ?? 0;
    let open = new Map;
    const flush = (o) => put(x0 + o.x * px, y0 + o.y * px, o.n * px + 0.02, o.h * px + 0.02, o.c);
    for (let y = 0;y <= h; y++) {
      const next = new Map;
      if (y < h) {
        let x = 0;
        while (x < w) {
          const c = paint(at(x, y));
          let n = 1;
          while (x + n < w && paint(at(x + n, y)) === c)
            n++;
          if (c) {
            const key = `${x}:${n}:${c}`;
            const was = open.get(key);
            if (was) {
              was.h += 1;
              next.set(key, was);
              open.delete(key);
            } else
              next.set(key, { x, n, y, h: 1, c });
          }
          x += n;
        }
      }
      for (const o of open.values())
        flush(o);
      open = next;
    }
  }
  function stepEffects(list, dt) {
    for (const e of list)
      e.live.update(dt);
    return list.filter((e) => !e.live.done());
  }
  function drawEffects(put, list, light = 1) {
    for (const e of list) {
      clearFrame(e.frame);
      e.live.draw(e.frame, "back");
      e.live.draw(e.frame, "front");
      boxes(put, e, e.frame.color, (v) => colorOf(v));
      boxes(put, e, e.frame.light, (v) => lightOf(v, light));
    }
  }

  // ../../hooks/buds.ts
  var CELL = 0.5;
  var S = 0.5;
  var STEP = 0.02;
  var FPS = 12;
  var STILL = 0;
  var LAPTOP_IN = [3, 4, 4, 5, 6, 7, 8, 9];
  var LAPTOP_LOOP = [10, 11, 12];
  var LAPTOP_OUT = [13, 14, 15, 16, 17, 17, 18, 19];
  var CRAB = [37, 38, 39, 40, 41, 42, 43, 44];
  var INK3 = ["", "#d97757", "#be694d", "#141413", "#8b8b8b", "#d97757"];
  var EMERGE = 0.45;
  var SCOOT_SPEED = 16;
  var LAND = 0.25;
  var FOLD = 0.38;
  var SPAWN_GAP = 0.32;
  var LEAP_GAP = 0.2;
  var RUN_SPEED = 19;
  var FRONT = 4;
  var BACK = 2;
  var VISIBLE = FRONT + BACK;
  var clamp2 = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var smooth2 = (u) => {
    const v = clamp2(u, 0, 1);
    return v * v * (3 - 2 * v);
  };
  var easeOutBack = (u) => {
    const v = clamp2(u, 0, 1) - 1;
    return 1 + 2.7 * v * v * v + 1.7 * v * v;
  };
  var easeOutCubic = (u) => 1 - Math.pow(1 - clamp2(u, 0, 1), 3);
  function hash(a, b = 0) {
    let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  function mix2(a, b, k) {
    let out = "#";
    for (let i = 1;i < 7; i += 2) {
      const va = parseInt(a.slice(i, i + 2), 16);
      const vb = parseInt(b.slice(i, i + 2), 16);
      const v = Math.round(va + (vb - va) * clamp2(k, 0, 1));
      out += (v < 16 ? "0" : "") + v.toString(16);
    }
    return out;
  }
  function alpha(hex, a) {
    const v = Math.round(clamp2(a, 0, 1) * 255);
    return hex.slice(0, 7) + (v < 16 ? "0" : "") + v.toString(16);
  }
  var decoded = new Map;
  function rectsOf(frame) {
    let list = decoded.get(frame);
    if (!list) {
      list = [];
      const text = FRAMES[frame] ?? "";
      for (let i = 0;i + 4 < text.length; i += 5) {
        const v = (k) => parseInt(text.charAt(i + k), 36);
        list.push([v(0), v(1), v(2), v(3), v(4)]);
      }
      decoded.set(frame, list);
    }
    return list;
  }
  function makeBuds() {
    return { list: [], puffs: [], rings: [], kicks: [], fx: [], t: 0, nextSpawnAt: 0, nextLeapAt: 0, rnd: 1 };
  }
  var isBusy = (w) => w.list.length > 0 || w.puffs.length > 0 || w.rings.length > 0 || w.kicks.length > 0 || w.fx.length > 0;
  var sideOf = (g) => ({ x: g.cx - 6.2, y: g.ground - 4.4 });
  function slotOf(g, i) {
    return i < FRONT ? { x: g.cx - 25 - i * 7.2, y: g.ground, back: false } : { x: g.cx - 28.6 - (i - FRONT) * 7.2, y: g.ground - 1.7, back: true };
  }
  var rand2 = (w) => hash(w.rnd++, 313);
  function syncAgents(w, ids, still, g) {
    const want = new Set(ids);
    for (const b of w.list) {
      if (b.done || want.has(b.id))
        continue;
      if (b.state === "queued" || still)
        b.state = "gone";
      else
        b.done = true;
    }
    const known = new Set(w.list.filter((b) => !b.done && b.state !== "gone").map((b) => b.id));
    for (const id of ids) {
      if (known.has(id))
        continue;
      const b = { id, state: "queued", at: w.t, x: 0, y: 0, fromX: 0, fromY: 0, toX: 0, toY: 0, slot: -1, done: false, seed: hash(w.rnd++, 77) };
      w.list.push(b);
      if (still) {
        const slot = slotOf(g, Math.min(VISIBLE - 1, w.list.filter((x) => x.state === "work").length));
        Object.assign(b, { state: "work", x: slot.x, y: slot.y, toX: slot.x, toY: slot.y });
      }
    }
    w.list = w.list.filter((b) => b.state !== "gone");
  }
  var out = (b) => b.state !== "queued" && b.state !== "gone";
  var settled = (b) => out(b) && !b.done && (b.state === "land" || b.state === "work" || b.state === "fly" || b.state === "emerge");
  function dust(w, x, y, n) {
    for (let i = 0;i < n; i++) {
      const s = rand2(w) < 0.5 ? -1 : 1;
      w.puffs.push({ x: x + s * rand2(w) * 1.4, y: y - 0.3, vx: s * (3 + rand2(w) * 5), vy: -(1 + rand2(w) * 2.2), age: 0, life: 0.4 + rand2(w) * 0.3, size: 0.45 + rand2(w) * 0.35, color: "#b9ad9d", spark: false });
    }
  }
  function sparks(w, x, y, n, color, speed) {
    for (let i = 0;i < n; i++) {
      const a = rand2(w) * Math.PI * 2;
      const v = speed * (0.45 + rand2(w) * 0.75);
      w.puffs.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.75 - 3, age: 0, life: 0.35 + rand2(w) * 0.4, size: 0.3 + rand2(w) * 0.3, color: i % 4 === 0 ? "#ffffff" : color, spark: true });
    }
  }
  var MAX_FX = 2;
  var rampOf = (tone) => [mix2(tone, "#000000", 0.75), mix2(tone, "#000000", 0.4), tone, mix2(tone, "#ffffff", 0.45), "#ffffff"];
  function effect(w, name, x, y, px, step, tone, must = false) {
    if (w.fx.length >= MAX_FX) {
      if (!must)
        return false;
      w.fx.shift();
    }
    w.fx.push(spawnEffect(name, x, y, px, step, tone ? { palette: rampOf(tone) } : {}));
    return true;
  }
  function set(b, s, t) {
    b.state = s;
    b.at = t;
  }
  function stepBuds(w, t, g, look) {
    if (t - w.t > 1)
      w.t = t - 1;
    while (w.t + STEP <= t + 0.000000001) {
      w.t += STEP;
      tick(w, w.t, g, look);
    }
  }
  function tick(w, t, g, look) {
    const dt = STEP;
    const side = sideOf(g);
    const spark = look.lit > 0 ? look.tone : "#ffd9b0";
    const staying = w.list.filter(settled);
    const next = w.list.find((b) => b.state === "queued" && !b.done);
    if (next && t >= w.nextSpawnAt && staying.length < VISIBLE) {
      set(next, "emerge", t);
      next.x = side.x;
      next.y = g.ground;
      w.nextSpawnAt = t + SPAWN_GAP;
    }
    for (const b of w.list) {
      const u = t - b.at;
      switch (b.state) {
        case "emerge": {
          const k = u / EMERGE;
          b.x = side.x - 0.5 - 3.4 * smooth2(k);
          b.y = g.ground;
          if (k >= 1) {
            set(b, "fly", t);
            b.fromX = b.x;
            b.fromY = b.y;
            w.kicks.push({ at: t, kind: "spit" });
            if (!effect(w, "poof", b.x + 1.6, b.y - 1, 0.11, 4, undefined))
              sparks(w, b.x + 1.6, b.y - 2, 6, spark, 7);
          }
          break;
        }
        case "fly": {
          const dur = Math.max(0.25, Math.abs(b.toX - b.fromX) / SCOOT_SPEED);
          const k = clamp2(u / dur, 0, 1);
          b.x = b.fromX + (b.toX - b.fromX) * smooth2(k * 0.85 + 0.15 * k * k);
          b.y = b.fromY + (b.toY - b.fromY) * smooth2(k) - Math.abs(Math.sin(u * 15)) * 0.35 * Math.min(1, (1 - k) * 8);
          if (k >= 1) {
            set(b, "land", t);
            b.x = b.toX;
            b.y = b.toY;
            dust(w, b.x, b.y, 4);
          }
          break;
        }
        case "land":
          if (u >= LAND)
            set(b, "work", t);
          break;
        case "work":
          if (b.done && u > 0.7)
            set(b, "pack", t);
          break;
        case "pack":
          if (u >= LAPTOP_OUT.length / FPS)
            set(b, "run", t);
          break;
        case "run": {
          const stop = side.x - 3.9;
          const near = clamp2((stop - b.x) / 3, 0.25, 1);
          b.x = Math.min(stop, b.x + RUN_SPEED * dt * smooth2(u / 0.15 + 0.2) * near);
          const ground = b.toY + (g.ground - b.toY) * smooth2(u / 0.3);
          b.y = ground - Math.abs(Math.sin(u * 15)) * 0.35 * near;
          if (b.x >= stop && t >= w.nextLeapAt) {
            set(b, "leap", t);
            b.fromX = b.x;
            b.fromY = b.toY;
            w.nextLeapAt = t + LEAP_GAP;
          }
          break;
        }
        case "leap": {
          const k = clamp2(u / FOLD, 0, 1);
          b.x = b.fromX + (side.x - 0.3 - b.fromX) * smooth2(k);
          b.y = g.ground;
          if (k >= 1) {
            set(b, "gone", t);
            w.kicks.push({ at: t, kind: "gulp" });
          }
          break;
        }
      }
    }
    let i = 0;
    for (const b of w.list) {
      if (!settled(b))
        continue;
      const slot = slotOf(g, i++);
      b.slot = i - 1;
      b.toX = slot.x;
      b.toY = slot.y;
      if (b.state === "work" || b.state === "land") {
        const d = b.toX - b.x;
        b.x += Math.sign(d) * Math.min(Math.abs(d), 10 * dt);
        b.y += (b.toY - b.y) * Math.min(1, dt * 12);
      }
    }
    w.list = w.list.filter((b) => b.state !== "gone");
    for (let j = w.puffs.length - 1;j >= 0; j--) {
      const p = w.puffs[j];
      if (!p)
        continue;
      p.age += dt;
      if (p.age >= p.life) {
        w.puffs.splice(j, 1);
        continue;
      }
      p.vx *= Math.exp(-3.5 * dt);
      p.vy += (p.spark ? 9 : -1.5) * dt;
      p.x += p.vx * dt;
      p.y = Math.min(g.ground - p.size * 0.5, p.y + p.vy * dt);
    }
    for (let j = w.rings.length - 1;j >= 0; j--) {
      const r = w.rings[j];
      if (!r)
        continue;
      r.age += dt;
      if (r.age >= r.life)
        w.rings.splice(j, 1);
    }
    w.kicks = w.kicks.filter((k) => t - k.at < 1);
    w.fx = stepEffects(w.fx, dt);
  }
  function poseOf(w) {
    const t = w.t;
    const pose = { dx: 0, sx: 1, sy: 1, flash: 0 };
    for (const b of w.list) {
      if (b.state !== "emerge")
        continue;
      const k = smooth2((t - b.at) / EMERGE);
      pose.dx += 0.45 * k;
      pose.sx *= 1 + 0.05 * k;
      pose.sy *= 1 - 0.04 * k;
    }
    for (const kk of w.kicks) {
      const s = t - kk.at;
      const wob = Math.exp(-s * 7) * Math.cos(s * 26);
      if (kk.kind === "spit") {
        pose.dx += 0.7 * Math.exp(-s * 6);
        pose.sy *= 1 + 0.1 * wob;
        pose.sx *= 1 - 0.07 * wob;
      } else {
        pose.sy *= 1 - 0.15 * wob;
        pose.sx *= 1 + 0.11 * wob;
        pose.dx += 0.5 * Math.exp(-s * 8);
        pose.flash = Math.max(pose.flash, Math.exp(-s * 6));
      }
    }
    return pose;
  }
  function drawBud(put, frame, x, y, size, sx, sy, quarter, ink) {
    const c = CELL * size;
    const half = (BOX.height - 7) * c * 0.5;
    const q = (quarter % 4 + 4) % 4;
    const place = (lx, ly, lw, lh, color) => {
      let rx = lx;
      let ry = ly + half;
      let rw = lw;
      let rh = lh;
      for (let i = 0;i < q; i++) {
        const nx = ry;
        const ny = -(rx + rw);
        rx = nx;
        ry = ny;
        const tw = rw;
        rw = rh;
        rh = tw;
      }
      ry -= half;
      const x0 = sx >= 0 ? x + rx * sx : x + (rx + rw) * sx;
      put(x0, y + ry * sy, rw * Math.abs(sx) + 0.06, rh * sy + 0.06, color);
    };
    for (const [fx, fy, fw, fh, ci] of rectsOf(frame)) {
      const color = ink[ci];
      if (!color)
        continue;
      place((fx - 15) * c, (fy - BOX.height) * c, fw * c, fh * c, color);
    }
  }
  function drawBuds(put, w, g, look, still, layer) {
    const t = w.t;
    const side = sideOf(g);
    const base = [...INK3];
    const dim = base.map((c) => c ? mix2(c, "#3b2a24", 0.28) : c);
    for (const b of w.list) {
      if (!out(b))
        continue;
      const isBack = settled(b) && b.slot >= FRONT;
      if (layer === "back" !== isBack)
        continue;
      const u = t - b.at;
      const age = Math.floor((t + b.seed * 3) * FPS);
      let frame = STILL;
      let size = S;
      let sx = 1;
      let sy = 1;
      let quarter = 0;
      switch (b.state) {
        case "emerge": {
          const k = u / EMERGE;
          size = S * Math.max(0.05, easeOutBack(k));
          sy = 1 + 0.12 * Math.sin(k * 10) * (1 - k);
          sx = 2 - sy;
          const th = 1.4 * (1 - smooth2((k - 0.55) / 0.4));
          if (th > 0.08)
            put(b.x + 1, g.ground - 2.4 - th / 2, side.x + 1 - (b.x + 1), th, base[1] ?? "");
          break;
        }
        case "fly": {
          frame = CRAB[age % CRAB.length] ?? 0;
          break;
        }
        case "land": {
          const k = u / LAND;
          sy = 1 - 0.12 * Math.exp(-k * 4) * Math.cos(k * 10);
          sx = 2 - sy;
          break;
        }
        case "work": {
          const n = Math.floor(u * FPS);
          frame = n < LAPTOP_IN.length ? LAPTOP_IN[n] ?? 0 : LAPTOP_LOOP[(n - LAPTOP_IN.length + Math.floor(b.seed * 3)) % 3] ?? 0;
          if (Math.abs(b.toX - b.x) > 0.05)
            frame = CRAB[age % CRAB.length] ?? 0;
          break;
        }
        case "pack":
          frame = LAPTOP_OUT[Math.min(LAPTOP_OUT.length - 1, Math.floor(u * FPS))] ?? 0;
          break;
        case "run":
          frame = CRAB[age % CRAB.length] ?? 0;
          break;
        case "leap": {
          const k = clamp2(u / FOLD, 0, 1);
          size = S * (1 - 0.9 * smooth2((k - 0.2) / 0.8));
          sx = 1 - 0.35 * smooth2(k);
          sy = 1 + 0.12 * Math.sin(Math.PI * k);
          break;
        }
      }
      if (still) {
        frame = STILL;
        size = S;
        sx = sy = 1;
        quarter = 0;
      }
      drawBud(put, frame, b.x, b.y, size, sx, sy, quarter, isBack ? dim : base);
      if (!still && b.state === "work" && look.lit > 0 && u > 0.8) {
        const ph = (t * 1.3 + b.seed * 5) % 2.2;
        if (ph < 0.5) {
          const a = Math.sin(ph / 0.5 * Math.PI);
          put(b.x + 1.6, b.y - 3.6 - ph * 2.4, 0.5, 0.5, alpha(look.tone, 0.85 * a));
        }
      }
    }
    if (layer === "back" || still)
      return;
    for (const r of w.rings) {
      const k = r.age / r.life;
      const rad = r.reach * easeOutCubic(k);
      const a = (1 - k) * 0.9;
      const n = 14;
      for (let i = 0;i < n; i++) {
        const ang = i / n * Math.PI * 2;
        const px = r.x + Math.cos(ang) * rad;
        const py = r.y + Math.sin(ang) * rad * 0.55;
        if (py > g.ground)
          continue;
        const s = 0.55 * (1 - k * 0.5);
        put(px - s / 2, py - s / 2, s, s, alpha(i % 2 ? look.tone : "#ffffff", a));
      }
    }
    drawEffects(put, w.fx);
    for (const p of w.puffs) {
      const k = p.age / p.life;
      const s = p.spark ? p.size * (1 - k * 0.6) : p.size * (1 + k * 1.4);
      put(p.x - s / 2, p.y - s / 2, s, s, alpha(p.color, p.spark ? 1 - k : (1 - k) * 0.55));
    }
  }

  // ../../hooks/pixi-boxes.ts
  var PIXI_BOXES = { "behind.high": { ox: -14, oy: -32, cw: 0.7568, ch: 0.7424, colors: ["#fcee50", "#fccb3f", "#f0c327", "#fcfa98", "#fccc3f", "#fccb40", "#f9c93b", "#fcfde4", "#fccb40", "#f4c536", "#fccc41", "#fbca3e", "#f2c025", "#f2cb26"], alphas: [0.998, 0.11, 0.745, 1, 0.045, 0.058, 0.236, 1, 0.075, 0.366, 0.034, 0.161, 0.544, 0.946], frames: ["RKBBKSLBCKQMBCKMNEBKTNDBKYNBBKMOBBKUOEBKZOBEKLQBDKKSBBKaSBCKJTBDKbTBDKcVBCKIWBBKdWBEKHXBDKGaBCKeaBEKFdBFKffBCKgiBJKEkBHKRLBBENODBETOBBEYOBBEMPBBEPPBBEUPDBEZSBBEKTCBEaUBCEJWBBEbWBBEIXBCEHaBCEdaBCEGcBCEeeBCEfhBBEFiBCEFmBDEfnBCERMBBFSNBBFQOBBFTPBCFXPCBFMQBCFUQCBFZTBCFKUCBFKVBBFaWBBFJXBBFcXBDFIZBBFHcBBFdcBBFGeBBFegBBFfiBBFFkBCFflBCFGnBBFFpBCFfpBCFRNBBISOBBINPCBIQPBDIPQBBIWQBBIYQBBITRDBIMSBDIUSCBILVBBIZVBCIKWBBIbXBBIJYBCIIaBCIcaBCIHdBBIddBEIGfBFIehBCIfjBCIGmBBIemBDIGoBBIROBCBSPBCBNQCCBXQBBBPRBCBWRBDBYRBBBNSBBBQSBBBTSBCBUTCBBVUBBBMVBBBKXBDBZXCBBaYCBBbZBEBJaBCBIcBCBccBGBHeBCBdhBCBejBDBGkBCBdlBEBHmBDBGpBCBepBCBSRBBLXRBCLOSBBLYSBFLNTBBLPTCBLTUCCLWUBBLVVBBLLWCBLZYBBLaZBBLKaBCLJcBCLadCBLIeBBLbeBDLHgBGLciBHLdjBCLInBCLHpBCLdpBCLRQBBGSSBBGOTBBGXTBCGNUBCGPUCBGWVBBGUWCBGLXCBGYXBDGLYBBGZZBCGaaBBGKcBCGacBBGJeBBGIfBEGbhBCGImBBGJnBDGboBBGIpBCGcpBCGRRBBJSTBCJQVBBJXVBBJNWBBJTWBBJWWBBJUXCBJMYBBJLZBBJYaBCJabBBJKeBBJaeBBJagBDJbjBFJIlBBJKoBDJapCCJJqBBJRSBBMOUBBMPVBBMXWBBMMZBBMLaBBMZbBBMYcBBMLdBBMafBBMIjBBMajBBMJmBBMKnBBMaoBBMRTBBCSVBBCQWBBCNXBDCTXBBCWXCBCUYCBCXYBBCLbBCCZcBDCLeBBCJfBECIkBBCalBBCanBBCLoBDCZqBBCRUBDNOVBCNPWBBNSWBBNWYBCNVZBBNXZBENYdBBNKfBINZfBLNJjBDNakBBNamBBNLnBBNOXFDATYBDAUZBDAMaFBAVaCDAMbDBAMcCBAMdBBAWdCBAXeCBALfBIAYfBDAYlBGAXnBEARaCDDPbCDDTbBDDOcBDDUcBCDNdBDDRdCOHVdBCDMeBNDPeCKHTeCKHWeBEDOfBIHVfBIHXfBIDNgBHHWiBDHYiBDDWlBGDNnCEDVnBEDPoCDDToBDHUoBDD", "RLBBKSMBBKMNFBKTNDBKYNBBKUOEBKZOBCKLQBDKKSBCKaSBCKbTBDKJUBCKcVBCKIWBBKdWBEKHXBDKGaBCKeaBFKFcBGKffBCKgiBJKEjBFKEpBCKRMBBESNBBEMOFBETOBBEYOBBEPPBBEUPDBEZQBBELTBBEKUBBEaUBCEJWBBEIXBCEHaBCEdaBBEGcBBEefBBEfhBCEFiBCEFmBDEfmBDERNBBFMPBCFQPBBFTPBCFXPBBFUQDBFZRBCFKVBBFaWCBFJXBCFcXBDFIZBCFdbBCFHcBBFGdBCFegBCFfjBDFFkBCFFpBCFfpBCFROCBINPCBISPBBIYPBBIPQCBIMRBEIPRBBITREBITSDBIVTBBIZTBEILUBCIKWBCIbXBBIJZBCIcaBCIIbBCIHdBBIddBEIGfBEIeiBCIelBEIGmBDIRPBCBNQCCBSQBCBXQCCBQRBDBPSBBBWSCBBTTCBBWTBCBUUCBBMVBBBLWBBBZXCBBKYBDBbYBFBJbBCBccBFBIdBBBHeBEBdhBDBGjBDBekBBBdlBEBHmBDBGpBCBepBCBRRBBLNSCBLSSBBLYSBDLPTBCLXTBBLQUBBLTUBCLUVDBLMWBBLLXBBLZYCBLKbBCLacBCLJdBBLbdBBLchBDLHiBCLdkBBLHlBBLclBELInBCLHpBCLdpBCLNTCBGSTBBGXUBBGQVBBGYVBBGUWCBGMXBBGYXBBGLYBCGZZCBGabBBGKdBBGIeBBGbeBGGIgBDGHkBBGckBBGImBBGJnBEGKoBBGboBBGIpBCGcpBCGRSBBJNUBCJSUBBJXVBBJTWBBJWWBBJYWBBJUXCBJMYBCJYYBEJLaBBJZaCBJLcBCJJeBBJIfBBJagBDJblBDJaoBDJKpBCJbpBCJRTBBMOUBBMPVBBMSVBBMQWBBMLbBBMZbBBMYcBBMKeBBMaeBCMJiBBMIjBBMajBBMbkBBMIlBBMJmBBMKnBBMLqBBMRUBCCNWBDCXWBBCTXBBCWXBBCUYCBCMaBBCZcBDCLeBBCJfBDCIkBBCanBBCLoBCCZqBBCOVBCNPWBBNRWCBNQXCBNXXBGNTYBBNWYBBNNZBCNMbBBNYdBBNKfBFNZfBENJjBDNakBDNKlBCNLnBBNZnBDNOXCDASXBEAQYCDATZECAOaBCANbBDAUbDBAMcBDAVcCBAWdCBAXeCBALfBEAYfBCAZjBEAKkBBALlBCAYlBGAMoBBAXoBBAPaBEDQbECDOcBDDUcBCDQdCBDSdBMHTdBBDVdBDDNeBDDPeDKHTeCKHWeBEDMfBEDOfBJHXfBJDVgBHHNhBGHYhBEDWiBEHLjBCDMjBCHMlBDDWmBFDNnBEDVnBEDOoDDDRoBBHToBBHUoBDDMpBCDRpDCDXpBCD", "RMCBKPNCBKTNDBKOOCBKUOFBKZPBCKLQBDKKSBCKaSBCKbTBDKJUBCKcVBBKIWBBKHXBDKdXBDKGaBCKeaBEKFcBGKfeBEKEjBFKgjBFKEpBCKgpBCKRNCBEMOCBEQOBBETOBCEMPBBEOPCBEUPFBEWQBBEZRBBELTBBEKUBBEaUBBEJWBBEcWBBEIXBCEHaBBEdaBBEGcBBEeeBCEFiBBEfiBBEfmBDEFnBCEROCBFQPBBFMQBCFPQBBFTQDBFXQBBFVRBBFZSBDFLUBBFKVBCFaVBBFbWBBFJXBCFcXBDFIZBBFHbBBFdbBCFGdBBFegBCFFjBBFfjBDFFmBBFFpBCFfpBCFNPBCISPBCIOQBBIQQBBIYQBDIPRBBITRCBIWRCCIMSBBIUSCBILVBBIZVBBIaWBBIKXBBIJZBCIIaBCIcaBCIHcBBIddBEIGeBFIeiBCIFkBCIemBDIGnBCIRPBCBNRCBBQRBEBSRBBBOSCBBTSBCBMTBDBPTBBBUTFCBLWBBBZWBCBaXCBBKYBDBbYBEBJbBBBIcBCBccBDBHdBFBdhBDBGjBEBekBCBdmBDBHnBCBGpBCBepBCBRRBCLNSBCLSSBBLOTBBLPUBBLTUBCLQVBBLUVFBLMWBBLYWBCLLXBBLZYCBLKbBBLabBCLJcBCLbcBBLcfBFLHiBCLdkBCLHmBBLcmBDLInBDLHpBCLdpBCLSTBBGNUCBGPVBBGQWBBGUWDBGMXBBGLYBCGYYBBGZZCBGaaBBGKcBCGadCBGIeBBGbeBGGIhBCGHkBCGckBCGImBBGJnBEGKoBBGboBCGcpBCGIqBBGRTBDJSUBBJTWBBJXWBBJUXCBJMYBCJYZBDJLaBEJZaBBJJeBBJIfBCJagBDJJiBBJIjBBJJmBBJKnBBJbnBBJaoBDJKpBCJbqBBJNVCBMSVBBMPWBBMWXBBMZbBBMKeBBMaeBCMbkBDMIlBBMLqBBMNWBCCRWBBCQXBBCTXBBCXXBCCUYCBCMaBBCYcCBCZdBBCLeBBCJhBBCJjBBCajBBCIkBBCJlBBCKmBBCanBBCLoBCCZpBCCOWBCNSWBCNPXBBNRXBCNNYBENQYBBNTYBBNWYBCNUZCBNXZBDNMbBBNZeBBNJfCCNKhBFNZhBCNJkBBNakBDNLnBBNZnBCNOYCFASYBEAQZCDATZBDAUaDDAMcCCAXcBDAOdBBAVdCBAYdBCAMeBBALfBIAZfBCAZjBEAYmBFAMnBEAXnBDANoBDAQcECDPdBCDUdBCDNeCCDQeEKHVeCBDMfBIDPfBIHUfCIHWfDBDNgBBDOgBHHWgBFHXgCGDNhBFHWlBGDNmBCDXmBBDOnCEDUnCEDQoBDDRoCDHToBCDTqBBHXqBBD", "RMCBKPNCBKTNDBKMOEBKUOFBKZPBCKLQBDKKSBCKaSBCKJTBDKbTBCKcVBBKIWBBKHXBDKdXBDKGaBCKeaBEKFcBGKfeBFKEjBIKgjBFKgpBCKRNCBEQOBBETOBCEMPEBEUPFBEMQBBEXQBBEZRBBELTBBEKUBBEaUBBEbVBBEJWBBEcWBDEIXBCEHaBBEdaBCEGcBBEeeBCEFiBBEfjBBEfmBDEFoBBESOBBFQPBBFOQCBFTQEBFYQBCFMRBBFZSBDFLUBBFKVBCFaVBBFJXBBFIZBBFcZBCFHbBBFdcBBFGdBBFegBCFGhBBFFjBCFfkBCFFmBCFFpBCFfpBCFROBBISPBBINQBBIQQBBIORCBITRFBIMSBBIQSBBIUSFBILVBBIZVBBIaWCBIJYBCIIaBCIcbBBIHcBBIddBEIGeBDIGiBCIeiBCIFlBBIelBEIGnBCIRPBCBSQBBBNRBCBQRBBBOSCCBTSBCBMTBDBQTBBBUTFBBVUEBBLWBBBZWBCBKXBDBbXBFBJaBCBIcBBBccBDBHdBGBdhBDBGkBDBekBBBdmBDBHnBCBGpBCBepBCBRRCBLNTBBLOUDBLTUCBLPVCBLUVFBLMWBCLYWBBLLXBBLaXBCLZYBBLKaBCLaaBDLJcBCLbcBCLIdBBLcfBFLHjBELdkBCLImBDLcmBDLHpBCLdpBCLRSCBGRTBCGNUBCGOVBBGTVBBGQWBBGUWEBGYXBCGLYCBGLZBBGZZCBGKcBCGadBBGIeBBGbeBFGIhBDGckBCGJmBEGboBCGIpBCGcpBCGSTBBJRVBBJPWBBJVXBBJMZBBJYZBCJLaBCJZaBBJaeBFJIfBCJJiBBJbjBBJIkBCJKnBEJbnBBJaoBDJJqBBJbqBBJSUBBMNWCBMTWBBMQXBBMUXBBMWXBBMYbCBMLcBCMJeBBMJhBBMJjBBMbkBDMJlBBMKmBBMLqBBMSVBBCRWBBCNXBDCPXBBCXXBCCVYBBCMaBBCZcBDCKeCBCJfBCCKiBBCajBBCJkBBCanBBCLpBBCZqBBCSWBBNOXBDNRXBCNTXBCNPYCBNUYBBNWYBCNVZBBNXZBDNNaBCNMbBBNYcBBNKfBDNZfBDNKjBDNakBDNZmBENLnBCNSXBFAPZDEATZCDAOaBEAVaCDAMcCDAXcBDAPdBBAWdBBAYdBOALfBIAZiBEAMnBDAXnBDANoBBAWoBBAScDCDQdCBDVdBCDOeCBDQeELHUeBBDWeBKDMfDBDPfBJHUfCIHXfBIDMgCHDOgBHHNnCBDUnBBHVnBEDOoCDDUoBDDNpBCDQpBCDRpCCHTpBCDWpBCDMqBBDXqBBD", "SLBCKRMBBKPNCBKTNDBKXNBDKMOEBKUOBBKWOBBKYOBBKMPBBKZPBBKLQBDKKSBCKaSBCKJTBDKbTBCKcUBCKIVBCKHXBCKdXBDKGaBBKeaBEKFcBGKfeBFKEjBIKglBCKgpBCKRNCBEQOBBETOBBEVOBCENPDBEUPBBEWPBBEYPBBEMQBBEXQBBEZQBCELTBBEKUBBEaUBBEJWBBEcWBDEIXBCEHZBBEdaBCEGbBBEeeBCEFiBBEfjBGEFnBCEQPBBFTPBCFNQDBFVQCBFYQBBFMRBBFZSBCFLUBBFKVBBFaVCBFIZBBFcZBCFHaBBFGcBCFdcBCFGgBCFegBCFFjBCFFmBBFenBBFFpBCFfpBCFROCBIQQBCIUQBCINRDBITRBBIVRECIMSBBIZUBCILVBBIKWBBIbWBBIJXBDIbZBBIIaBCIHbBCIcbBCIGeBCIdeBDIGiBCIeiBFIFlBBIGmBDIeoBBIRPCBBRQBBBNSEBBTSCBBMTBDBPTBBBUTFBBVUBBBLWBBBZWCBBKXBCBZXBBBbXBCBJaBCBbaBDBIcBBBHdBHBcdBEBdhBDBGkBCBdlBEBHmBDBGpBCBepBCBSQBBLRRBDLNTCBLQTBDLTTBCLNUBBLPUBBLUUBCLWUDBLVVBBLXVCBLMWBCLLXBBLaXBGLZYBBLKZBDLJcBCLIdBBLbdBCLIhBBLchBDLHkBCLdkBBLclBELImBDLHpBCLdpBCLSRBBGOUBCGRUBBGNVBBGPVBBGWVBBGQWBBGUWBBGYWBBGLYCBGLZBBGZZBBGKcBCGadBCGbfBEGIgBBGIiBEGckBBGJmBEGbnBCGIpBCGcpBCGSSBBJRVBBJTVBBJNWDBJVWDBJVXBBJYXBEJMZBBJLaBBJZaBBJIeBCJafBDJJhBCJbjBBJJlBBJKoBDJaoBDJbpBCJJqBBJSTBBMRWBBMTWBBMNXBBMPXCBMUXBBMLbBDMZbBCMJeBBMJgBBMaiBBMJjBCMbkBDMKnBBMLqBBMSUBBCOXBBCWXCBCNYBDCPYBBCVYBBCXYBBCMaBBCYbBBCZdBCCKeCBCJfBBCKhBCCajBBCKlBCCanBBCLpBBCZqBBCSVBCNRXBCNTXBCNOYBCNQYBCNUYBBNWYBCNPZBCNVZBBNXZBCNMbCBNKfBCNZfBFNKjBCNakBDNZmBENLnBCNSXBEARZBEATZCDAOaBEAQaBDAVaCDAPbBDAXbBEAMcCDAYcBOAWdBBALfCBALgBHAZkBCAMnBBAXnBCASbBDDTcCCDQdCBDVdBDDOeDBDReDLHUeBBDWeBNDNfCBDPfCIHUfBJHXfBIDMgCHDOgBGHVgBHHOmBFDNnBEDPnBEDQnBBHVnBEDMoBDDQoBDDUoBDDRpCCHTpBCDXpBCDYqBBD", "SLBCKRMBBKONDBKTNFBKMOEBKUOGBKZPBBKLQBCKKSBCKaSBCKJTBCKbTBCKIVBCKcVBCKHXBCKdXBDKGZBCKeaBDKFbBHKfeBFKEiBJKgkBDKgpBCKRNBBEQOBBETOBBEMPEBEVPEBEZQBCELSBBEaUBBEJVBBEbVBBEIXBCEcXBDEHZBBEdaBCEGbBBEedBDEFiBBEfjBCEFmBDEfmBDESNBBFROBBFQPBBFTPCBFMQBBFTQBBFVQEBFZSBDFLTBCFKUBCFaVBBFJWBBFbWBDFIZBBFHaBBFcaBCFGcBDFdcBBFGgBCFegBCFFjBDFflBBFGnBBFenBBFFpBBFfpBCFSOBBIRPBBINQEBIUQBCIMRBBIORDBIVREBILVBBIZVBCIKWBBIaWBBIJXBCIbZBCIIaBBIHbBBIccBBIddBEIGfBBIGiBCIeiBDIGmBBIemBBIGoBBIeoBBIFqBBISPBBBRQBEBNRBCBTRBCBMSBDBOSDBBUSFCBPTBBBLWBBBKXBCBZXCBBaYBDBJZBCBIbBCBbbBCBHcBIBcdBEBdhBDBGkBCBdlCBBHmBDBdmBDBGpBCBepBCBSQBBLNTCBLQTBDLTTBBLNUBCLPUBBLUUCBLXUCBLMVBCLUVBBLYVBBLLXBBLZYBCLKZBDLJbBCLabBCLIdBBLbdBCLIgBCLchBDLHkBCLdkBBLIlBELcnBCLHpBCLdpBCLSRBBGOUBCGRUBBGTUBBGWUBCGPVBBGVVBBGXVBBGNWBBGQWBBGYWBBGMXBCGLYBCGZaBBGKcBCGJdBBGadBBGIfBBGbfBEGIiBDGckBDGJnBCGboBBGIpBCGcpBCGSSBBJRVBBJOWCBJUWDBJPXBBJYXBCJMZBBJLaBBJZbBBJIeBBJaeBCJJhBGJbjBBJbnBBJKoBDJaoBDJJpBCJbpBCJSTBBMTVBBMRWBBMXWBBMNXCBMQXBBMUXCBMYZBCMMaBBMLbBDMZcBCMJgBBMagBDMbkBBMbmBBMKnBBMSUBBCTWBBCWXCBCNYBCCPYCBCJeCBCZeBBCJfBBCKhBDCajBBCblBBCKmBBCanBBCLpBCCZqBBCSVBCNRXBCNTXBCNOYBDNUYEBNPZCBNVZDBNNaBCNXaBCNMbBBNYbBBNYdBBNLeBBNKfBCNZfBFNKkBCNakBDNZmBENLnBCNSXBEARZBDATZCDAPaCDAVaCDAObBDAMcCDAXcCBAPdBBAWdCBAXeCBALfCBAYfBMALgBHAZkBCAMnBEAXnBEAWoBCASbBDDRcBCDTcCCDQdBCDVdBDDOeCBDReDKHUeBBDWeBEDNfCBDPfCJHUfBJHXfBIDMgCHDOgBHHVgBHHWiBDHWlBDDNnCEDVnBEDPoCDDRoCBHToCDDRpCCDWqBBD", "SLBCKRMBCKNNEBKTNGBKMODBKYOCBKZPBBKLQBCKKSBCKaSBCKJTBBKbTBCKIUBDKcVBCKHXBCKdXBDKGZBCKeaBDKFcBFKfdBGKEiBGKgmBBKEpBCKgpBCKPOCBETOFBEMPBBEXPCBEZQBDELSBBEJUCBEaUBBEJVBBEbVBBEIXBCEcXBDEHZBBEdaBCEGbBBEedBBEefBBEFhBCEfjBGEFmBDESNBBFROBBFNPEBFTPEBFMQBBFVQBCFLTBBFZTBDFaVBBFJWBBFbWBEFIZBBFHaBBFcaBBFGcBGFdcBBFeeBBFegBCFFjBDFFpBCFfpBCFRPBBINQEBITQCBIWQDCIMRBBIPRCBIURBBILUBCIKVBBIZWCBIJXBCIIaBBIbaBBIHbBBIcbBCIddBCIdgBBIGiBCIeiBDIGmBDIemBDISOBCBRQBEBNRCBBTRBCBMSCBBPSCBBUSFBBMTBCBQTBBBUTCBBYTBBBKWCBBKXBBBZXCBBaYBDBJZBCBIbBCBbbBDBHcBIBcdBCBdfBBBdhBEBGkBCBelBBBHmBDBdmBDBGpBCBepBCBSQBBLOSBBLNTBDLPTBCLXTBBLQUBCLUUBBLYUBBLMVBCLLXBCLKYBELZYBBLJbBCLabBCLIdBBLbeBBLcfBFLIgBCLHkBCLdlBBLImBDLcnBCLHpBCLdpBCLSRBBGOTBEGTTBBGWTBDGRUBCGVUBBGXUBBGPVBBGUVBBGYVBBGNWBBGQWBBGMXBBGLZBBGZZBCGKcBBGJdBBGadBBGIeBCGbfBEGIiBEGckBDGJnBCGboBBGIpBCGcpBCGSSBBJVVBCJXVBBJPWBCJUWBBJYWBDJMYBCJZbBBJKdBBJaeBBJJgBEJbjBBJJlBCJbnBBJKoBDJaoBDJJpBCJbpBCJSTBBMTUBCMRWBBMWWBBMOXBBMQXBBMYZBCMLaCBMZcBCMJfBBMafBBMahBCMJkBBMbkBBMbmBBMSUBBCTWBBCXWBCCNXBDCUXCBCPYCBCLbBDCJeCBCZeBBCagBBCKhBDCajBBCblBBCKmBCCanBBCLpBCCZqBBCSVBCNRXBBNTXBCNWXBDNOYBCNUYCBNXYBENPZBBNNaBCNMbBBNYbBDNLeBBNKfBCNZfBENKkBCNakBDNLnBCNZnBDNSXBEARYBDAQZBDATZDDAOaCDAWaBEAMcCCAUcCBAXcBEAMeBCAYeBNALfBIAZjBEAXmBEAMnBDARbCDDQcBCDTcBCDOdCCDUdCCDNeBNDQeEJHWeBNDOfBBDPfBIHUfBIHVfBBDMgBHDOgBHHVgBGHXgBGDVmBFDOnDEDRnDBHUnBEDRoDDDMqBBDXqBBD", "SLBBKRMBCKTMBCKNNEBKUNFBKMOBBKYOBBKZPBCKLQBBKKSBCKaSBCKJTBCKbTBCKIVBCKcVBCKHXBCKdXBDKGZBDKeaBDKFcBGKfdBGKEiBGKEpBCKgpBCKSMBBENOEBEUOEBEMPBBEYPBBELRBCEZRBCEKUBBEaUBBEJVBBEbVBBEIXBCEcXBCEHZBCEdaBCEGcBCEedBBEFiBBEfjBGEFmBDEROBCFTOBBFNPEBFUPEBFWQBBFLTBBFZTBCFKVBBFaVBBFJWBBFbWBCFIZBBFcZBCFHbBBFdcBBFGeBEFeeBEFFjBDFFpBCFfpBCFSNBBITPBBIMQGBIUQCBIXQCBIMRBBIPRCBIVRBBILUBCIZVBBIKWBBIaWBBIJXBDIbYBDIIaBBIcbBCIHcBBIddBCIGiBCIeiBCIGmBDIemBDISOBCBTQBCBNRCBBRRBCBURBDBWRDBBMSCCBPSCBBVSBBBYSBBBQTBBBMUBBBLWBCBZWBCBKXBCBaXBDBJaBCBIbBCBbbBCBHdBHBcdBBBdfBGBGkBCBekBCBHmBDBdnBCBGpBCBepBCBOSBDLWSCBLPTBCLRTBCLVTBBLXTCBLNUBCLQUBCLUUBBLYUBBLMVBBLLYBBLZYBBLKZBELaaBDLJcBBLIdBGLbdBBLceBFLHkCCLdlBCLImBDLcnBCLHpBCLdpBCLSQBBGTSBBGWTBCGVUBBGOVCBGUVBBGYVBCGMWBDGOWBBGQWBBGLZBBGZZBBGJdCBGadBBGbeBBGbhBCGIjBBGcjBCGcmBBGJnBCGboBCGIpBCGcpBCGSRBBJXUBBJRVBBJVVCBJNWBBJPWBBJUWBBJYXBBJMZBBJLaBBJZaBBJJeBBJaeBBJbfBCJJgBEJbjBBJJlBCJclBBJbnBBJaoBDJJpCCJbqBBJSSBBMTTBCMRWBBMVWBBMOXDBMYYBCMMaBBMLbBBMZbBDMJfBBMKiBBMJkBBMbmBBManBBMKoBBMSTBCCTVBCCXVBDCWWBBCNXBDCUXBBCPYBBCYaBBCLcBCCKeBECZeBBCafBBCahBDCKjBBCbkBCCKmBCCamBBCZpBCCLqBBCSVBCNRXBBNTXBCNVXCBNOYBCNQYBBNUYBBNWYCBNXZBDNNaBBNMbBCNYbBDNLeBBNZfBCNagBBNKkBCNakBCNZnBCNLoBCNSXBEARYBDAVYBFAPZCCATZCCAWZBGAOaBDANbBDAPbBBAUbBBAXcBEAMdBCAYeBNALfBJAZhBGAXnBDAQbECDPcBDDUcBDDOdBDDQdCBDSdBLHTdBBDVdBDDNeBNDQeCKHTeBKHMfBMDPfBIHUfBJHWfBDDOgBHHVgBHHXgBHDWiBDHWlBGDOnCEDVnBEDQoFDDXqBBD", "SLBBKRMBBKTMBCKNNEBKUNEBKMOBBKWOBBKYOBBKLQBCKZQBCKaSBCKJTCBKbTBDKJUBCKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFdBEKfdBFKEiBJKgmBBKgpBCKRNBBENOBBEPOCBEUOCBEXOBBEMPBBEVPCBEYPBBELSBBEZSBCEKUBBEaUBBEIXBCEcXBCEHaBBEdaBCEGcBCEedBBEFhBCEfiBHEFnBCESMBBFOOBBFROBBFTOBBFPPCBFUPBBFXPBBFLTBCFZUBCFKVBCFaVBBFJWBBFbWBCFIZBBFcZBCFHbBBFdcBBFGeBEFeeBFFFjBEFenBBFFpBCFfpBCFSNBBINPCBIRPBCIMQCBIPQCBIUQFBIMRBBIQRBBIURBBIYRBBILVBBIZWCBIJXBDIbYBDIIaBCIcbBCIHcBCIddBBIHgBBIGiBCIejBBIGlBEIemBBIeoBBISOBBBTPBCBOQBDBNRBDBPRBCBRRBBBVRDCBMSBDBQSBCBUSBBBYSBCBLWBCBKXBCBZXCBBaYBCBJaBCBbbBCBIcBBBcdBBBHeBCBdeBHBHhBCBGkBBBekBCBHmBDBdnBCBGpBCBepBCBSPBBLRSBCLOTCCLUTEBLNUBCLQUBBLVUBBLYUBCLMVBBLLYBBLZYBBLKZBELaaBBLJcBCLIdBCLbdBBLceBFLIgBDLHjBDLdlBCLImBDLcnBCLHpBCLdpBCLSQBBGTRBBGRUBBGUUBCGWUBBGOVDBGVVBBGMWBDGYWBBGLZBCGZZBBGabBDGKdBBGbeBBGIfBBGIjBDGcjBBGcmBBGJnBDGbnBDGIpBCGcpBCGSRBBJXUBBJRVBBJWVBBJNWEBJUWBBJYXBDJMZBBJZaBBJLbBBJJeBFJaeBBJbhBCJckBCJJmBBJaoBDJKpBCJJqBBJbqBBJSSCBMTTBBMTVBBMXVBBMRWBBMVWBBMPXBBMMaBBMZbBDMLcBBMKeBBMbfBCMJjBBMbjBBMJlBBMbmBBManBBMKoBBMSTBCCTUBBCTWBBCWWCBCNXCBCQXBBCUXBBCXXBDCNYBCCYaBBCMbBBCLdBBCZeBBCKfBECaiBBCJkBBCbkBBCKnBBCZoBDCLqBBCSVBCNRXBBNTXBCNVXCCNOYDBNUYBBNOZBBNNaBBNXaBCNYbBCNMcBBNLeBBNZfCBNagBCNKjBENajBENblBBNZnBBNLoBCNSXBDARYBCAPZCCATZEDAOaBDANbBEAPbBBAVcDCAMdBDAYdBFAXeBBALfBJAZgBHAYkBBAMnBEAYnBDANoBBAXoBBARaCDDQbBDDPcBDDTcCCDOdBEDRdCLHQeBKHTeBKHUeDBDNfBJDPfBIHUfBJHVfDBDMgBHDVgBHHWgCCDOhBFHWiBEHXiCCDXkBEDYlBCDOmBFDWmBFDPnBEDVnBEDQoFDDNpBCDXpBCDYqBBD", "SKBBKRMBBKTMBBKMNFBKUNEBKMOBBKWOBBKYOBBKLQBCKZQBDKaSBCKJTCBKbTBDKJUBCKIVBCKcVBCKHXBDKdXBDKGZBDKeaBDKFdBEKfdBFKEiBJKgmBBKgpBCKSLBBERNBBETNBBENOBBEPOCBEUOCBEXOBBEMPBBEVPCBEYPBBELSBBEZTBBEKUBCEaUBBEbWBBEIXBCEcXBCEHaBBEdaBCEGcBCEedBBEFhBCEfiBHEFmBDESMBBFOOBBFROBBFPPCBFUPBBFXPBBFWQBBFYQBCFLTBCFZUBBFaVBBFJWBBFIZBBFcZBDFHbBBFdcBBFGeBDFeeBBFegBCFFjBDFFpBCFfpBBFSNBBITOBBINPCCIRPBBIMQBDIPQCBIUQCBIXQBBIQRBBIYSBBILVBBIZVBBIKWBBIaWBBIJXBCIbXBDIIaBCIHcBCIddBBIefBBIGhBCIeiBCIGmBDIemBDIfqBBISOBBBTPBBBRQBCBNRDCBUREBBQSBCBVSDBBMTBCBOTBBBYTBEBLWBCBZWBBBKXBCBaXBDBJZBDBbaBDBIcBBBccBCBHeBFBdeBGBGjBDBekBCBHmBCBdmBDBGpBCBepBCBSPBBLRSBBLUSBDLNTBCLPTBCLVTDBLOUBBLQUBBLVUBBLXUBBLMVBCLYXCBLLYBBLZYBBLKZBELaaBBLJcBBLIdBCLbdBBLceBBLIgBDLcgBDLHjBDLdkBCLImBDLcmBDLHoBDLdpBCLSQCBGRTBCGWUBBGNVEBGUVCBGXVBBGMXBBGYYBBGLZBBGZZBBGabBDGJdCBGJeBBGbeBBGIfBBGcfBBGIjBDGcjBBGJnBCGbnBDGIpBCGcpBCGSRCBJRVBBJWVBBJPWCBJUWBBJMYBCJYZBBJLaBBJaeBBJJfBEJbiBBJckBCJJmBBJbmBBJaoBDJJpCCJbqBBJSSCBMTTBDMNWCBMVWBBMXWBCMNXBBMMaBBMZaBEMLbBBMKeBBMbfBDMbjBBMJlBBMKnBCManBBMZqBBMSTBDCRWBBCTWBBCWWBBCPXCBCUXBBCNYBBCXYBDCYaBBCMbBBCLcBCCZeBBCKfBECaiBBCJjBCCblBBCZoBCCLqBBCSWBBNOXBCNRXBBNTXBBNVXCCNQYBBNUYBBNNZBCNWZBBNXbCCNMcBBNLeBBNZfCBNagBCNKjBENajBENbkBBNLnBDNZnBBNSXBEAPYBFARYBEATYBFAOZBFAQZBDAUZCEAWaBFANbBDAMdBCAVdBBAXdCEALfBIAZgBHAYhBBAMnBEAYnBEANpBBASbBDDQcCCDPdBCDTdCCDNeCCDQeBBDReCLHVeBCDMfBIDPfCJHTfCJHWfBDDNgBCDOgBHHVgBHHXhBKDNiBBHWiBFHYiBFDNjBGDOnBEDVnCEDPoBDDQoBBHToBBHUoBDDQpECDNqBBD", "SLBBKQMCBKTMBBKMNFBKUNEBKYOBBKLQBCKZQBDKKSBCKaSBCKJTBDKbTBDKIVBCKcVBCKHXBDKdXBDKGaBCKeaBCKFdBEKfdBFKEiBJKgmBBKgpBCKSMBBERNBBETNBBEMOFBEUOEBEMPBBEVPBBEYPBBELSBCEZTBBEKUBCEaUBBEIXBCEcXBCEHaBBEdaBCEGcBCEecBCEFhBCEfiBHEFmBDESNBBFROBBFOPDBFUPBBFWPBBFQQBBFYQBBFLUBBFZUBBFaVBBFJWBBFbWBCFIZBBFcZBDFHbBBFdcBBFGeBDFFjBDFenBBFFpBCFfpBCFTOBBINPBCIXPBBIMQBDIOQCBIUQDBIQRBCIURCBIYRBCIYUBCILVBBIZVBBIKWBBIaWBBIJXBBIbYBBIIaBBIHcBCIddBBIeeBGIGhBCIGmBDIemBBIeoBBISOBCBRPBCBTPBBBXQBDBNRDCBWRBCBUSCBBMTBDBOTDBBUTBBBYTBBBLWBBBYWCBBKXBCBaXBCBJYBEBbZBBBIbBCBbcCBBcdBBBHeBFBdeBFBGjBDBekBCBdmBDBHnBCBGpBCBepBCBSQCBLRRBBLNTBCLVTDBLOUDBLUUCBLPVBBLUVBBLMWBBLLXBCLYXCBLZYBBLKZBCLaZBBLbaBCLJcBBLIdBGLbdBBLceBBLchBCLHjBELdjBDLIlBELcmBDLHpBCLdpBCLSRBBGRSBDGXUBBGOVBBGQVBBGVVBBGMXBBGYYBCGLZBBGaaBBGKbBDGacBCGJdBCGbeBBGcfBCGJhBBGIjBCGcjBBGclBBGJnBCGbnBDGIpBCGcpBCGTRBEJSSBBJWUBBJNVBBJRVBBJXVBBJQWBBJUWBBJMYBCJZZBBJLaBBJabBBJaeBBJJfBCJJiBBJbiBBJckBBJJmBBJbmBBJKoBDJaoBDJJpBCJbqBBJSTBCMTVBBMWVBBMNWBCMPWBBMXWBBMMaBBMYaCBMZbBBMKeBEMbhBBMbjBBMJlBBMKnBBManBBMZqBBMSVBBCOWBBCRWBBCTWBBCVWBBCQXBBCUXBBCXXBECNYBBCLbCBCZcBDCLdBBCbfBCCKiBBCJjBCCblBBCZoBCCLpBCCSWBCNWWBFNOXCCNRXBCNTXBBNVXBCNQYBBNUYBBNNZBDNXbCBNLcBBNYcBBNLeBBNafBINKjBENbkBBNLnBCNZnBBNSYCFAOZEEAUZCEAWbBDAMcCDAXcBDAOdCBAVdBBAYdBEALfCBAZfBIALgBHAMnBDAYnBEANpBBAQdFBDOeEBDSeBLHTeEBDNfCCDPfDJHTfCJHVfDBDMgBHDVgBIHWgCBDNhBIDOhBGHWhBGHXhCGDOnBEDWnCEDPoDDDToBBHUoCDDSpCCDMqCBD", "RLBCKNMBCKQMBCKSMBBKMNBCKONCBKUNFBKYOBBKLQBDKZQBCKKSBCKaSBDKJTBCKbTBDKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFdBEKfdBGKEiBJKgmBBKgpBCKRNBBETNBBEOODBEUODBEMPBBEYPBBEZSBCEKUBBEJVBBEaVBBEIXBCEcXBCEHaBBEdaBBEGcBCEedBBEFhBCEfjBGEFmBDESNBBFNOBBFTOBBFXOBBFOPDBFUPDBFMQBBFQQBBFVQBBFYQBCFLTBCFZUBBFKVBBFJWBBFbWBBFIZBBFcZBBFHbBBFdbBBFGeBDFeeBEFFjBDFFpBCFfpBCFROCBINPBCIXPBBIOQCBIUQBBIWQBBIMRBCIPRCBIVRBBIQSBBIYSBDILVBBIZVBBIKWBBIaWBBIJXBBIbXBBIIaBBIcaBCIHcBBIdcBCIGhBCIeiBCIelBEIGmBDIRPDBBSQCBBXQBCBNRCCBTRCBBWRBBBPSBCBUSCCBMTBDBQTBBBYVBCBLWBBBZWBBBKXBCBaXBBBJYBEBbYBFBIbBCBccBCBHdBGBdeBFBGjBDBekBBBdmBDBHnBCBGpBCBepBCBRQBBLSRBBLTSBCLWSCBLNTCBLOUDBLUUCBLPVBBLUVBBLMWBBLLXBBLYXCBLZYCBLKZBBLaZBCLJcBBLIdBGLbdBBLceBFLHjBELdjBDLImBDLcmBDLHpBCLdpBCLRRBDGSSBBGWTCBGNUBBGTUBBGQVBBGVVBBGMXBCGLYBBGYYBCGKaBEGabBDGJdBGGbeBBGIjBDGcjBDGJnBCGbnBDGIpBCGcpBCGSTBBJRUBCJXUBCJNVCBJTVBBJQWBBJUWBBJLZCBJZZBBJaeBBJbiBBJJmBBJbmBBJKoBDJaoBDJJpBCJbqBBJSUBBMWUBBMNWBBMRWBBMTWBBMXWBBMXYBDMLaCBMYaCBMZbBBMKeBFMbfBBMbhBBMJjBDMbjBBMblBBMKnBBManBBMSVBCCWVBBCOWCBCVWBBCNXBDCQXCBCTXCBCXXBBCLbCBCZcBDCLdBCCbgBBCbkBBCKmBBCamBBCZoBDCLpBCCWWBFNOXCCNSXBBNVXBCNQYCBNTYCBNOZBCNNaBCNXbCBNLcBBNYcBBNLfBBNZfCBNagBGNKjBDNLnBCNZnBBNSYBFAPZDEATZDEAObBDAWbBDAMcCCAXcBDAPdBBAYdBCAMeBDALgBHAZgBHAMnBCAYnBEAQdGCDNeDBDWeBCDNfCBDPfHJHXfCIDNgBLDOgBHHWgBGHMhBGDWmBFDOnBEDXnBEDPoCDDRoEBHVoBDDMpBCDRpCCDTpCBHTqBBHUqBBD", "RLCCKNMBCKQMBCKMNBCKONCBKUNFBKLQBDKZQBCKKSBCKJTBCKaTCBKbUBCKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFcBFKfdBGKEiBGKgkBDKEpBCKgpBCKTNBBEPOCBEUODBEYOBBEMPBBEZSBCELTBBEKUBBEaUBCEJVBBEIXBBEcXBBEHaBBEdaBCEGcBCEedBBEFhBCEfjBGEFmBDERNCBFNOCBFXOBBFOPDBFUPCBFYPBBFMQBBFPQBBFZUBBFKVBBFJWBBFbWBBFIYBBFcYBEFHbBBFdcBBFGeBCFeeBEFFjBDFenBBFFpBCFfpBCFSOCBINPBBIWPCBIOQBBIQQBCIUQCBIYQBFIMRBEIPRBBIURBBILUBCIZVBBIKWBBIaWBBIJXBBIbXBBIIZBCIHcBBIccBBIddBCIGgBEIeiBCIGlBEIelBCIeoBBIROBBBSPCBBNQBDBTQBCBWQCBBORBCBVRCBBPSCBBUSCCBPTBBBMVBBBYVBBBLWBBBZWBBBKXBCBaXBBBJYBDBbYBFBIbBCBHdBHBcdBCBdfBEBGkBBBekBBBdmBDBHnBCBGpBCBepBCBRPBCLSQBCLXRBBLTSBCLNTCBLQTBBLPUBBLUUCBLUVBBLMWBBLYWBBLZXBCLaYBELKZBBLJbBDLIdBHLbdBBLcfBELdjBDLHkBDLcmBDLInBCLHpBCLdpBCLRRBCGSSBBGWSCBGQUBCGTUBBGLXCBGYXBCGMYBBGKaBEGacBCGJeBFGbeBBGcjBDGIkBDGJnBDGbnBDGIpBCGcpBCGRTBCJWTCBJNUCBJXUBBJNVBBJPVBBJTVBBJVVBBJQWBBJUWBBJLYBCJMZBBJYZCBJaeBBJbfBBJbhBCJJjBBJJmBBJbmBBJanBEJKoBDJJqBBJbqBBJSTBCMWUBBMRVBCMXVBBMNWBBMTWBBMXXBDMLaCBMYaCBMKeBBMbgBBMKhBBMbjBBMJkBCMblBBMKnBBMOVBBCSVBBCWVBBCPWBBCVWBBCXWBBCNXBECQXCBCTXBBCXaBBCLbCBCZbBECLcBDCKfBCCafBBCKiBBCaiBBCbkBBCKmBBCamBBCZoBDCLpBCCOWBENSWBDNWWBFNPXBCNUXCCNQYCBNTYBBNNbBBNXbCBNLfBBNZfBBNagBCNKjBDNajBDNLnBCNZnBBNPZHEAOaBEAWbBDAMcCDAXcCDAPdBBAMfBDAYfBBALgBHAZgBHAMmBEAYoBCANpBBAQdGBDOeDBDReDLHUeDBDNfCDDPfCIHUfBMHVfDBDVgBIHWgDCDMiCEDOiBFHWiBEHXiCGDNmBDDWmBFDOnCEDQnBBHQoBDDVoBDDXoBDDRpBCDSpCCHMqCBDYqBBD", "RLCBKNMBCKQMBCKTMBBKXMBCKMNBCKONCBKUNDBKYNBBKZPBCKLQBCKKSBCKJTBCKaTBCKbUBCKIVBBKcVBCKHXBCKdXBDKGaBCKeaBDKFcBEKfdBGKEiBFKgkBBKgmBBKEpBCKgpBCKRMCBETNBBEPOCBEUOCBEYOBBEMPBCEZRBDELSBBEKUBBEJVBBEaVBBEIWBCEcXBBEHZBCEdaBCEGcBBEedBCEFgBDEfjBGEFnBCERNCBFNOCBFTOBBFWOCBFPPCBFUPCBFYPBBFPQBBFMRBBFLTBCFZUBBFKVBBFJWBBFbWBBFIYBBFcYBCFHbBBFdcBBFGdBCFefBDFFjBEFGnBBFeoBBFFpBCFfpBCFNPCBITPBBIWPCBIOQBBIQQBCIUQCBIYQBBIURBBIMSBCIYSBBILVBBIZVBBIKWBBIaWBBIJXBBIbXBBIIZBBIcaBDIHcBCIddBCIGfBFIeiBGIGoBBIROCBBSPBBBNQBCBTQBDBWQCBBORCBBVRBDBYRBBBPSCBBUSBCBYTBCBMUBCBLWBBBZWBBBKXBBBaXBCBJYBEBbYBEBIaBEBcdBBBHeBGBdfBFBGkBDBdmBDBHnBCBGpBCBepBCBRPBCLSQBBLWRCBLNSCBLPTCBLTTBBLUUBBLYVBBLMWBCLZXBCLKYBCLaZBCLJcBCLbcBCLIeBGLceBFLHkBDLdkBCLcmBDLInBCLHpBCLdpBCLRRCBGXSBBGNTBDGPUCBGTUBCGVUBBGQVBBGUVBBGYWBBGLXBBGMYBBGZZBBGKaBEGabBDGbeBBGJhBBGcjBDGIkBDGJnBEGbnBEGIpBCGcpBCGRSCBJWSBCJOTBBJRTBBJXTBBJPVBBJQWBBJTWBBJYXBDJLYBCJMZBBJZaBBJJeBDJaeBBJbfBBJbhBCJJiBBJJmBBJbmBBJanBEJKoBDJSTBCMOUBBMRUBCMWUCBMVVBBMNWBDMUWBBMXXBDMLaCBMYaBBMKeBBMbgBBMJjBDMblBBMKnBBMOVBBCSVBBCWVCBCPWBBCRWBBCVWBBCXWBBCTXCBCNZBBCXaBCCLbBECYbCBCZcBDCKfBBCafBBCKhBCCbjBCCamBBCZoBDCLpBCCOWBDNSWBCNWWBFNPXDCNVXBBNTYCBNNaBCNMbBBNYcBBNLfBBNKgBBNagBGNKjBENLnBCNZnBBNSYBEAVYBFAOZEDATZCDAWbBDAMcFBAUcBBAXcBDAMdDBAYdBDAMeCBAMfBCAZfBIALgBHAYmBEAMnBDANoBBARcDCDPdCCDUdCCDOeBCDReCNHTeBBDWeBDDNfBJDPfCJHTfDMHXfBMDOgBHHYgBGDMhBGDWhBFHWmBFDOnBEDPoBDDQoBBHNpBCDQpBCDMqBBDYqBBD", "RKBCKSLBBKNMBCKQMBCKTMBBKXMBCKONCBKUNDBKYNBCKMOBCKZPBCKLQBCKKSBCKJTBDKaTBCKbUBCKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFcBFKfdBGKEiBFKgmBBKFnBBKfnBBKEpBCKgpBCKRMCBETNBBENOBBEPOCBEUOCBEYPBBEMQBBEZRBDELSBCEKUBBEaVBBEIXBBEcXBCEHaBBEdaBCEGcBBEedBBEFhBDEfjBEEFmBBEFoBBEfoBCEOOBBFTOBBFWOCBFNPBBFPPCBFUPCBFMRBBFLUBBFZUBBFKVBBFJWBBFbWBBFIYBBFcZBBFHbBCFdcBBFGdBCFeeBEFGgBCFFkBCFGnBCFenBBFFpBCFfqBBFRNCBIROBBIOPBCITPBDIWPCBINQBBIPQCBIUQCCIYQBDIMSBCILVBBIZVBBIKWBBIaWBBIJXBBIbXBBIIZBDIcaBCIHdBBIddBBIGfBBIGiBCIeiBFIGmBBIeoBBISOBCBRPBBBWQCBBNREBBPSCBBTSDBBUTBBBYTBBBMUBDBLWBBBZWBBBKXBCBaXBCBJYBFBbYBEBIcBCBccBCBHeBFBdeBGBGkBCBdmBDBHnBCBGpBCBepBCBRQBBLXRBBLNSCBLNTBBLPTCBLTTBCLVTBBLQUBBLUUBBLYUBBLLXCBLZXBCLKZBFLaZBBLbcBCLJdBBLIeBFLceBELHjBELdkBCLclBFLInBCLHpBCLdpBCLSQBBGRRBBGWRBCGXSBBGNUBBGPUBBGQVBBGTVCBGYVBCGLYCCGZZBBGaaBEGciBDGIjBBGImBBGJnBEGbnBEGIpBCGcqBBGSRBCJRSBBJOTBBJWTCBJVUBBJNVBBJPVBBJQWBBJTWCBJYXBCJLaBBJZaBBJJeBBJbeBBJJgBDJbhBCJIkBCJbmBBJKoBDJaoBDJRTCCMOUBBMWUCCMRVBBMVVBBMNWBDMXWBDMYZBDMMaBBMLbBDMZbBBMKeBBMaeBBMJfBBMbfBCMJjBBMblBBMJmBBManBBMZqBBMOVBBCSVBBCPWBBCRWBBCVWCBCQXBBCTXCBCNZBCCXZBDCZcBCCLeBBCafBBCKhBCCbjBCCJkBCCamBBCKnBBCZoBCCLpBCCOWBDNSWBCNPXBBNRXBBNVXCCNQYBBNTYCBNWZBCNMbCBNMcBDNYcBBNZeBBNKfCBNKgBBNagBGNKjBENLnBCNPYBGARYCEAOZBFAQZBEATZDEAWbBDANcBDAXcBDAVdBBAYdBDAMfBCAZfBJALgBHAMnBDAYoBBARcCDDQdBCDTdCCDOeCCDVeCCDNfBMDQfFJHXfBMDOgBBDPgBIHVgBIHWgBBDYgBIDMhBGDOhBGHWhBGHOnBEDWnBEDPoCDDRoEBHVoBDDRpBBDSpDCHYpBCDMqBBDRqBBH", "RLCBKTMBCKNNEBKUNEBKMOBCKYOBBKLQBCKZQBCKKSBCKJTBDKaTBBKbUBCKIVBCKcVBBKHXBDKdXBDKGaBCKeaBDKFcBFKfdBGKEiBFKFnBBKfnBCKEpBCKgpBCKRMCBENOEBEUOEBEYPBBEMQBBELSBCEZSBBEKUBBEaUBBEcWBDEIXBBEHaBCEdaBCEGcBBEedBBEFhBDEfjBEEFmBBEFoBBEfpBBERNCBFTOBCFNPEBFUPEBFYQBBFZTBCFKVBBFaVBBFJWBBFbWBBFIYBCFcZBBFdcBBFGdBCFeeBEFGgBCFFkBCFGnBCFenBCFFpBBFfqBBFROBBINQEBITQFBIMRBCITRDBIYRBCILUBCIZVBCIKWBBIaWBBIJXBBIbXBBIIaBCIcaBCIHcBCIddBBIGfBBIGiBCIeiBFIGmBBIFqBBISOBBBRPBCBNREBBWRCCBNSBBBPSCBBTSDBBMTBEBQTBBBTTCBBYTBCBLWBBBKXBCBZXCBBJYBFBbYBEBKaBCBIcBCBccBCBHeBEBdeBGBGkBCBdlBEBHnBCBGpBCBepBCBSPBBLRRBBLOSBBLNTBBLPTBCLVTDBLQUBCLTUDBLXUBBLTVCBLYVBBLLXCBLLYBBLZYCCLKZBBLKcBBLbcBCLJdBBLceBELHiBFLdkBBLcmBELInBCLHpBCLdpBCLSQBCGRSBBGOTBCGWUBCGPVBBGVVBBGXVBBGTWCBGYWBCGMYBBGLZBBGaaBDGKdBBGIeBGGciBEGImBBGJnBDGbnBEGIpBCGcqBBGSSBCJRTBCJNUBDJQWBBJXWBBJYYBCJMZBBJLaBBJZaBBJLdBBJadBBJJeBBJbeBBJJhBCJbhBCJIkBCJbmBBJanBEJKoBDJJqBBJSUBCMOVBBMRVBBMPWBBMVWCBMNXBBMQXBBMTXCBMXXBDMMaBBMYaBCMLbBCMZbBBMKeBBMaeBBMJfBCMbfBCMJjBBMblBBMJmBBMOWBBCRWCBCVXCBCNYBDCQYBBCTYCBCWYBBCXaBCCZcBBCLeBBCKgBDCahBBCbjBCCJkBCCamBBCKnBBCZoBDCLpBCCOXCCNRXCCNVYBCNOZBCNQZBBNUZBBNWZBDNMbCBNMcBDNXcCBNZdBCNKfBBNafBCNaiBENKjBENZnBBNLoBBNPZBFARZDDAQaBEAUaCDAObBEANcBDARcBBAWcBDAVdBBAXdCCALfCBAYfCBALgBIAZgBHAMnBDAYoBBAScCDDRdBCDUdBCDPeCBDVeBBDNfDBDQfGJHWfCBDMgDBDPgBIHWgBHHXgCIDMhCGDOhBGHNnCEDWnBEDPoBDDQoFBHVoBDDXoBDDQpBCDRpDBHUpBCDYpBCDMqBBDRqBBDSqCBH", "RKBCKSLBBKNNEBKTNFBKMODBKYOBBKLQBCKZQBCKKSBBKaSBCKJTBCKbTBCKIVBCKcVBCKHXBDKdXBDKGaBCKeaBCKFdBEKfdBGKEiBFKgkBBKFnBBKfnBCKEpBCKgpBCKRMCBEPOCBEUOEBEMPBBEYPBBELSBBEZSBBEKTBBEaUBBEJVBBEbVBBEcXBBEHaBCEdaBBEGcBCEecBEEFhBCEfjBEEFmBBEFoBBEfpBBERNBBFTOBCFNPEBFUPEBFMQBBFYQBBFLTBBFZTBBFKUBBFaVBBFJWBBFbWBBFIXBDFcYBCFdbBBFGeBBFegBCFFjBDFGnBBFenBCFFpBCFfqBBFSNBBIROBBINQEBITQFBIMRBBIPRBBIURCBIYRBBILUBCIZUBDIKVBBIaWBBIJXBBIbXBBIIaBCIcaBCIHcBCIdcBDIGfBEIeiBCIelBCIGmBBIGoBBISOBBBRPBBBNRCBBQRBDBTRBEBWRCCBMSBCBOSCBBUSCBBYSBCBPTBBBUTBBBMVBBBKWCBBKXBBBZXCBBJYBFBbYBEBKZBCBIcBCBccBBBHeBEBdfBEBGjBDBekBBBdlBEBHmBDBGpBCBepBCBSPBCLRQBBLNSBBLOTBCLVTDCLMUBBLPUCCLUUBCLYUBBLTVBBLMWBBLLXBCLKYBBLZYCBLaZBBLKbBCLbcBCLJdBBLcdBFLIhBBLHiBELdjBCLcmBDLInBCLHpBCLdpBCLRRCBGNTBDGOVBBGVVCBGYVBCGTWCBGMXBBGZZBBGaaBCGKdBBGIeBDGbhBBGIiBCGciBCGclBBGImBBGJnBDGbnBDGIpBCGcpBCGRSCCJRUBBJXVBBJNWBBJPWCBJVWBBJUXBBJYXBCJMYBCJLZBBJYaBBJLcBCJacBCJJeBBJbeBBJbgBBJJhBCJbiBBJIkBBJckBBJbmBBJanBEJKoBDJJqBBJbqBBJSUBCMRVBBMOWBBMWWCBMNXBEMQXBBMTXBBMXXBCMYZBBMLaCBMZaBCMLbBBMYbBBMKeBBMJfBCMbfBBMJjBBMbjBBMIlBBMRWCBCOXCBCRXBBCVXCBCQYBBCTYCBCWYBBCXZBDCLeBBCaeBBCKgBBCahBCCKiBBCJkBBCbkBCCJmBBCamBBCKnBBCZoBDCLpBCCSXBCNOYCCNRYBCNVYBCNQZBCNTZCBNWZBCNOaBBNMbCCNYcCBNMdBCNZdBCNKfBBNafBCNKhBBNKjBENajBDNJlBBNZnBBNLoBBNSZBDAPaBEARaBDATaDCAObBEAQbBDAWbBDAVcBBAXcBDANdBCAYdBDALfCBAZfBIALgBIAMnBDANoBCAYoBCAScDCDRdBCDVdBCDPeCBDSeCLHUeBBDWeBDDNfDBDQfCJHUfCIHXfBMDMgDCDPgBHHYgBIDWhBGHMiCFDOiBEHOmBFDNnBBDPnBEDUnBBHVnCEDQoBDDRoBDHUoBDDSpBCHTpBBDMqCBDTqBBHYqBBD", "RKBCKSLBBKTMBCKNNEBKUNEBKMOBBKWOBBKYOBBKZPBCKLQBBKKRBCKaSBCKJTBBKbTBCKIVBCKcVBCKdWBEKHXBDKGaBDKeaBCKFdBFKfdBFKEiBFKfnBCKEpBCKgpBCKRMCBENOEBETODBEXOBBEMPBBEVPCBELRBCEZRBCEKTBBEJUBBEaUBBEbVBBEHaBBEdaBBEecBEEGdBBEFiBBEfiBFEFmBDERNBBFNPDBFTPCBFYPBBFLTBBFZTBBFKUBBFJVBBFZVCBFbWBBFIXBDFcXBDFHbBBFdbBBFGeBBFGgBCFegBCFFjBDFenBCFFpBCFfpBCFSNBBIQPBCIXPBCIMQEBITQEBIYQBBIPRBBITRDBILUBCIZUBBIKVBBIJWBEIZWCBIbXBBIIaBCIcaBCIHcBCIdcBCIGfBBIGiBBIeiBBIGmBDIemBBIROCBBSPBBBMRDCBQRBCBWRDCBPSBCBTSDCBMTBCBKWCBBKXBBBZXCBBbYBDBKZBDBJaBDBIcBCBccBBBHeBFBdeBFBGjBDBejBDBdmBDBHnBCBGpBCBepBCBRPBBLSQBBLNTCCLQTBCLWTDBLPUBCLTUEBLMVBBLTVDBLLXBBLKYBBLZYCBLbbBCLKcBCLJdBBLcdBFLIeBELHjBELdjBDLcmBDLInBCLHpBCLdpBCLRQBBGSRBCGXUCBGNVCBGQVBBGWVBBGYVBBGMWBBGTWCBGLYBBGMZBBGaZBDGbdBBGJeBBGbgBCGIiBCGciBCGImBBGbnBDGJoBBGIpBCGcpBCGRRBEJSTBCJXVBBJPWCBJVWBBJYWBBJMXBCJUXBBJLZBBJYZCBJYaBBJLbBDJacBCJJfBEJbiBBJckBCJbmBBJJnBBJKoBDJaoBDJJpBCJbqBBJRVCBMNWCBMWWCBMNXBEMPXCBMTXBBMVXBBMXXCBMQYBBMYYBBMLaCBMZaBBMKeBBMbeBCMahBBMbjBBMIkBCMJmBBManBBMRWCBCOXBBCRXBBCWXBBCPYBBCUYBBCXYBECQZBBCYbCBCLeBBCaeBBCagBBCKhBCCaiBBCJjBBCblBBCamBBCKnBBCZoBDCLpBCCSXBBNOYBDNRYBCNTYBBNVYCCNPZBBNWaBBNMbCBNMcBCNYcCBNZdBCNKfBCNafBBNKjBENajBDNJkBCNbkBBNLnBCNSYBEATZCDAPaDDAVaBDAObBDAWbBDANcBDAXcBCAPdBBAYdBCAMeBDALfBIAZfBJAMmBEANoBCAScDCDQdCBDVdBCDOeDBDReDLHUeBBDWeCDDNfCCDPfCJHUfCIHYfBMDMhCFDOhBGHWhBFHXhBKDNmBCDWmBFDOnBEDUnBBHVnBEDPoCDDUoBDDRpDCDMqCBD", "RKBCKSLBBKTMBCKNNEBKUNFBKMOBBKWOBBKLPBCKZPBBKKRBCKJSBCKaSBBKbTBBKIUBCKcVBCKdWBEKHXBDKGaBCKeaBCKFdBFKfdBFKEiBFKgmBBKfnBBKEpBCKgpBCKRMCBENODBETODBEXOCBEWPBBEZQBDELRBBEKTBBEaTBBEJUBBEbUBBEIWBDEHaBBEdaBBEGcBCEecBCEefBBEFiBBEfiBCEFmBDEfmBBEfoBBEQOBBFMPBBFOPCBFTPDBFLSBBFZTBCFKUBBFaUBBFJVBBFbVBBFcXBDFIZBBFHbBBFdbBBFGeBEFeeBBFegBCFFjBDFfkBCFenBCFFpBBFfpBCFRNCBINPBBIQPBBIXPCBIMQBBIOQCBITQFBIPRBBITREBILTBDIKVBBIZVCBIJWBFIaWCBIbXBBIIaBCIcaBCIHcBCIdcBBIGiBCIeiBCIemBBIGnBCIFqBBIROCBBSPBBBNQBDBQQBCBYQBCBMRBEBORBCBXRBBBPSBDBTSECBTUBBBKWCBBZWBBBbYBDBKZBCBJbBCBIcBCBccBBBddBGBHeBFBGkBDBekBCBdmBDBHnBCBGpBCBepBCBRPBBLSQBCLQSBCLXSCBLNTCCLUUDBLMVBBLPVBBLTVDBLKXCBLZXCBLKYBBLaYBDLKbBCLbbBDLJdBBLcdBBLIeBELcfBDLHjBELdjBDLcmBDLInBCLHpBCLdpBCLRQBBGSSBBGXTCBGQUBBGYUBCGNVBBGWVBBGUWBBGLYCBGZYBBGMZBBGYZBBGKdBBGadBBGJeBBGceBBGbgBCGIiBBGciBCGImBBGJnBCGbnBCGIpBCGcpBCGRRBDJSTBBJXUBBJOVBBJQVBBJMWBCJPWBBJTWBBJVWBBJYWBBJUXBBJYYBBJLZBFJZZBBJYaBBJabBCJJfBEJbfBBJbiBBJIjBBJckBCJbmBBJKoBDJaoBDJJpBCJbpBCJRUCCMXVBCMNWCBMQWCBMWWBBMNXBDMPXCBMTXBBMVXBBMYXBBMQYBBMZaBBMKeBBMbeBBMahBBMbjBBMIkBCMJmBBManBBMOXBBCRXBBCWXCBCPYBBCUYCBCXYBECQZBBCMaCBCYbCBCLeBBCaeBBCagBBCKhBCCaiBBCJjBBCbkBCCJlBBCKnBBCLqBBCZqBBCSWBCNOYBDNRYBCNTYBBNWYBCNPZBBNUZCBNMbCBNMcBCNXcDBNZdBCNKfCBNafBBNKgBBNKjBENajBENJkBBNLnBDNZnBDNSYBEATZBDAPaDCAUaDDAObBDANcBDAPcCBAPdBBAVdEBAMeBFAXeCBAYfCBALgBHAZgBHAMmBEAYnBDAXoBCARcDCDQdBCDUdBCDOeCCDReBBDSeBNHTeBBDVeCCDNfBMDQfCJHTfCJHXfBJDOgBBDPgBHHVgBHHWgBBDYgBHDOhBFHWhBGHMjBDDOmBFDPnBEDVnCEDQoBDDRoBBHToCCDRpBBDMqBBDRqBBHTqBBHUqBBDXqCBD", "SKBCKRLBBKQMBCKTMBBKMNEBKUNFBKLOBCKWOBBKZOBDKKRBCKaRBCKJSBCKITBDKbTBBKcVBCKdWBEKHXBDKGaBCKeaBCKFdBFKfeBEKEjBEKgkBDKfnBBKEpBCKgpBCKRMCBETNBCEMOEBEUOCBEXOBBEPPBBEWPBBELQBCEZRBDEKTBBEaTBBEJUBBEbUBBEIWBDEcXBBEHaBBEdaBCEGcBCEecBCEefBBEFiBCEfiBCEFmBDEfmBBEfoBBERNCBFQOBBFYOBBFOPBBFTPDCFWQBBFLSBCFKUBBFZUCBFbVBCFcYBCFIZBBFHbBCFGeBEFeeBBFegBCFFkBCFfkBCFenBCFFpBBFfpBCFROCBIMPCBIQPBBIXPCBIMQBBIOQCBIPRBBITRDBILUBCIJVCBIZVCBIJWBBIbXBBIJYBDIIaBCIcaBCIdcBCIHdBBIGiBCIeiBCIemBBIGnBCIFqBBIRPCBBNQBDBQQBDBSQBBBXQCBBMRBDBORBDBWRCBBPSBDBTSECBKWCBBZWCBBJXBBBKYBDBbYBCBJbBCBIcBCBccBBBHeBFBdeBGBGkBDBekBCBdmBDBHnBCBGpBCBepBCBRQBBLSRBBLYRBBLNTBBLQTBBLMUBBLOUBBLTUEBLPVBBLTVDBLKXCBLZXCBLaYBCLbaBELKbBCLJdBBLcdBGLIeBDLHjBELdkBCLcmBDLInBCLHpBCLdpBCLRRBCGSSBBGXSCBGYTBCGNUBBGQUBBGMVBBGOVBBGPWBBGUWBBGMXBCGLYBBGYYCBGYZBBGaaBBGKdBBGadBBGJeBBGbgBDGIhBDGcjBCGImBBGbnBDGJoBBGIpBCGcpBCGRTCBJXTBBJRUBBJNVBBJQVBCJWVBBJYVBDJMWBBJTWBBJVWBBJUXBBJLZCBJZZBBJLaBEJabBCJbeBCJJfBEJbjBBJIkBCJclBBJJnBBJKoBDJaoBDJJpBCJbqBBJSUBBMXUBCMRVBCMNWCBMWWBBMPXCBMQYBBMNZBBMYaCBMKeBBMaeBBMahBCMJmBBMbmBBManBBMSVBBCXWBFCNXCBCRXBCCTXBBCVXBBCNYBBCPYBBCUYBBCQZBBCMaCBCYbCBCZcBCCLeBBCKgBDCagBBCJjBBCbkBCCJlBBCKnBBCLqBBCZqBBCSWBCNWXBCNOYBCNTYBCNVYBCNPZBBNRZBBNUZBBNMbCBNXbBBNMcBDNYcBBNZeBBNKfCBNafBBNKjBENajBENJkBBNLnBDNZnBDNSYBEAWZBFAOaECATaDCANcEBAVcBBAXcBDANdDBAYdBDANeCBAMfCBAZfBIALgCCALiBFAMnBEAYnBDANoBCARcECDQdBCDVdBCDPeBCDReDKHUeBBDWeBCDOfBCDQfBKHUfCIHXfBMDNgBIDPgBIHWgBGHYgBHDOhBGHMiBFDWmBFDOnBEDUnBBHVnBEDPoBDDRoCBHToCDDQpDCDNqBBDYqBBD", "SLBBKRMBBKTMBBKMNFBKUNEBKLOBCKZOBDKKRBDKaSBCKJTBCKbTBCKIUBCKcVBCKHXBDKdXBDKGaBDKeaBDKFdBEKfeBFKEkBEKgkBDKfnBBKEpBCKgpBCKSMBBERNBBETNBBEYNBBEOODBEUODBEPPBBEVPBBELQBCEZRBDEKUBBEaUBBEJVBBEbVBBEIWBDEcXBBEHaBCEdaBCEGdBBEedBCEFhBDEfjBBEfmBBEFnBCEfoBBESNBBFMOCBFROBBFTOBCFXOBBFOPBBFQPBBFUPBBFWPBBFLSBCFZUBBFJWBBFbWBBFcYBCFIZBCFHcBBFdcBBFGeBDFefBDFFkBDFfkBCFenBCFFpBCFfpBCFSOBBIYOBCIMPCBIRPBBIXPBBIMQBBIOQDCITQECIPSBBIUSBBILUBBIKVBCIZVCBIaWBBIJXBEIbXBBIcaBCIIbBCIHdBCIddBEIGhBDIeiBCIemBBIGnBCISPBCBNQBDBRQBCBXQCBBMRBCBOSBCBQSBBBTSBCBVSCCBPTBCBUTBCBLVBCBZWBBBKXBFBaXBBBbYBCBJbBCBbcCBBIdBBBcdBBBHfBEBdhBDBGkBDBekBCBdmBDBHnBCBGpBCBepBCBSRBBLYRBBLRSBBLMTCBLQTBCLOUBBLTUBBLVUCBLPVBBLUVCBLLXBCLZXBBLaYBCLbaBCLKcBBLJdBBLbdBBLIeBELceBGLHjBELdkBCLcmBDLInBCLHpBCLdpBCLXRBBGSSBBGYSBCGRTBBGMUCBGOVBBGQVBBGTVBBGWVBBGPWBBGUWCBGMXBCGYXBDGZYBCGLZBCGaaBBGacBCGKdBBGJeBBGbeBFGJhBBGIiBCGckBBGImBBGbnBDGJoBCGIpBCGcpBCGXSBCJSTBBJRUBCJYUBDJMVCBJMWBBJQWBBJTWBBJUXBBJMZBBJYaCBJLbBDJabBBJaeBBJJfBCJJiBBJbjBBJIkBCJclBBJJnBBJKoBDJapBCJJqBBJbqBBJSUBBMXUBBMNWCBMRWBCMPXCBMNYBCMQYBBMUYBBMMaBBMZbBBMKeBBMafBBMahBCMJjBBMJmBBMbmBBMaoBBMSVBCCXVBGCWWBBCNXBBCTXBBCVXBBCPYBBCRYBBCNaBBCMbBBCYbBBCZcBDCLeBBCKfBECagBBCajBBCJkBCCbkBCCKmBCCanBBCLqBBCZqBBCOXBDNSXBCNWXBCNTYBCNVYBBNPZDBNUZBBNNbBCNXbBBNMcBCNYcBBNLfBCNZfBBNKjBDNakBDNLoBCNZoBCNSZBEAVZCFAOaEDATaCDAXcBDANdDBAYdBHAMeCBAMfBCAZgBIALhBHAYmBEAXoBCAMpBBAQdFBDOeEBDSeBKHTeEBDNfDBDQfCJHTfCJHVfDBDNgCDDPgBHHVgBHHWgCCDMhBIDWiBEHXiBGDNjBIDOjBEHYkBCDWmBFDOnCEDVnBEDQoFDDMqBBDXqCBD", "SLBBKRMBBKTMBBKMNFBKUNFBKLOBDKZQBCKKSBCKaSBCKJTBCKbTBCKIVBCKcVBCKHXBDKdXBDKGaBDKeaBDKFdBFKfdBGKEkBHKgkBBKfnBBKgpBCKSMBBERNBBETNBBENOEBEUOFBEOPCBEVPBBELRBCEZSBBEKUBBEaUBBEJVBBEbVBBEIXBCEcXBCEHaBBEdaBCEGdBBEedBCEFiBCEfjBEEFnBCEfoBBESNBBFMOBBFROBBFTOBBFQPBBFUPBCFWPBCFYPBBFPQBBFVQBBFLTBBFZTBCFKVBBFaVBBFJWBBFbWBBFIZCBFcZBBFIaBBFHbBCFdcBBFGeBEFefBDFFkBDFenBBFFpBCFfpBCFSOBBIMPCCIRPBBITPBCIXPBCIOQBCIQQBCIYQBBIPRBCIURDBIUSBBILUBCIZVBBIKWBCIaWBBIJXBCIbXBBIJaBBIcaBCIIbBBIHdBBIddBEIGiBCIeiBCIelBCIGnBCIeoBBISPBCBRQBCBMRCCBTRBCBXRCCBOSBCBQSBCBVSCCBPTBCBUTBCBYTBBBLWBBBZWBCBaXBCBKYBDBbYBFBJbBCBIcBCBccBDBHeBFBdhBDBGkBDBekBBBHnBCBdnBCBGpBCBepBCBSRBBLRSBBLMTCBLTTBBLXTBBLOUBCLQUBBLVUCCLYUBFLPVBBLUVBCLMWBDLLXBDLZYBBLaZBBLKbBCLJdBBLbdBCLIeBFLcfBFLHjBELdkBDLcmBDLInBCLHpBCLdpBCLSSBBGRTBBGMUCBGTUBCGXUBCGMVBBGQVBBGPWBBGVWBBGMZBBGYZCBGLaBBGYaBBGaaBEGKdBBGJeBBGbfBEGJhBBGIjBEGckBCGJoBBGboBCGIpBCGcpBCGSTBBJRUBDJNVBBJQWBCJTWBBJUXBBJXXBCJMaBBJZaBBJLbBDJaeBBJJfBCJJiBBJbjBBJJmBCJbnBBJKoBDJJpBCJapBCJbqBBJSUBBMNWCBMWWCBMNXBDMPXBBMRXBBMVXBBMQYBBMUYBBMXZBCMMbBBMZbBBMKeBBMZeBBMafBBMahBCMJjBBMJlBBMbmBBMaoBBMSVBCCTXBCCRYBBCNaBCCXbCBCZcBCCLeBBCKfBECagBBCJkBBCbkBCCKmBCCLqBBCZqBBCOXBDNSXBCNWXBDNPYBCNVYBCNQZCBNTZCBNMcCBNXcCBNMdBBNYdBBNLfBBNZfBCNKjBDNajBFNZnBDNLoBCNSZBEAOaEDATaEDANdDBAUdEBAMeCBAWeDBAMfBCAXfCCALgBIAYhCBAZiBFAYmBEAXnBDAMoBCAQdECDOeCCDUeCBDNfBFDQfFJHVfCBDOgBBDPgBIHVgBHHWgBCDMhBHDOhBGHXhBGDWiBEHYiBEDNkBCHNmBFDWmBFDOnBEDVnBEDPoBDDQoDBHToCDDQpDCDMqBBDXqCBD", "SLCBKRMBBKTMBBKMNFBKUNEBKMOBBKOOCBKYOBBKLQBCKZQBCKKSBBKaSBCKJTBCKbTBCKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFcBGKfdBGKEjBFKgkBBKgmBBKEpBCKgpBCKSMBBERNBBETNBBENOBBEQOBBEUOEBEMPBBEOPCBEVPBBEYPBBELSBBEZSBBEKTBCEaUBBEJVBBEbVBBEIXBCEcXBCEHaBBEdaBCEGcBCEedBBEFiBCEfjBGEFnBCESNBBFROBBFTOBBFNPBBFQPBBFUPBCFWPBBFOQCBFVQBBFYQBBFLTBBFZTBCFKVBBFaVBBFJWBBFbWBBFIZBCFcZBBFHbBBFGeBEFeeBFFFkBDFFpBCFfpBCFSOBBIRPBBITPBBIXPBCIMQCBIQQBCIWQBBIMRBBIORCBIURCBIYRBCIPSBBIUSBBILUBCIZVBBIKWBCIaWBBIJXBEIbXBBIcaBCIIbBBIHcBCIdcBDIGiBCIejBBIemBDIGnBCISPBBBRQBBBTQBCBNRBCBWRCCBMSBCBOSBCBQSBCBVSBCBPTBCBUTBCBWTBBBYTBEBLWBCBZWBCBaXBCBKYBCBbYBFBJbBBBIcBCBccBDBHeBFBdfBFBGkBDBekBCBHnBCBdnBCBGpBCBepBCBSQBBLRRBBLTSBBLNTBCLXTBCLMUBFLOUBCLQUBBLVUCBLPVBBLUVCBLYXBDLLYBCLZYBCLaZBFLKaBDLJcBCLbdBCLIeBELcfBFLHjBELdkBDLImBDLcnBCLHpBCLdpBCLSRBBGRSBDGTTBCGNVBBGQVBBGWVCBGPWBBGUWCBGXXBBGMZBBGLaBBGYaCBGKdBBGJgBCGbhBCGIiBEGcmBBGJoBBGboBCGIpBCGcpBCGSSBBJRVBCJTVBBJNWCBJQWBCJWWCBJNXBCJUXBBJXYBCJMaBBJLbBBJJeBCJaeBBJbfBCJJiBBJckBCJJmBCJJpCCJaqCBJSTBCMTWBBMPXBBMRXBBMVXBBMNZBBMXaBBMMbBBMZbBEMLcBCMKeBBMafBBMJjBBMbjBBMJlBBMbnBBMKoBBMapBBMSVBCCOXBCCTXBCCWXBCCQYCBCUYBBCNaBDCXbCBCMcBBCLeBBCKfBECagBDCJkBBCbkBDCKnBBCaoBBCLqBBCSXBCNPYBCNVYBDNOZBCNQZCBNTZCBNWZBENQaBBNXcCCNMdBBNZfBDNKjBENajBFNLpBBNZpBCNSZBDAPaBEARaBCATaCDAObBDAQbBCAVbBDANdBDAUdBBAWdBCAMeBDAXeCCALfBKAYgBEAZiBHAYmBEAMnBDAXoBCARcCCDQdBCDTdBCDOeCCDReCNHUeCCDQfBJHTfBKHWfBEDNgCBDPgBHHUgBIHVgBBDXgBIDMhCGDOhBGHVhBGHWjBCHYkBCDWlBGDNnDEDVnBEDQoBDDUoBDDTpBCDMqBBDXqCBD", "SLBBKRMBBKTMBBKXMBCKNNEBKUNDBKMOBBKOOCBKYOBBKLQBCKZQBCKKSBCKaSBCKJTBDKbTBBKIVBCKcVBCKHXBDKdXBDKGaBCKeaBDKFcBGKfdBGKEjBIKgkBEKgpBCKSMBBERNBBETNBBENOBCEQOBBEUODBEMPBBEOPCBEVPBBEYPBBELSBBEZSBBEKUBBEaUCBEbVBBEIXBCEcXBCEHaBBEdaBBEGcBCEedBBEFiBBEfjBCEFmBDEfmBDESNBBFROBBFTOBBFXOBBFQPBBFUPBBFWPBBFMQEBFYQBBFLTBBFZTBCFKVBCFaVBBFJWBBFbWBBFIZBBFcZBCFHbBBFdbBCFGeBEFeeBFFFjBDFflBBFFpBBFfpBCFRPBBITPBBIXPBBIQQBDIUQDBIMREBIURBCIYRBCIOSCBILUBCIZVBBIaWBBIJXCBIbXBBIJYBCIIaBCIcbBCIHcBBIddBCIGiBBIejBBIGlBEIenBCIFqBBISOBCBRQBBBTQBCBXQBDBVRCDBMSCCBOTDBBUTBCBYTBEBMUBBBOUCBBVUBBBLWBCBZWBCBaXBBBKYBBBbYBGBJaBCBIcBBBHdBGBcdBCBdfBFBGjBCBekBDBHmBDBdmBBBGpBCBepBCBSQBBLRRBDLTSBCLXTBBLNUBBLQUBCLWUBBLMVBELOVCBLUVCBLUWBBLYXBCLLYBBLZYCCLKZBELaaBELJcBCLIdBFLcfBELHjBDLdkBCLImBCLdnBELHpBCLSRBBGRUBBGTUBBGXUBDGNVBBGWVBBGOWDBGLZCBGYZBBGLaBBGKdBBGbeBBGJhBBGbhBCGIiBEGcjBBGcmBFGIoCBGboBBGIpBCGSSBBJRVBCJTVBCJNWBEJVWBBJQXBBJUXBBJXXBEJMaBBJYaCBJLbBBJJeBDJaeBBJbfBCJJiBBJckBCJJmBCJJpCCJbpBCJSTBCMWWBBMOXCBMRXBBMTXBBMQYBBMNaBCMMbBBMYbCBMLcBCMZcBDMKeBBMafBBMJjBDMbjBBMbnBBMKoBBMapBCMSVBCCVXCBCOYBBCRYBBCTYCBCXbBBCMcCBCKfBECagBDCbkBDCKnBBCaoBBCLqBBCSXBCNPYBCNVYCCNOZBCNQZCBNTZCBNWaBBNXcCCNMdBBNLeBBNZfBCNKjBENajBFNZoBDNLpBBNSZBEAPaDDATaDDAObBDAWbBEANdBCAPdBBAUdCBAMeBCAXeCCALfBKAYgBDAZhBHAMnBDAYnBDANoBBAQdECDOeCBDUeCBDNfCBDPfGJHVfCBDMgCCDOgBHHVgBHHWgCCDMiBFDNiBDHWiBEHXiBJDYjBEDNlBDDWmBFDOnBEDVnBEDPoBDDQoEBHUoBDDNpBCDQpBCDRpCCHTpBCDMqBBDYqBBD", "SLBCKRMBBKTMBCKWMCBKNNEBKUNDBKMOBBKOOCBKYOBBKLQBCKZQBCKKRBDKaSBCKJTBDKbTBCKcUBCKIVBCKHXBDKdXBDKGaBCKeaBDKFcBGKfdBGKEiBJKgkBHKRNBBEXNBBENOBCEQOBBEUOCBEMPBBEOPCBEYPBBELSBBEZSBCEKUBBEaUBBEbVBBEcWBDEIXBCEHaBBEdaBCEedBBEFiBBEfjBBEFlBEEfoBBESNBBFROBBFTOBBFWOCBFQPBCFUPCBFMQEBFUQBBFYQBBFMRBBFLTBDFZUBBFKVBCFaVBBFJWBBFbWBBFIZBBFcZBBFHbBBFGcBGFdcBBFeeBBFegBCFFjBCFfkBEFFpBBFfpBBFSOBBIRPBBITPBBIWPCBIVQBBINREBIURBBIYRBCIMSBBIPSBBIZVBCILWBBIaWBBIJXBCIIaBBIcaBDIHcBBIddBBIefBBIGiBBIeiBCIGlBEIFqBBIfqBBISPBBBRQBDBTQBDBWQCCBVRBDBNSCCBQSBDBUSBDBWSBBBMTBBBPTBCBYTBEBKXCBBZXDBBKYBBBbYBGBJZBDBIbBCBHdBGBcdBCBdeBFBGjBCBekBHBHlBDBGpBCBSQBBLXSBCLRTBBLTTBDLWTBBLMUDBLVUBCLMVBELOVDBLUVBBLYXBCLLYBBLZYCBLKZBELaZBFLJcBCLIdBGLcgBDLHjBCLdjBILInBBLHoBDLSRBBGRUBCGWUCBGNVBBGXVBCGOWDBGTWCBGLZBCGYZCBGYaBBGKdBBGbeBBGcfBBGJhBBGIjBEGcjBBGcmBFGIoCBGboBBGIpBCGSSBCJWVBBJNWBEJRWBBJQXBBJXXBDJMZBCJZaBBJJeBDJaeBBJbfBEJJiBBJckBCJJmBCJbnBBJJpCCJbpBCJSUBCMVWCBMOXCBMRXBBMTXCBMNaBCMXaBBMLbCBMYbCBMZcBDMJjBDMbmBBMKoBBMaoBDMSWBBCVXCBCOYBBCQYCBCTYCBCXbBBCLcDBCLdBBCKeBBCafBBCKhBCCahBCCbjBBCblBBCKnBBCanBBCZqBBCSXBCNPYBCNVYCCNOZBDNQZCBNTZCBNWaBCNXcCBNMdBBNYdBBNLeBBNKfBCNZfBCNagBBNKjBENajBENbkBBNLnBENZpBBNSZBEAPaDDATaDDAOcBCAWcBDANdBCAPdCBAVdBBAXdBDAMeBCAYeBEALfBIAZhBIAYnBDAMoBCARdECDOeDBDVeBCDNfDBDQfFKHWfBEDMgDBDPgBIHVgBIHXgBLDMhCHDOhBGHYiBFDWjBCHWlBGDOnBEDNoBDDPoBDDVoBDDQpBCDRpEBHMqBBDRqBBDSqDBHYqBBD", "SLBCKRMBCKWMCBKNNEBKTNDBKYNBCKMOBBKOOCBKLQBCKZQBCKKSBCKaSBCKJTBDKbTBCKcUBCKIVBCKHXBDKdXBDKGaBBKeaBDKFcBFKfdBGKEiBDKgjBIKEmBBKEoBDKWNCBENOBCEQOBBETODBEMPBBEOPCBEYPBBELSBBEZSBCEKUBBEaUBBEbVBBEcWBDEIXBCEHaBBEdaBCEGbBBEedBBEFhBCEfjBBEFkBFESNBBFROBDFQPBBFTPDBFMQCBFPQBBFYQBBFLTBDFZUBCFKVBBFaVBBFJWBBFbWBBFIZBBFcZBBFGcBFFdcBBFeeBEFFjBBFfkBGFFpBCFSOBBIWOCCIOQBCIQQBCITQDBIMRCBIPRBCIRRBBIURBCIYRBCIMSBBIKWCBIZWCBIJXBBIIaBBIcaBDIHbBCIddBBIGhBDIeiBCIGlBEIfqBBISPBBBWQCCBTRBEBVRBDBNSCCBQSCCBMTBBBPTBBBUTBCBYTBEBNUBBBQUBBBKXCBBZXDBBJYBEBbYBGBIbBCBHdBGBcdBBBdeBFBGkBBBekBHBHmBDBGpBCBSQBBLWSCCLMUBELOUCCLRUBBLVUBBLQVBBLTVCBLYXBCLKYCBLZYCBLKZBBLabBDLJcBBLIdBHLceBFLHjBDLdjBHLInBBLHpBCLSRBCGWUCBGNVBCGRVBBGVVBBGXVBCGQWBBGTWBBGMYBBGLZBBGYZDBGKaBEGYaBBGaaBBGJdBBGbeBBGcjBBGIkBDGclBGGIoCBGboBBGIpBCGdqBBGSTBCJWVBBJOWCBJRWBBJUWBBJNXBDJXXBDJMZBCJLaBBJZaBBJJeBBJaeBBJJgBDJbgBDJckBBJJmBCJbnBBJJpCCJbpBCJSVBBMWWBBMOXBBMQXCBMTXBBMNaBCMXaBBMLbCBMYbCBMZcBCMJfBBMbfBBMJjBDMbmBBMKoBBMaoBDMSWBBCVWBCCPXBBCUXBBCWXBBCOYBBCQYCBCTYBBCXbBBCLcBCCNcBBCKeBBCZeBBCafBBCKhBCCahBCCbjBDCKnBBCanBBCZqBBCSXBCNPYBBNUYDBNOZBDNQZCBNTZCBNWZBDNMcBBNXcCBNYdBBNLeBBNKfBCNZfBCNagBBNKjBENajBENLnBENZoBCNPZBFASZBEAVZBFAQaCDATaCDAOcBCAWcBDAMdCCAQdBBAUdBBAXdBDAYeBEALfCBALgBHAZhBHAMnBDAYnBDARdDCDOeDBDUeCBDNfCBDPfGJHVfCBDMgCCDOgBHHVgBHHWgCCDMiBFDNiBEHWiBEHXiCFDNmBFDWmBFDOnBEDVnBEDXnBEDPoBDDQoEBHUoBDDQpECDMqBBDYqBBD", "SLBCKXLBCKRMBCKWMBBKNNEBKTNDBKYNBCKMOCBKLQBCKZQBCKKSBCKaSBCKJTBDKbTBCKIVBCKcVBBKdWBEKHXBDKGaBCKeaBDKFcBFKfdBFKEiBDKgjBIKEoBDKWNCBEOODBETOCBEMPCBEPPBBEYPBBEMQBBELSBBEZSBCEKUBBEaUBBEbVBBEcWBBEIXBCEHaBBEdaBCEGcBBEedBBEFhBIEfiBCESNBBFROBCFVOBCFOPBBFQPBBFTPCBFUQBBFYQBBFMRBBFLTBDFZUBBFKVBBFaVBBFJWBBFbWBBFcXBDFIZBBFHbBBFdcBBFGdBEFeeBEFfkBGFGnBBFFpBCFWOCBIXPBBINQFCIVQBCIURBCIYRBCIMSBBIQSBBIZVBBIKWCBIaWBBIJXBBIIaBCIcaBDIHcBBIddBBIGhBGIeiBBIenBBIGoBBIfqBBISOBCBWPBDBTQBGBXQBBBNSDCBRSBCBVSBBBMTBDBQTBCBUTBCBYTBEBNUBBBZWBCBKXCBBaXCBBJYCBBbYBBBJZBDBbaBDBIcBBBHdBHBcdBBBdeBFBejBEBHmBDBdnBBBeoBDBGpBCBSQBBLXRBDLWSBBLVTBBLOUCCLRUBBLNVBBLQVBBLUVBBLMWBDLYXBCLLYBBLZYCBLKZBFLaZCBLabBDLJcBCLIdBGLbdBBLceBELdjBELHkBCLInBCLcnBCLdoBDLHpBCLSRBCGWTBBGVUBBGXUBDGRVBBGNWBCGQWBBGTWBBGLZCBGYZCCGLaBBGaaBBGbeBBGbhBBGciBBGIjBEGckBDGJoBBGboBBGIpBCGcpBCGSTBCJWUBBJVVBBJOWBBJRWBBJXXBDJNYBDJMaBCJLbBBJJeBBJaeBBJJhBCJbiBBJcjBBJJnBBJbnBBJKoBDJJpBCJbpBCJaqBBJSVBBMWVBBMPWBBMUWBBMOXBBMQXCBMTXBBMXaBBMNbBBMYbCBMLcBBMKeBBMJfBCMbfBCMJlBCMbmBBMaoBCMZqBBMSWBBCVWCBCUXBBCOYBDCXbBBCMcCBCZcBDCLdBBCafBBCKhBCCahBCCJjBCCbjBDCKnBBCanBBCZpBBCLqBBCPXBDNSXBCNVXCCNQYCBNTYCBNWZBCNObBBNXcCBNYdBBNLeBBNKfBCNZfBCNagBBNKjBENajBENLnBDNZoBBNQZGDAPaBEAWbBDAOcBCAQcCBATcDBAMdCCAVdBBAXdBCAYeBDALfCBALgBHAZhBHAMnBDAYnBEAXoBCAScBCDQdCBDTdCCDOeDBDReCLHVeCCDNfCBDPfCJHTfCMHXfBJDMgCCDOgBHHVgBHHWgBBDWhBFHYhBGDMiBFDNiBDHNlBGDWmBFDOnBEDVnBEDPoCCDRpBBDSpBCHMqBBDPqBBDQqCBHXqBBD", "SLBCKRMBBKWMCCKNNEBKTNDBKYNBCKMOBCKLQBCKZQBDKKSBDKaTCBKJUBCKbUBCKIVBCKcVBBKdWBDKHXBDKGaBCKeaBDKFcBGKfdBFKgiBJKEoBDKRNBBENOEBETODBEUPBBEYPBBEMQBBELSBCEZTBBEaUBCEKVBBEcWBBEIXBCEdZBDEHaBBEGcBBEedBBEefBBEFiBHEfiBBEfmBCESNBBFROBCFWOCBFNPEBFVPBBFQQBBFUQBBFYQBBFMRBBFLUBCFZUBCFJWCBFbWBBFcXBCFIZBBFHbBBFdcBBFGdBBFeeBBFegBCFfjBDFfoBDFFpBBFTPBBIWPCBINQDBIRQBBIVQCBINRBCIPRCBIURCBIYRBEIMSBCIUSBBILWBBIaWBBIJXBDIcZBEIIaBCIHcBBIddBBIGeBLIeiBBIemBDIFqBBISOBCBTQBGBXQBDBORBDBRRBDBWRBBBPSCBBVSBBBNTBDBQTBBBUTBCBMUBDBYVBCBZWBCBKXCCBaXCCBKZBBBJaBDBbaBDBIcBCBHdBGBcdBBBdeBEBejBDBHnBCBdoBBBGpBCBepBCBSQBBLWSBCLPTBCLVTBCLXTBDLOUBCLQUCBLQVBBLUVBBLNWBBLMXBCLYXBCLZYBCLLZBBLaZCBLKaBELJdBBLbdBBLceBELIhBCLdiBGLHjBELcnBCLIoBBLHpBCLdpBCLSRBCGPVBBGRVBBGTWBBGXWBCGNXBCGMZBCGYZBBGLaBCGZaCBGabBEGIeBDGbeBBGbgBCGciBBGIjBFGclBCGJoBCGboBCGIpBCGcpBCGSTBBJWUBBJVVBBJOWBBJQWCBJUWBBJXYBCJNZBCJYaBBJMbBBJJeBBJbfBBJJhBCJbiBBJcjBCJJnBBJbnBBJKoBDJapBCJJqBBJbqBBJSUBCMWVBBMOXBBMTXBBMXaBBMNbBBMYbCBMLcBCMKeBBMahBBMJkBDMbmBBMaoBBMZqBBMPWBBCSWBBCVWCBCQXCBCUXBBCWXBBCOYBDCTYBBCXbBBCMcCBCZcBDCLeBBCJfBCCafBCCaiBBCJjBBCbjBBCblBBCKnBBCanBBCLoBDCZpBBCPXBCNSXBCNVXBDNQYCBNUYBCNWYBDNTZBBNObBBNXcCBNMdBBNKfBINZfBCNajBENbkBBNZnBCNPZEDATaDCAWbBDAOcCBAUcCBANdCBAVdBBAXdCDAMeCBALfCBALgBIAYgBLAZhBGAXnBDAMoBBAQcECDPdBCDUdBCDOeBDDQeELHVeCCDNfBMDPfBJHUfBJHMgBIDVgBHHWgCCDOhBGHWiBDHXiBFDWlBGDOnBEDVnBEDPoBDDUoBDDMpBCDQpBCDRpCCHTpBCDXqBBD", "RLCCKNNEBKTNFBKMOBCKUODBKYOBBKLQBDKZQBDKJTCBKaTCBKJUBCKbUBCKIVBCKcVBCKdWBEKHXBDKGaBCKebBCKFcBGKfeBEKgiBJKEoBDKRNBBENOEBETOBBEXOBBEVPCBEYPBCEMQBCELTBCEZTBBEKUBCEaUBBEIXBCEHaBBEdaBCEGcBBEedBEEFiBHEfiBBEfmBDESNBBFROBBFNPEBFUPBCFXPBBFVQBBFYRBBFMSBBFZUBBFLVBBFaVBBFJWCBFbWBBFcXBBFIZBBFHbBBFdcBBFGdBBFehBBFfjBDFGnBBFFpBCFfpBCFSOBBIRPBBITPBEINQEBIWQCBINRBCIQRBBIURDBIUSBBIYSBDIMTBDIZVBCILWBBIaWBBIJXBDIbXBBIcYBFIIaBCIHcBCIddBEIGeBJIeiBBIenBCIGoBBISPBBBRQBCBORCCBXRBFBQSBCBVSCBBNTCBBTTDBBNUBCBTUCBBYVBCBMWBBBKXCBBZXCCBKYBDBbYBFBaZBBBJaBDBIcBCBcdBCBHeBCBHhBBBdhBDBejBEBHnBCBdnBCBGpBCBepBCBSQBBLRSBCLPTBBLWTBCLOUBBLQUBCLVUBBLTVCBLNWBBLXWBCLMXBCLYXBCLLYBCLZZBBLaaBBLKbBCLJdBBLbdBBLcfBELHgBBLIhBBLHiBFLdkBDLcnBCLIoBBLHpBCLdpBCLSRBCGPUBBGRUBCGOVBBGVVBBGTWCBGNXBCGXYBBGMZBBGYZBBGLaBBGZaBBGabBEGKdBBGIeBBGbeBEGIgBBGIiBGGcmBBGJoBCGboBCGIpBCGcpBCGSTBCJWVBBJOWBBJQWBBJNZBCJXZBBJMaBCJYaBCJLbBBJZbBBJJeBBJIfBBJafBDJbiBBJcjBBJclBBJJmBCJbnBBJKoBDJapBCJJqBBJbqBBJPVBBMSVBBMRWBBMVWCBMOXBBMTXCBMWXBBMXaBBMNbBBMLcBCMKeBBMJhBDMckBBMJlBBMbmBBMKnBBMaoBBMZqBBMPWBBCSWBBCOYBCCUYBBCWYBBCXbBBCZcBDCJfBCCaiBBCbjBBCJkBBCblBBCKmBBCanBBCLpBCCZpBBCPXEBNVXBDNPYCBNTYBBNUZBBNWZBDNOaBBNMcCBNXcCBNYdBBNLeBBNKfBHNZfBDNajBENbkBBNZnBCNLoBBNRYCDAPZCDATZBDAUaCEAObBDASbBBAPcBBAWcBDAMdCCAXdBDAYeBEALfCBALgBIAZiBFAYmBEARbBDDQcBCDScCCDPdBCDOeBCDQeDLHTeDBDNfBEDPfBJHTfCJHVfCBDMgBLDOgBHHVgBHHWgCLDYiBEDNjBCHNlBGDOnBEDVnBEDPoBDDToBCHUoBDDQpBCDRpCBHRqDBDYqBBD", "RLCCKNNEBKTNFBKMOBCKUODBKYOBBKLQBDKZQBDKKSBCKJTBDKaTCBKbUBCKIVBCKcVBCKHXBDKdXBDKGaBDKeaBDKFdBFKffBDKgiBJKEoBDKRNCBENOEBETOBBEXOBBEUPDBEYPBBEMQBCELTBCEZTBBEKUBBEaUBBEIXBCEcXBBEHaBCEdaBCEGdBBEedBEEFiBHEfiBBEfoBBENPEBFTPBCFXPBBFUQCBFYQBDFVRBBFMSBBFMUBBFZUBBFKVCBFaVBCFJWBBFbWBBFcYBCFIZBBFHcBBFdcBBFGeBBFehBBFfjBFFGnBBFFpBBFfpBBFROCBINQEBIWQCBINRBCIQRBCITRCCIMTBBIYTBDIMVBBIZVBCIKWCBIJXBDIaXCBIbYBBIIaBDIcaBDIHdBBIddBEIGfBFIeiBBIGlBCIenBBIGoBBIFqBBIfqBBIRPCBBRQBBBORCCBWRCCBVSBCBNTBDBQTBCBTTCBBXTBBBTUBBBMWBBBYWBBBKXCBBZXBCBKYBDBaYBCBbZBFBJaBDBIdBBBcdBDBHeBBBHhBBBdhBCBejBEBGkBBBHmBDBdnBBBeoBDBGpBCBSQBCLRRBCLOTCBLWTBBLUUCBLXUBDLQVBBLTVCBLNWBBLMXBCLYXBCLLYBCLZZBBLaaBELKbBDLJdBBLIeBBLbeBELHfBCLcgBDLHiBELdjBELInBCLcnBCLdoBDLHpBCLSSBCGRTBBGOUBBGWUBBGVVBBGTWCBGNXBCGXXBBGMZBCGYZBCGLaBBGZaBCGJeBBGaeBBGIfBFGIlBCGcmBBGJoBCGboBBGIpBCGcpBCGPUBBJRUCBJOVBBJUXBBJXYBCJNZBBJLbBBJYbBBJKeBBJafBDJbiBBJcjBDJIkBBJJmBCJbnBBJKoBDJapCCJJqBBJPVBBMRVCBMWVBCMOWBBMQWBBMVWBBMTXBBMNaBBMXaBBMMbBBMLcBBMJfBBMJiBBMJlBBMblBCMKnBBMaoBBMRWCBCOXBCCVXCBCUYBBCNbBBCXbBBCZcBDCLdBCCJgBCCaiBBCJjBCCbjBCCKmBBCamBCCLpBCCZqBBCPWBDNQXDBNQYBBNTYBBNVYCCNOZBCNUZBBNWaBCNMcBCNXcCCNKfBENZfBDNajBDNKlBBNZlBFNLoBBNRYCDAPZCDATZBDAUaCDAObBDANcBDAPcBBAWcBDAVdBBAMeBCAXeCCALfBDAYgBLAZiBDAKjBCALlBDAXnBDAMoBBARbCDDQcBCDTcBDDPdBCDUdBDDOeBCDQeDLHVeBDDNfBCDPfBJHTfBMHWfBMDMgBIDOgBIHUgBIHXgBHDNhBFHVhBGHLiBDDNmBFDVnBEDOoCDDUoBDDMpBCDQpBCDRpCCHXqBBD", "RKBCKSMBBKNNEBKTNGBKMOBCKUODBKYOBBKLQBDKZQBDKKSBCKJTBDKaTBBKbUBCKcVBCKIWBBKdWBEKHXBDKGaBDKeaBEKFeBDKffBDKgiBJKEjBBKEmBFKRMBBENOEBETOBBEXOBBEUPDBEYPBBEMQBCELTBBEZTBBEKUBBEaUBCEbWBBEIXBCEcXBBEHaBCEdaBCEGdBBEeeBCEFhBIEfiBBEfoBBERNCBFNPBCFPPCBFTPBCFXPBBFUQCBFVRBBFYRBCFMSBBFLUCBFZUBBFKVCBFJWBBFaWBBFcYBCFIZBBFHcBBFdcBBFGeBCFegBCFfjBBFflBDFGnBBFFpBBFfpBBFSOBBIOPBCIPQCBIWQDBINRBCIQRBBITRCBIUSBBIMTBBIYTBCIMVBBIZVBCIKWBBIJXBDIaXCBIbYBBIIaBDIcaBDIHdBBIddBEIGgBHIeiBBIfkBBIenBBIGoBBIFqBBIfqBBIROBCBSPBCBORCBBWRCCBPSCBBTSBCBVSBCBNTBDBQTBCBUTBBBYVBDBLWCBBKXBEBZXBCBaYBCBbZBFBJaBDBIdBBBcdBEBHeBEBdhBCBejBEBHmBDBdnBBBeoBDBGpBCBRQBCLSRBBLOSBBLXTBBLTUDCLNWBBLLXCBLLYBBLYYBCLZZBBLaaBCLKbBCLJdBBLadBBLIeBCLbeBELchBCLHiBELdjBELcmBCLInBCLdoBDLHpBCLRSCBGOTCBGSTBBGWTBBGPUBBGXUBDGQVBBGTWCBGNXBBGMYBCGLZBBGYaCBGacBBGKdBBGJeBBGaeBBGIgBDGbiBBGIlBCGclBBGJnBCGboCBGIpBCGcpBCGRTBBJOUBBJSUBBJWUBCJVWBBJUXBBJXXBBJNYBBJLaBBJYbCBJKeBBJafBBJIjBBJcjBCJblBDJJmBBJKoBDJJpBCJbpBCJRUBBMOVCBMSVBBMTXBBMXYBDMNZBCMMaBBMLbBCMJfBBMagBDMJhBCMbjBCMIkBBMKnBBMaoBDMRVBBCOWBCCQWBBCSWBBCWWBBCVXBBCUYBBCXbBBCYcCBCLdBCCZdBCCJgBBCJjBBCajBFCJlBBCLpBCCZqBBCPWBCNRWBCNQXBBNSXBBNWXBDNOYBCNTYBBNVYBCNUZBBNMbCBNXcBBNYdBCNKfBINZfBLNJkBBNLoBBNPYEDATZBDAOaBDAUaDCAPbBBAMcCCAVcCBAWdCBAMeBBAXeBDALfBDAYfBJALkBEAMoBDANpBBAQbDDDPcBDDTcCCDOdBCDVdBDDNeBDDQeFKHWeBNDMfBJDOfCIHVgBHHNhBFHXhBKDLiBCDNmBDDOnBEDPnBBHVnBEDPoCDDRoDDHUoBDDYoBDDNqBBD", "RKBCKQMBCKSMBBKNNDBKTNDBKXNCBKMOBBKUOEBKLQBDKZQBCKKSBCKaSBCKJTBDKbTBDKcVBCKIWBBKdWBEKHXBDKGaBDKeaBEKFdBEKffBCKgiBJKEmBFKRMBBENODBETOBBEYOBBEMPBDEUPDBEZSBBELTBBEKUBBEaUBCEJWBBEbWBBEIXBCEcXBBEHaBCEdaBCEGdBBEeeBCEFhBIEfhBCEfnBBESNBBFQOBBFPPBBFTPBBFXPCBFUQCBFMSBBFZTBBFLUBBFKVBBFaWBBFJXBBFbXBBFcYBBFIZBCFHcBBFdcBBFGeBBFegBBFflBCFGnBBFfoBBFFpBBFRNBBISOBBINPCBIQPBDINQBBIPQBBITQBCIWQBBIYQBDIURCBIVSBBIMTBCIZUBDILVBBIKWBBIaXBBIJYBCIcZBEIIbBBIHdBBIddBEIGfBIIehBBIfjBCIenBBIGoBBIfpBCIFqBBIROBCBSPBCBOQBCBXQBCBNRBDBPRBBBWRBBBQSBBBTSCCBVTBBBYTBEBMVBBBLWBBBKXBDBZXBCBaYCBBbZBEBJaBCBIcBCBcdBEBHeBDBdhBCBeiBFBHmBDBdmBDBeoBDBGpBCBRQBBLSRBBLOSCBLWSCBLPTCBLWTBBLNUBCLTUDBLUVCBLMWBBLLXBBLYXBCLZZCBLKaBCLaaBBLJcBCLadCBLIeBBLbeBDLHhBFLchBCLdjBDLclBELImBDLHpBCLdpBCLRRBBGSSBBGOTBBGXTBCGQUBBGWUBBGTVBBGNWBBGUWCBGMXBCGLYBBGYZBCGZaBBGabBCGKcBCGJeBBGaeBBGIfBEGbhBCGcjBCGblBBGJnBCGboBBGIpBCGcpBCGRSBBJSTBCJPUBBJQVBBJWVCBJTWBBJNXBBJUXBBJLZCBJYbBBJKeBBJahBBJbjBCJIlBBJbmBCJKoBDJJpBCJapCBJbqBBJRTBBMOUBBMSVBBMWWCBMVXBBMXXBBMNYBBMLaBCMZbBBMafBCMJhBCMaiBBMIjBCMJmBBMKnBBMaoBBMaqBBMRUBBCOVCBCQWBBCTXBBCUYBBCXYBECNZBCCMaBBCLcBDCYcCBCZdBCCJfBCCajBDCJlBBCanBBCLpBCCZqBBCRVBCNOWCBNSWBCNOXBBNWXBDNTYBBNVYBCNMbBBNXcBCNYdBBNKfBINZfBLNJjBCNamBBNLoBBNPXDEAOYBEASYBDATZCCAVaCEANbBCAUbBBAMcBDAWeDBALfBDAXfCCAYhBKALlBDAXnBDAMoBBAPbFBDOcDBDRcCPHTcCCDNdDBDQdBMHNeCBDPeBKHTeBLHUeCBDMfCBDOfBJHUfBJHVfCCDMgBCDNgBHHVhBGHWhCCDLiBDDMiBEHWjBBHXjBEDWkBHDMmBCDNnBEDVnBEDOoCDDUoBDDMpBCDQpBBDTpBCDQqBBHXqBBD"] }, "behind.max": { ox: -14.667, oy: -40, cw: 0.7521, ch: 0.7531, colors: ["#3fb0ee", "#3e9dfd", "#75e6fb", "#3e9dfd", "#3e9dfc", "#b1f9fb", "#effefd", "#278de7", "#3e9dfc", "#3694f6", "#3e9dfc", "#2d8df1", "#3b99fa", "#2a8cec"], alphas: [0.986, 0.075, 0.999, 0.032, 0.105, 1, 1, 0.864, 0.052, 0.313, 0.146, 0.467, 0.209, 0.659], frames: ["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"] }, "behind.medium": { ox: -13.333, oy: -20.667, cw: 0.7407, ch: 0.7619, colors: ["#fed84d", "#fed94d", "#fed84d", "#fed84d", "#fcd94d", "#fdd94d", "#fed94d", "#fdd94d", "#ffd84d", "#fed94d", "#fdd94d", "#fdd94d", "#ffd84d", "#fcd94d"], alphas: [0.386, 0.154, 0.327, 0.273, 0.039, 0.121, 0.227, 0.094, 0.461, 0.188, 0.07, 0.053, 0.541, 0.029], frames: ["PGBBNQHBBNVHBBNUIBBNWIBBNNJBBNZJBBNJKCBNaKBCNILBDNGOBBNcOBBNFUBCNGYBBNFZBBNOHCBERIDBELJCBEWJBBELKBBEbLBBEcMBCEHOCBEGPBBEcPBCEGRBBEeRBBEFSBCEdSBBEeUBBEeWBBEFXBBEdXBBEeYBBEFaBBEOIBBLQIBBLVIBBLRJEBLXKBBLZKBCLJLBBLbMBBLJNBBLbPBBLHQBCLdTBBLGUBBLeVBBLGXBBLHYBBLGZBCLeZBCLPIBBKOJBBKQJBBKMKCBKWKBBKYKBBKKLCBKJMBBKZMCBKbNBCKJOBBKHPBBKbQBBKdRBBKGSBCKcSBCKdUBDKGVBBKFWBBKHXBBKcXBBKdYBBKHZBBKPJBBHVJBBHOKBBHRKDBHMLBBHWLBBHKMBBHYMBBHKOBCHIPCBHaPBCHIQBCHcRBBHHSBBHHUBBHGWBBHcWBBHIXBCHdZBCHcaBBHUKCBFNLCBFXLCBFLMCBFKNBBFYNDBFaOBBFZQBBFJRBBFbRBDFHTBBFaTBBFIUBBFcUBCFHVBBFaWCBFJXBCFbXBBFcYBCFIZBBFaZCBFHaBBFbaBBFPKCBBRLDBBVLBBBOMBBBWMBBBLNBDBXNBBBZPBBBJQBBBaRBBBISBCBJUBBBbUBCBIVBCBHWBBBZWBBBKXBCBaXBCBbYBBBZZBBBaaBBBPLBBJULBBJNMBBJRMDBJVMBCJXMBBJMNBBJONBBJXOBBJZOBBJKQDBJYQBCJKRBBJZRBBJJSBCJaSBBJKUBBJaUBCJZVBBJJWDBJLXBBJYYCBJJZBBJIaBBJQLBBGPMBDGUMBBGNNBCGRNCBGWNBBGMOBCGVOBBGYOBBGLRBCGXRBBGKSBCGZSBCGLUBBGJVBBGYVBCGMWBCGZXBBGLYBDGXYBBGKZBCGMZBBGJaBBGQMBBDTNCBDOOBBDROCBDUOBCDWOBCDNPBCDXPCBDXQBBDMRBCDYSBDDLTBBDXTBBDZUBBDKVCBDXVBDDNWBBDWXBBDYXBBDMYCBDNZBBDWZBBDYZBBDMaBBDXaBBDZaBBDQNBCCTOBBCOPCBCSPBBCVPBBCWQBCCNRBCCXSBBCMTBDCXUBBCNVBBCWVBBCNXCBCOYBBCRYBBCVYCBCXZBBCNaBBCWaBBCYaBBCQPCCATPBCAOQCBASQBBAUQCBAORBBAVSCBANTBCAWTBCAOVBCAPWBEAVWCBARXBBAUXCBAQYBCASYDCAOZBCARZBBAVZBBAUaBBAPRHBIOSCBIUSBCIOTBCIVTBDIPUBCIQVBDIUVBCIRWDBISXCBIPaFBIVaBBIQSEDMPTBBMUUBBMRVDBM", "PGBBNVHCBNZJBBNJKBBNaKBBNILBCNcLBBNGOBBNcOBBNFUBBNEWBBNeXBBNFZBBNOHDBERIEBEWIBBELJDBEKKCBEbLBBEcMBBEINBBEHOBBEGPBBEcPBCEGRBBEeRBBEFSBCEeUBBEFVBBEeWBBEFXBBEdXBBEGYBBEeYBBEFaBBEOIBBLVIBBLRJBBLTJCBLWJBBLXKBBLZKBBLJLBBLZMBBLJNBBLcNBBLIOBBLbPBBLHQBCLdRBDLGUBBLeVBBLGXBBLGZBCLeZBCLPICBKOJBBKSJBBKVJBBKMKCBKWKBBKYKBBKKLBBKZLBBKJMBBKaMCBKbNBCKJOBBKHPBBKbQBBKGSBCKcTBBKdUBDKGVBBKFWBBKHXBDKcXBBKdYBBKPJCBHOKBBHSKCBHLLCBHKMBDHIPBDHaPBCHcRBCHHSBBHHUBBHGWBBHcWBBHIXBCHdZBCHRKBBFUKCBFOLBBFWLDBFLMCBFYMBCFZNCBFaOBBFJPCBFZQBBFJRBBFbRBDFHTBBFIUBBFcUBCFHVBCFbWBCFJXBCFcYBDFIZBBFHaBBFbaBBFPKCBBNLBBBRLDBBOMBBBWMBBBLNBDBJQBBBKRBBBaRBBBISBCBaTBBBJUBBBbUBCBIWDBBaWBCBKXBCBbYBCBZZCBBaaBBBPLBBJULCBJNMBBJSMCBJVMBCJXMBDJMNBBJZOBCJLQCBJYRCBJJSBCJaSBBJKUBBJIVBBJaVBBJLWBCJZWBBJYYDBJJZBCJIaBBJKaBBJQLBBGPMBDGRMBBGUMBBGNNCBGSNCBGWNBBGMOCBGVOBBGYOBBGMPBBGKQBBGYQBBGLRBBGXRBBGKSBCGZTBDGaUBBGJVBBGYVBCGMWBCGZXBBGLYBDGXYBBGKZBBGMZBCGZaBBGQMBBDRNBBDUNBCDOOBBDSOBBDWOBCDNPBCDXPCBDMRBCDLSBEDZSBBDXTBBDYUBBDKVBBDXVBDDNWBBDWXBBDYXBBDMYCBDNZBBDWZBBDYZBBDXaBBDQNBCCROBBCTOBBCOPCBCSPBBCUPCBCWQCBCNRBCCWRBBCXSCBCMTBDCYTBBCXUBBCNVBBCWVBBCNXCBCOYBBCRYBBCVYCBCXZBBCNaBBCWaBBCYaBBCQPCCATPBCAOQCBASQBBAUQCBAORBBAVSCBANTBCAWTBCAOVBCAPWBFAVWCBARXBBAUXCBAQYBDASYDCAOZBCARZBCAVZBCAUaBBAPRHBIOSCBIUSBBIOTBCIVTBDIPUBCIQVBDIUVBCIRWDBISXCBISaCBIQSEDMPTBBMUTBCMRVDBM", "PGBBNVHCBNXJBBNJKBBNILBBNaLDBNGPBBNeSBBNEWBBNFXBBNFZBBNOHBBEQHBBERIEBEWIBBELJBBENJBBEKKBBEaKBBEcMBBEINBBEGOBBEcOBCEGRBBEeRBBEFSBCEdTBBEeUBBEeXBCEGYBBEFaBBEPHBBLOIBBLVIBBLMJBBLUJBBLWJBBLLKBBLXKBBLZKBBLJLBDLcNBBLHOCBLbPBBLHQBBLcQBBLdRBBLGUBBLFVBBLeVBCLGXBBLdXBBLGZBBLeZBCLPICBKOJBBKRJDBKVJBBKMKBBKYKBBKKLBBKZLBCKaMCBKbNBBKJOBBKHPBBKbQBBKHRBBKGSBCKdSBBKcTBBKdUBBKFWBBKdWBBKHXBCKcXBBKdYBBKGaBBKPJCBHNKCBHTKBBHWKBBHLLCBHKMBDHbOBBHIQBCHaQBBHcRBCHHUBBHGVBCHdVBBHcWBBHIXBCHHZBBHdZBCHRKCBFUKCBFOLBBFWLDBFLMBBFYMBCFZNCBFIPDBFaPBBFJRBBFbRBBFHSBCFbTBBFIUBBFcUBCFHWBBFbWBCFJXBCFcYBDFHaBBFbaBBFPKCBBNLBBBSLCBBMMBBBOMBBBWMBBBLNBDBaOBBBJQBBBZQBBBaRBBBISBCBbSBBBaTBBBJUBBBbUBCBHVBBBIWDBBaWBCBKXBBBbYBCBIZBBBZZCBBaaBBBPLBCJRLBBJULCBJNMBBJSMCBJVMBBJXMBDJMNBBJYOCBJMPBBJZPBBJKRBBJYRCBJJSBCJZTBBJaUBCJIVBBJLWBCJZWBBJKYBBJYYDBJJZBCJIaBBJKaBBJQLBBGRMBBGUMBBGNNDBGSNCBGVNCBGMOBBGVOBBGKQDBGYQBBGLRBBGXRBBGKSBDGaSBBGZUBCGJVBBGMWBCGYWBBGZXBBGLYBDGXYBBGKZBBGMZBCGYZBBGZaBBGQMBBDRNBBDUNBBDNODBDSOBBDWOBCDNPBCDXPCBDMRBCDLSBEDZSBBDXTCBDYUBCDKVBBDXVBCDYXBBDMYCBDNZBBDWZBBDXaBBDQNBDCROBBCTOCBCOPCBCSPBBCUPCBCWQCBCNRBCCXSBBCMTBDCXUBBCNVBDCOXBCCWXCBCRYBBCVYCBCXZBBCNaBBCWaBBCYaBBCRPBBATPBCAOQDBASQBBAUQCBAORBBAWRBGAVSBBAYSBBANTBCAOVBCAPWBFAVWBCARXBBAUXBEAQYBDASYCCAOZBCARZBCAVZBCARQBCIPRCBISREBIOSCBIUSBBIOTBCIVTBDIPUBCIQVBDIUVBCIRWDBISXCBISaCBIQSEDMPTBBMUTBCMRVDBM", "PGCBNRHCBNUHDBNLICBNLJBBNXJBBNJKBBNILBCNcLBBNdNBBNGPBCNdQBBNFRBBNFUBBNEWBBNFXBDNfaBBNOHBBETICBENJBBEaKBCEcMBBEINBBEGOBBEcPBBEeRBCEFSBCEeUBBEeXBCEFaBBEPHCBLOIBBLRICBLVICBLMJBBLKKCBLXKDBLJLBDLaMBBLcNBCLHOBBLHQBBLcQBBLGRBBLdRBBLdTBBLGUBBLFVBCLeVBCLGXBDLdXBBLeZBCLPICBKOJBBKRJGBKMKBBKKLBBKZMBBKbMBBKIOCBKHPBBKbPBCKHRBBKGSBCKdSBBKcTBBKdUBBKHXBCKcXBBKdYBBKPJBBHNKCBHWKBBHLLCBHZLBBHKMBDHbNBCHIQBBHaQBBHcRBBHHUBBHGVBCHdVBCHIXBCHHZBBHdZBCHGaBBHQJBBFPKBBFRKFBFOLBBFWLDBFLMBBFYNDBFIPBBFaPBBFIRCBFbRBBFHSBCFcSBBFbTBBFIUBBFcUBDFHWCBFJXBCFbXBBFcYBDFQKBBBNLBBBSLCBBMMBBBWMBBBYMBBBLNBDBaOBBBJPCBBJQBBBZQBBBaRBBBISBCBbSBBBaTBBBbUBBBHVBBBJWBBBaWCBBKXBBBaXBBBbYBDBIZBBBHaBBBaaBBBPLBCJRLBBJULCBJNMCBJSMCBJXMBBJMNBBJXODBJMPBBJKRBBJZRBBJJSBDJZTBBJIVBBJbVBBJKWCBJZWBBJLXBBJKYBBJaYBCJZZBBJIaDBJQLBBGRMBBGUMCBGNNDBGSNCBGVNDBGMOBBGVOBBGZPBBGKQDBGYQBCGLRBBGKSBDGaSBBGYTBBGZUCCGJVBBGMWBCGYWBBGZXBCGLYBDGXYCBGJZCBGMZBBGYZBBGZaBBGQMBBDRNBBDUNBBDNODBDSOBBDWOBCDNPBCDXPCBDMRBBDXRBBDLSBEDZSBBDXTBBDYUBCDKVBBDXVBCDYXBBDMYCBDMaBBDQNBDCROBBCTOCBCOPCBCSPBBCUPCBCWQCBCNRBCCMSBECXSBBCXUBBCNVBDCOXBCCWXCBCRYBBCVYCBCNZBCCWZCCCYaBBCRPBBATPBCAOQDBASQBBAUQCBAORBBAWRBGAVSBBAYSBBANTBCAOVBCAPWBEAVWBCARXBBAUXBEAQYBCASYCBAOZBCARZBBATZBBAVZBBARQBCIPRCBISREBIOSCBIUSBCIOTBCIVTBDIPUBCIQVBDIUVBCIRWDBISXCBISZBCIPaDBITaBBIVaBBIQSEDMPTBBMUUBBMRVDBM", "PGBBNOHBBNTHCBNWHBBNLIDBNLJBBNJKBBNIMBBNHNBBNdNBBNGQBBNdQBBNFRBBNeRBBNeTBBNFUBBNEVBBNFXBCNfaBBNQGBBERHBBEOIBBESIBBEUIBBENJBBEXJBBEaKBCEcMBBEINBBEGOBBEcPBBEFSBCEeSBBEeUBBEeXBCEFZBBEPHCBLRIBBLTIBBLVICBLMJBBLOJBBLKKCBLXKDBLJLBCLaMCBLcNBCLHPBCLcQBBLGRBBLdRBBLdTBBLGUBBLeVBCLFWBBLGXBCLeZBBLFaBBLPICBKSJFBKMKBBKKLBBKZMBBKJNBBKHOCBKbPBBKHRBBKGSBCKdSBBKcTBBKdUBBKFVBBKdWBDKHXBCKGZBBKeaBBKPJBBHRJBBHNKCBHWKBBHLLBBHZLBBHKMBDHZNBBHbNBCHJOBBHIQBBHbQBBHcRBBHHTBCHGVBCHdVBBHHWBBHcXBBHdZBCHGaBBHQJBBFPKBBFSKEBFMLBBFOLBBFWLDBFLMBBFYNBBFaNBBFIPBBFaQBBFIRBBFbRBBFHSBBFcSBBFbTBBFcUBDFIWBDFbXBBFcYBCFHZBBFRKBBBNLBBBSLCBBMMBBBWMBBBYMBBBLNBDBaOBCBJPCBBJQBCBaRBBBISBDBaTBBBbUBBBHVBBBJWBDBbWBBBKXBBBaXBBBbYBBBHaBBBbaCBBQKBBJPLBCJULCBJNMCBJSMBBJXMBBJMNBBJXODBJMPBBJZQBCJKRBBJbSBBJJTBCJaUBBJIVBBJbVBBJKWCBJZWCBJLXBBJKYBBJaYBDJIZBCJZZBBJbZBBJJaBBJQLCBGTMDBGNNBBGPNBBGSNBBGVNDBGMOBBGZPBBGKQBBGMQBBGLRBBGYRBBGJSCBGaSBBGKTBCGYTCBGZUBCGJVBBGaVBBGMWBBGYWBBGZXBCGLYBDGXYCBGJZCBGYZBBGKaBBGZaBBGQMCBDONBBDRNBBDTNCBDNOBDDPOBBDSOBBDVOCBDXPCBDLQBBDYQBBDMRBBDXRBBDLSBEDZSBBDYUBCDKVBBDXWBBDMXBEDYXBBDNYBBDQNBDCOOBCCROBBCTOCBCPPBBCSPBBCUPDBCWQCBCNRBBCMSBECXSBECNVBDCOXBCCWXCBCVYCBCNZBBCWZCCCYaBBCRPBBATPBCAOQDBASQBBAUQCBAORBBAWRBGANSBDAYSBBAOVBCAPWBEAVWBCARXBDAUXBDAQYBCASYCBAOZBBATZBBAVZBBANaBBARQBCIPRCBISREBIOSCBIVSBEIOTBCIUTBBIPUBCIQVBDIUVBCIRWDBISXCBISZBBIOaEBITaDBIQSFBMPTFBMQUFBMRVDBMSaBBM", "PGBBNRGBBNOHBBNSHFBNNIBBNXIBBNKJCBNYJBBNJKBBNGNBBNdNBCNGQBBNdQBBNFRBBNeRBBNeTBBNEVBBNFXBCNfaBBNQGBBEMIBBEOIBBEXJBBEaKBBEIMBCEaMBBEcMBBEHNBBEGOBBEcPBBEFSBDEeUBBEeYBBEFZBBEPHDBLSIFBLMJDBLKKBBLYKCBLJLBCLaLBBLbMBBLcNBBLHPBCLcQBBLGRBBLdRBBLeSBBLdTBBLeVBDLFWBBLGXBCLeZBBLFaBBLPIBBKRIBBKSJFBKLKCBKXKBBKKLBBKJNBBKHOBBKcOBBKcRBBKGSBDKdUBBKFVBBKGWBBKdXBCKHYBBKGZBBKeaBBKQIBBHPJBBHRJBBHNKCBHWKBBHZLBDHKMBCHaNCBHIOCBHbOBDHIPBCHHRBBHdSBBHHTBBHcTBBHGVBBHdVBCHHWBCHcXBBHdZBCHQJBBFPKBBFSKEBFLLCBFXLCBFLMBBFKOBBFaQBBFIRBBFbRBBFHSBBFcSBBFbTBBFHUBBFcUBDFIWBDFbXBBFcYBCFHZBBFGaBBFRKBBBNLDBBSLBBBWLBCBMMBBBXMCBBLNBCBYNBCBaOBCBJPBDBaRBBBISBDBbUBBBHVBBBJWBDBbWBBBKXBBBaXBBBbYBBBHaBBBcaBBBQKBBJTLDBJNMDBJSMBBJMNBBJZOBBJKPDBJZQBCJKRBBJbSBBJJTBCJaTBCJIVBBJbVBBJKWBBJZWCBJLXBBJZXBBJaYBBJIZBCJbZBCJJaBBJaaBBJQLCBGTMDBGNNBBGPNBBGSNBBGWNCBGMOBBGXOBCGZPBBGKQBBGLRBBGJSBBGaSBBGKTBBGZTBCGJVCBGaVBBGLWCBGYWBBGKYBDGXYDBGJZBBGLZBBGYZDBGZaBBGQMCBDONBBDQNBBDTNDBDNOBDDPOBBDSOBBDVOCBDYPBDDLQCBDMRBBDXRBBDKSCBDZSBBDLTBBDYTBDDKUBBDLVBBDZVBBDXWBBDMXBEDYXBBDLYBBDNYBBDLaBBDRNBBCOOBCCQOBCCTOCBCPPBBCSPBBCUPDBCWQCBCNRBBCMSBECXSCBCXTBDCLUBBCNVBDCOXBBCWXCBCVYCBCNZBBCWZCBCWaBBCYaBBCROBCATPBCAOQDBASQBBAUQCBAORBBAWRBGANSBDAOWCBAVWBCAPXBDARXBDAUXBCAOYBCAQYBCASYCBATZBBAVZBBANaBBAXaBBARQBCIPRCBISREBIOSCBIVSBEIOTBDIUTBBIPUBCIQVBDIUVBCIRWDBISXCBISZBBIUZBCIOaEBITaBBIVaBBIQSFBMPTFBMQUFBMRVDBMSaBBM", "PGBBNRGBBNOHBBNSHFBNNIBBNXIBBNKJCBNYJBBNJKBBNbKBBNGNBENdNBCNFRBBNeRBBNEVBBNFXBBNfaBBNQGBBEMIBBEOIBBEXJBBEaKBBEIMBBEbMCBEHNBBEdQBBEFTBCEeTBCEFWBBEFYBCEeYBBEPHDBLSIFBLMJDBLKKBBLYKCBLJLBCLaMBBLINBBLcNBBLHPBCLcPBCLGRBBLdRBBLFSBBLeSBBLdTBBLeVBDLGXBCLeZBBLPIBBKRIBBKSJFBKLKCBKXKBBKKLBBKaLBBKJNBBKHOBBKcOBBKcRBBKGSBDKdUBBKFVBBKGWBBKdXBCKGZBBKFaBBKeaBBKQIBBHPJBBHOKBBHLLBBHZLBBHKMBCHZNDBHIOCBHIPBCHbPBCHHRBBHdSBBHHTBBHcTBBHdVBCHHWBDHcXBBHdZBCHQJCBFNKBBFPKBBFSKFBFMLBBFXLCBFLMBBFZMBBFKOBBFbOBBFJQBBFaQBBFIRBBFbRBBFHSBBFHUBBFcUBBFGVBBFIWBDFcWBBFbXBBFcYBCFHZBBFGaBBFRKBBBNLDBBSLBBBWLBBBMMBBBXMCBBLNBCBYNBCBaOBCBJPBBBJRBBBaRBBBISBCBcSBBBbTBCBHVBBBcVBBBJWBDBbWBBBaXBBBbYBBBHaBBBcaBBBQKBBJTLDBJNMBBJPMBBJSMBBJWMBBJMNBDJZOBBJKPCBJZQBCJKRBBJbSBBJJTBBJaTBCJIUBCJbVBBJKWBCJaWBBJZXBBJaYBBJIZBCJKZBBJbZBCJJaBBJaaBBJQLCBGOMBBGTMDBGNNBBGPNBBGSNBBGWNCBGXOBCGZPBBGKQBBGLRBBGJSBBGaSBBGKTBBGZTBCGJUBCGKVBBGaVBBGLWCBGYWCBGLXBEGKYBBGMYBBGYYCCGJZBBGaZBBGKaBBGZaBBGQMCBDONBBDQNBBDTNDBDNOBDDPOBBDSOCBDVOCBDYPBHDLQCBDMRBBDKSCBDZSBBDLTBBDKUBBDLVBBDZVBBDXWBBDMXBBDYXBBDNYBBDXYBBDMZBCDYaBBDRNBBCOOBCCQOBCCUOBBCPPBBCSPBBCVPCBCWQCBCNRBBCXRBFCMSBCCLUBBCMVCBCNXCBCWXCBCVYCBCNZBBCWZCBCWaBBCROBCATPCBAOQDBASQBBAUQCBAORBBAWRBGANSBDAMUBBANWDBAVWBCAPXBDARXBDAUXBCAOYBCAQYBCASYCBATZBBAVZBBANaBBAXaBBARQBCITQBCIPRCBISRBBIURCBIOSCBIVSBEIOTBDIPUBCIUVBCIQWEBIQXBBISXCBISZBBIUZBCIOaEBITaBBIVaBBIQSFDMPTBBMQVEBMSaBBM", "PGBBNTHEBNXIBBNKJCBNYJBBNJKBBNbKBCNGNBDNdNBBNFRBBNeRBBNEVBBNFYBBNfaBBNQGCBEPHBBESHBBEMIDBEXJBBEaKBBEJLBBEIMBBEbMCBEdOBBEGQBBEdQBBEFTBBEeTBCEFWBCEeYBBEFZBBEQHCBLSIFBLMJDBLKKBBLYKCBLJMBBLaMBBLHNCBLHPBCLcPBCLGRBBLdRBBLFSBBLeSBBLFUBBLeVBDLGXBCLeZBBLPIBBKSJFBKLKCBKXKBBKKLBBKaLBBKJNBBKcNBCKHOBBKcRBBKGSBCKdTBCKFVBBKGWBBKdXBCKFaBBKeaBBKQICBHPJBBHOKBBHLLBBHYLCBHKMBCHZNDBHIOBDHbQBBHHRBBHdSBBHHTBBHcTBCHGUBCHdVBCHHWBDHGZBBHdZBCHQJCBFNKBBFPKBBFSKFBFXLBBFLMBBFZMBBFJOCBFbOBCFJQBBFaQBBFIRBBFbRBBFHSBBFITBBFHUBBFIWBDFcWBEFbXBBFGaBBFMLEBBWLBBBMMBBBXMCBBLNBCBYODBBJPBBBJRBBBaRBBBISBBBcSBBBbTBCBHVBBBcVBBBJWBCBbWBBBaXBBBbYBCBHZBCBIaCBBcaBBBQKCBJSLEBJNMBBJPMBBJWMBBJMNBDJYNBBJKPCBJaPBBJKQBCJZRBBJbSBBJJTBBJaTBCJIUBCJJVBBJbVBBJKWBCJaWBBJZXBBJJYBCJaYBDJIZBBJKZBCJbaBBJQLCBGOMBBGSMEBGNNBBGPNBBGWNCBGXOBCGZPBCGLRBBGYRBBGJSBBGaSBBGKTBBGZTBCGJUBBGKVBBGaVBBGLWBFGYWCBGKYBBGMYBBGYYCCGZaBBGQMCBDONBBDQNBCDSNEBDNOBDDPOBBDSOCBDVOCBDYPBCDLQCBDMRBBDKSCBDYSCBDLTBBDYTBDDKUBBDLVCBDZVBBDMWBBDXWBBDYXBBDNYBBDXYBCDMZBCDYaBBDRNBBCOOBCCUOBBCQPBBCSPBBCVPCBCWQCBCNRBBCXRBFCMSBCCLUBBCNVBBCMXDBCWXCBCVYCBCNZBBCWZBCCXaBBCROBCAPPBCATPCBAOQBCAQQBBASQBBAUQCBAWRBGANSBDAMUBBANWDBAVWBCAQXBDAUXBDAOYCDARYDBARZBBATZBBAVZBCANaBBARQBCITQBCIPRCBISRBBIURCBIOSCBIVSBEIOTBDIPUBCIUVBCIQWEBIPXBBIRXDBISZBBIQaCBITaCBIQSFDMPTBBMQVEBMSaBBM", "PGBBNTHEBNXIBBNKJBBNYJBBNJKBBNbKBBNILBBNbMBBNGNBBNGPBBNdPBBNFRBBNeRBBNEVBBNFYBBNfaBBNQGCBEPHBBESHBBEMIDBELJBBEaKBBEJLBBEbLBBEIMBBEcMBBEdNBCEGQBBEdQBBEFTBBEeTBCEFWBCEeYBBEFZBBEQHBBLPIBBLSIFBLMJBBLOJBBLXJBBLKKBBLYKCBLJMBBLHNCBLHOBDLcQBBLGRBBLdRBBLFSBBLeSBBLFUBBLeVBDLGYBBLeZBBLRHBBKNJBBKPJBBKTJEBKLKBBKXKBBKKLBBKaLBDKJNBBKcNBDKcRBBKGTBBKdTBCKFVBBKGWBCKdXBCKFaBBKeaBBKQICBHSJBBHMKBBHOKBBHLLBBHYLCBHKMBCHZNBBHbNBBHIOBDHbQBBHHRBBHGSBBHdSBBHHTBBHGUBCHcUBBHdVBCHHWBDHcYBBHGZBBHdZBCHQJCBFNKBBFPKBBFSKFBFXLBBFLMBCFZMBBFJOCBFbOBCFJQBBFIRBBFbRBBFHSBBFcSBCFHVBBFIWBDFcWBCFcZBBFGaBBFQKBBBMLCBBPLBBBWLBBBMMBBBXMCBBLOBBBYODBBJPBBBaQBCBJRBBBISBCBbTBCBHUBBBIVBBBcVBBBJWBCBbWBEBaXBBBHZBCBIaCBBcaBBBRKBBJOLBBJSLEBJNMBBJPMBBJWMBBJMNBCJYNBBJaPBBJKQBCJZRBBJbSBBJJTBBJIUBBJaUBBJJVBBJbVBBJKWBCJaWBBJZXBBJJYBCJaYBDJIZBBJKZBCJbaBBJQLBCGOMBBGSMEBGNNBBGPNBBGWNCBGXOBCGKPDBGYPCBGZQBBGLRBBGYRBBGJSBBGaSBCGKTBBGZTBCGJUBBGKVCBGaVBBGLWBFGYWCBGKYBBGMYBCGYYCCGZaBBGRLBCDONBBDQNBCDSNEBDNOBDDSOCBDVOCBDLQCBDMRBBDKSCBDYSCBDLTBBDYTBDDKUBBDMVBCDZVBBDXWBBDYXBBDNYBBDXYBCDMaBBDYaBBDRNBBCOOCBCUOBBCOPBBCQPBBCSPBBCVPCBCWQBBCYQBBCNRBBCXRBFCMSBCCWSBBCLUBBCNVBBCMXDBCWXCBCVYCBCNZBBCWZBCCXaBBCROBCAPPBCATPCCAOQBCAQQBBASQBBAVQBBAXQBBAWRBBANSBDAWTBEAMUBBANWDBAQXBDAUXCBAOYCDARYEBARZBBATZDBANaBBAVaBBARQBCIPRCBISREBIOSCBIVSBFIOTBDIPUBCIQVBCIUVBCIRWDCIPXBBISZBCIQaCBITaCBIQSFDMPTBBMRVDBM", "SGBBNTHEBNKJBBNJKBBNbKBBNILBBNbMCBNGNBBNGPBBNdPBBNeRBBNEaBBNfaBBNQGCBEPHBBESHBBEMIDBEXIBBELJBBEYJBBEaKBBEJLBBEbLBBEIMBBEdNBCEGQBBEdQBBEFRBBEFTBBEeUBBEFWBDEeYBBEQHBBLPIBBLTIEBLMJBBLOJBBLXJBBLKKBBLYKCBLHNBDLcQBBLGRBBLdRBBLFSBBLeSBCLGTBBLFUBCLeVBDLGYBBLFZBBLeZBBLRHBBKQIBBKSIBBKNJBBKPJBBKTJEBKLKBBKXKBBKKLBCKaLBDKJMBCKINBBKbNCBKcOBCKHQBBKGSBBKdUBBKGWBCKdYBBKFaBBKeaBBKRIBBHSJBBHMKBBHLLBBHYLCBHKNBBHIOBDHbQBBHHRBBHcRBBHdSBCHHTBBHGUBCHcUBBHdVBDHHWBDHcYBBHGZBBHdZBCHQJCBFNKDBFTKEBFXLBBFLMBCFZMBDFJOCBFbOBCFJQBBFIRBBFbRBBFHSBBFcSBCFHVBBFcVBDFIWBCFGaBBFQKBBBSKBBBMLCBBPLBBBTLBBBWLBBBMMBBBXMCBBLOBBBYOBBBaOBBBJPBBBaQBCBJRBBBISBCBHUBBBbUBBBIVBBBJWBCBaXCBBIYBBBbYBBBHZBCBcZBCBIaCBBRKBBJOLBBJSLBBJULCBJPMBBJTMBBJWMBBJMNBCJYNBBJaPBBJKQBCJZRBBJbSBCJJTBBJIUBBJaUBBJJVBBJbVBCJKWBCJaWBBJZXBBJJYBCJaYBBJIZBBJKZBCJbZBCJQLBCGNMCBGSMBBGUMCBGNNBBGTNBBGWNCBGKPDBGXPDBGZQBBGLRBBGYRBBGJSBBGZSCBGKTBBGaTBBGJUBBGZUBBGKVCBGaVBBGLWBFGYWCBGYXBBGKYBBGMYBBGZYBDGYZBBGaZBCGRLBCDONDBDSNBBDUNCBDNOBDDQOBBDTOBBDWOCBDLQCBDMRBBDKSCBDYSBEDZTBBDKUBBDMVBCDZVBBDXWBBDNYBBDXYCBDMZBCDXZBBDYaBBDRNBBCOOCBCSOBCCUOCBCQPBBCTPBBCVPCBCWQBBCYQBBCXRBFCMSBDCLTBCCNVBBCMXDBCWXCBCVYCBCNZBBCXaBBCROBCAOPCBAUPBCAOQBCAQQBBASQCBAVQBBAXQBBANRBEAWRBGANWCBAQXBDAUXCBAOYCDARYEBARZBBATZEBANaBBAVaCBAPQBDIRQBCIQRBBISREBIOSBEIVSBFIPUBEIUVBCIQWEBIRXDBISZBCIQaCBITaCBIQSFDMPTBBMQVEBM", "RFBBNSGBBNNHBBNTHEBNKJBBNJKBBNbKBBNILBBNHMBBNGPBBNeRBBNEUBBNEaBBNfaBBNQGCBEPHBBEMIDBEXIBBELJBBEYJBBEZKCBEJLBBEbLBCEIMBBEdNBEEGQBBEFRBDEeUBBEFWBDEeYBBEQHBBLSHBBLPIBBLTIEBLMJBBLOJBBLXJBBLKKBBLYKBBLHNBDLbNCBLcQBBLGRBBLdRBBLeSBCLFVBBLeVBDLGYBBLFZBBLeZBBLRHBBKQIBBKSIBBKNJBBKPJBBKTJEBKLKBBKXKBBKKLBCKaLBDKJMBCKINBBKcOBCKIPBBKHQBBKGSBCKdSBBKFUBBKdUBCKGWBCKdXBCKFaBBKeaBBKRIBBHQJBBHSJBBHMKBBHLLBBHYLCBHIOBBHIQBBHbQBBHHRBBHcRBBHHTBBHdTBBHGUBCHcUBBHHWBDHdWBBHcYBBHdZBCHRJBBFNKDBFTKEBFXLBBFLMBCFZMBDFKNBBFJOBDFaOCBFbPBBFIRBBFbRBBFHSBBFcSBCFbUBBFHVBBFcVBDFIWBCFGZBCFHaBBFQKBBBSKBBBMLCBBPLBBBTLBBBWLBBBMMBBBXMCBBKOCBBaQBCBJRBBBISBCBbSBBBHUBBBIVBBBJXBBBbXBCBIYBBBHZBBBcZBCBIaBBBRKBBJOLBBJQLBBJSLBBJULCBJNMBBJPMBBJTMBBJWMBBJMNBCJXNCBJYOBCJaPBBJKQBBJZRBBJJTBBJbTBBJIUBBJaUBBJJVBCJbVBCJKWBCJZXCBJJYBDJaYBBJIZBBJKZBBJbZBCJOMBBGQMBBGSMBBGUMCBGNNBBGTNBBGWNBBGXOBCGKPDBGZPBBGKRCBGYRBBGJSBBGZSCBGKTBBGaTBBGJUBBGZUBBGKVCBGaVBCGLWBBGZWBBGYXBBGKYDBGZYBDGLZBBGaZBCGKaBBGRLBCDONDBDSNBBDUNCBDNOBDDQOBBDTOBBDWOBBDLQBBDZQBBDMRBBDKSBBDYSBDDLTBCDZTBBDKUBBDMVBCDZVBBDXWCBDLXBBDXXBDDNYBBDYYBDDMZBBDLaBBDRNBBCOOCBCSOBBCUOCBCQPBBCTPBBCVPCBCMQBBCWQDBCNRBBCXRBFCLSCBCWSBBCMTBCCNVBBCYVBBCMXDBCWXBCCMaBBCXaBBCROBCAOPCBASPBCAUPBCAOQBCAQQBBATQBBAVQBBAWRBBANSBDAWTBEANWCBAQXBDAUXCCAOYCCARYDBANZBCATZBBAVZCBAWaBBAPQBDIRQBCIQRBBISREBIOSBEIVSBFIPUBEIUVBCIQWEBIRXDBIRZCBIUZBCIOaDBITaBBIVaBBIQSFDMPTBBMQVEBMRaCBM", "QGBBNNHBBNPHBBNTHEBNMIBBNKJBBNZJBBNJKBBNaKBBNILBBNHMBBNGPBBNdQBBNeRBBNEUBBNFYBBNEaBBNfaBBNRGCBEOIBBEXIBBELJBBEYJBBEJLBBEbLBCEIMBBEdNBDEHOBBEGQBBEFRBDEeUBBEFWBCEeYBBEQHBBLSHBBLNIBBLPIBBLTIEBLMJBBLXJBBLKKBBLZKBBLHNBBLbNCBLHPBBLcQBBLdRBBLeSBCLFUBCLeVBDLeZBBLRHBBKQIBBKSIBBKNJDBKTJEBKLKBBKYKBBKKLBBKaLBBKJMBBKINBBKaNBBKcOBCKHQBBKGRBDKcRBBKdSBBKdUBCKGVBEKdYBBKFZBCKeaBBKRIBBHQJBBHSJBBHMKBBHXKBBHLLBBHYLCBHKMBBHaMBBHJNBBHIOBDHbQBBHHRBBHdTBBHGUBBHcUBBHHWBCHdWBCHcYBBHdZBCHRJBBFNKDBFTKEBFMLBBFXLBBFLMBCFZMBDFKNBBFJOBDFaOCBFbPBBFIRBBFbRBBFHSBCFcSBCFHVBBFcVBBFIXBBFcXBBFHYBBFGZBCFHaBBFQKBBBSKBBBPLBBBTLBBBWLBBBMMBBBXMCBBKOCBBaRBBBISBCBbSBBBHUBBBbUBBBIVBCBcWBBBJXBBBbXBCBIYBDBHZBBBJZBBBcZBCBRKBBJNLCBJQLBBJULCBJTMBBJWMBBJMNBCJXNCBJYOBCJKPBCJaPBCJJRBBJZRBBJaSBBJJTBBJbTBBJIUBBJaUBBJJVBCJbVBCJKWBCJZXCBJJYBBJaYBBJKZBBJbZBCJJaBBJSLBBGNMEBGUMCBGNNBBGQNBBGTNBBGWNBBGXOBCGLPCBGZPBBGLQBCGKRBDGJSBBGZSBBGaTBBGJUBBGZUBBGKVCBGaVBCGLWBBGZWBBGYXBCGKYDBGZYBDGLZBBGaZBCGKaBBGRLBCDSMBCDONCBDUNCBDNOBCDQOBBDTOBBDWOBBDXQBBDZQBBDMRBBDYRBCDLTBCDZTBBDKUBBDYUBDDMVBCDZVBBDXWBEDLXBBDNYBBDMZBBDYZBCDLaBBDRNBBCOOCBCSOBBCUOCBCOPBBCQPBBCTPBBCVPCBCMQCBCWQBBCYQBBCNRBBCXRBFCLSCBCWSBBCMTBCCYTBBCNVBBCMXDBCWXBCCMaBBCXaBBCROBCAPPBBASPBCAUPBCAOQBCAQQBBATQBBAVQBBAWRBBANSBDAWTBEANWCBAQXBDAUXCCAOYCCARYDBANZBCATZBBAVZCBAWaBBAPQBDIRQBCIQRBBISREBIOSBEIVSBFIUTBBIPUBEIUVBCIQWEBIRXDBIRZCBIUZBCIOaDBITaBBIVaBBIQSFBMPTFBMQUFBMQVEBMRaCBM", "QGBBNNHBBNPHBBNUHDBNLICBNKJBBNJKBBNaKBBNILBBNdNBBNGPBBNdQBBNeRBBNFYBBNEaBBNRGCBEQHBBETHBBENICBEVIBBEXIBBELJBBEYJBBEbLBBEHMCBEbNCBEHOBBEdOBCEGQBBEFRBDEeSBBEeUBCEFVBDEeYBBESHBBLPIBBLTICBLWIBBLMJBBLXJBBLKKBCLZKBBLJLBBLaLBBLbMBBLHNBBLHPBBLdRBBLeTBBLFUBBLeWBCLeZBBLRHBBKQIBBKSIBBKNJDBKTJEBKLKBBKYKBBKZLBBKJMBBKINBCKaNBBKcOBBKHQBBKcQBCKGRBDKdSBBKdUBCKGVBEKdYBBKFZBCKeaBBKRIBBHQJBBHMKBBHXKBBHLLBCHYLBBHKMBBHaMBBHJNBBHaOCBHIPBCHcPBBHHRBCHdTBBHGUBBHHVBDHdWBCHcYBBHdZBCHGaBBHRJCBFNKEBFTKEBFMLBBFXLBBFYMCBFKNBBFJOBDFZOBBFbPBDFIRBBFcSBBFHTBCFcUBCFIXBBFcXBBFHYBBFGZBBFHaBBFSKBBBNLBBBPLBBBTLBBBWLBBBMMBCBXMBBBLNBCBZNBBBKOBBBaRBBBISBCBbSBBBcTBBBbUBCBIVBCBcWBBBJXBBBbXBCBIYBDBHZBBBJZBBBcZBCBRKBBJOLBBJQLBBJULCBJTMBBJWMBBJXNCBJMOBBJYOBCJKPBCJZPCBJaQBBJJRBBJZRBBJaSBBJJTBBJbTBBJIUBBJaUBBJJVBCJKWBCJbWBBJZXCBJJYBBJaYBCJKZBBJbZBCJJaBBJRLCBGNMEBGUMCBGNNBBGQNBBGTNBBGWNBBGXOBCGLPCBGLQBCGKRBDGJSBBGZSBBGaTBBGJUBBGZUBBGKVCBGaVBCGLWBBGZWBBGYXBCGKYDBGZYBCGLZBBGKaBBGaaBBGRMCBDONCBDSNBBDUNCBDNOBCDQOBBDTOBBDWOBBDMQBCDXQDBDYRBGDXSBBDLTBCDZTBBDKUBBDMVBCDZVBBDXWBEDLXBBDNXBCDMZBBDYZBCDLaBBDZaBBDRNBCCOOCBCSOBBCUOCBCOPBCCQPBBCTPBBCVPCBCNQBCCWQBBCXRBBCLSCBCWSBBCMTBCCXTBDCNVBBCMXBBCWXBCCMaBBCXaBBCPPBBARPCBAUPBCAQQBBASQCBAVQBBAORBBAWRBBANSBDAWTBEANWCBAOXBEAQXBDAUXCDAPYBCARYDBANZBCASZCBAWZBCAVaBBAPQBDIRQBCIQRBBISREBIOSBEIVSBFIPUBEIUVBCIQWEBIRXDBIRZBBIPaCBISaDBIQSFDMPTBBMQVEBMRaBBM", "NHBBNPHBBNUHBBNWHBBNLICBNZJBBNaKBBNILBBNdNBBNGPBBNeRBBNFSBBNFYBBNEaBBNRGCBEQHBBETHBBENIDBEUIEBELJBBEYJBBEKKBBEbLBBEHMCBEHNBCEbNCBEdOBBEGQBBEdQBBEFRBBEeSBBEeUBCEFVBDEeYBBERHCBLQIBBLTIBBLMJBBLXJBBLZKBBLJLCBLaLBBLJMBBLbMBBLHPBBLdPBBLdRBBLGSBBLFTBCLeTBBLeWBCLeZBBLNJDBKTJEBKLKBBKXKCBKZLBBKaMBCKINBCKcOBBKHQBBKcQBCKGRBBKdSBBKGTBBKdUBCKGVBEKdYBBKFZBCKeaBBKRICBHQJBBHMKBBHLLBCHYLBBHKMBCHZMBBHJNBBHaOCBHIPBCHcPBBHHRBCHcSBBHdTBBHGUBBHHVBDHdWBCHcYBBHdZBCHGaCBHRJCBFNKEBFTKEBFMLBBFXLBBFYMBBFZNBCFJOBDFbPBDFIRBBFHTBCFcTBFFIXBBFHYBCFGZBBFIZBCFcZBBFRKBBBNLBBBPLCBBTLBBBWLBBBMMBCBXMBBBLNBCBYNBBBKOBBBaRBBBISBCBbSBBBbUBCBIVBCBJWBCBbXBCBIYBBBJZBBBcaBBBSKBBJOLBBJULCBJNMBBJQMBBJTMBBJWMBBJXNBBJMOBBJYOBCJKPBCJZPCBJaQBBJJRBDJZRBBJaSBBJbTBBJIUBBJaUBCJJVBBJKWBBJbWBBJZXCBJJYDBJaYBCJKZBBJbZBCJJaBBJRLCBGOMCBGUMCBGNNBCGQNBBGTNBBGWNBBGXOBCGLPCBGLQBBGKRBFGZSBBGaTBBGJUBBGZUBCGLVBCGaWBBGKXBBGYXBCGMYBBGZYBDGLZBCGKaBBGaaBBGRMCBDONCBDSNBBDUNCBDQOBBDTOBBDWOBBDNPBBDMQBCDXQDBDLRBEDYRBGDXSBBDZTBBDMVBCDXWBEDZWBBDLXBBDNXBCDMZBBDYZBCDRNBCCOOCBCSOBBCUOCBCOPBCCQPBBCTPBBCVPCBCNQBCCWQBBCXRBBCMSBDCWSBBCXTBDCNVBBCMXBBCWXBDCPYBBCNZBBCMaBBCXaBBCPPBCARPCCAUPBCAQQBBATQBBAVQBBAORBBAWRBBANSBDAWTBEANWCBAOXBEAQXBDAVXBEARYEBAPZBCASZDBANaBBAWaBBAPRHBIOSCBIVSBFIOTBDIPVBDIUVBDIQWEBIRXDBIRZBBIQaBBISaDBIQSFDMPTBCMQVEBMRaBBM", "TGBBNNHBBNPHBBNUHBBNLICBNZJBBNaKBBNILBBNcNBBNGPBBNFRBCNeRBBNEZBCNRGCBEQHBBETHBBENIDBEUIEBELJBBEYJBBEKKBBEbLBBEHMBDEbNBBEdOBBEGQBBEdQBBEeSBBEeUBCEFVBEEeYBBERHCBLQIBBLTIBBLMJBBLXJBBLLKBBLZKBBLJLCBLaLBBLIMCBLbMBBLHPBBLdPBBLdRBBLGSBBLFTBCLeTBBLeWBCLeZBCLRIBBKNJEBKTJEBKXKCBKZLBBKaMBBKINBCKaODBKHQBBKcQBCKGRBBKdSBBKGUBFKdUBCKdYBCKFZBCKGaBBKSIBBHMKBBHUKBBHLLBCHYLBBHKMBCHZMBBHJNBBHaNBBHIPBCHcPBBHHRBCHcSBBHGTBBHdTBBHHVBDHdWBCHcYBBHGZBBHHaBBHdaBBHRJCBFNKEBFTKBBFVKCBFMLBCFXLBBFYMBBFLNBBFZNBCFJOBDFbPBEFIRBCFHTBCFcTBFFIXBBFHYBCFbYBBFIZBCFcZBCFRKBBBNLBBBQLBBBTLCBBWLBBBXMBBBMNBBBYNBBBKOBBBZPCBBKQBBBJRBBBaRBBBITBEBbUBCBJWBCBaXCBBIYBBBaYBBBJZBCBbZBCBSKBBJOLCBJVLBBJNMBBJQMBBJTMBBJWMBBJXNBBJLOCBJYOBCJKPBBJaQBBJZRBBJJSBEJaSBBJbTBBJaUBCJKWBBJbWBBJZXBBJJYDBJKZBCJaZBCJRLCBGOMCBGUMCBGNNBCGQNBBGTNBBGWNBBGXOBDGLPCBGLQBBGKRBFGZSBBGaTBBGZUBCGLVBCGaWBBGKXBBGYXBCGMYBBGZYBDGLZBCGRMCBDONCBDRNBBDUNCBDQOBBDTOBBDWOBBDNPBBDMQBCDYQCBDLRBEDYRBGDXSBBDZTBBDMVBBDXWBFDZWBBDLXDBDNYBBDMZBBDYZBCDSNBCCOOCBCROBBCUOCBCOPBCCQPBBCTPBBCVPCBCNQBCCWQBBCXRBBCMSBDCWSBBCXTBDCMWBBCWWBECOYCBCNZCBCVZBBCMaCBCPPBCARPCCAUPBCAQQBBATQBBAVQBBAORBBAWRBBANSBFAWTBDAOWBCAVWBDAPXCBATXCDAQYDBAPZCBASZBBAOaCBAVaCBAPRHBIOSCBIVSBEIOTBDIPVBCIUVBCIQWEBIRXCBIRZBCIQaBBISaDBIQSFDMPTBCMQVEBM", "RGBBNTGBBNNHBBNPHCBNUHBBNLICBNYJBBNaKBBNGPBBNFRBCNeRBBNEZBCNSGBBETHBBENIDBEUIEBELJBBEKKBBEbLBBEHMBDEdOBBEGQBBEdQBBEeSBBEFUBFEeUBCEeYBCERHCBLQIBBLMJBBLVJBBLXJBBLLKBBLZKBBLJLCBLaLBBLIMCBLbMBCLHPBBLdPBBLGRBCLdRBCLFTBBLeTBBLeWBCLGXBBLFaBBLeaBBLRIDBKNJEBKUJBBKWJBBKMKBBKXKCBKLLBBKZLBBKaMBBKINBDKaODBKHQBBKcQBCKdTBDKGUBDKHXBBKGYBBKdYBCKFZBBKGaBBKRJBBHTJBBHUKBBHYLBBHKMCBHZMBBHJNBBHaNBBHcPBBHIQBBHHRBCHcSBBHGTBBHHVBCHcVBBHdWBCHcYBBHGZBBHHaBBHdaBBHSJBBFNKEBFTKBBFVKCBFMLBCFXLBBFYMBBFKNBBFZNBDFJOBDFbPBEFIRBCFHTBCFcTBCFIWBCFcWBCFHYBCFbYBBFIZBCFcZBCFRKBBBNLBBBQLBBBULBBBWLBBBXMBBBLNCBBYNBBBKOBCBaPBBBJRBBBaRBBBITBDBbTBFBJWBCBaXBCBIYBBBJZBCBbZBCBSKBBJOLCBJTLBCJVLBBJNMBBJQMBBJUMBBJWMBBJXNBBJLOCBJYOBCJKQBBJaQBBJJSBEJaSBBJaUBCJKWBBJZXBCJJYDBJKZBCJaZBCJRLCBGOMCBGRMBBGVMBBGNNBCGQNBBGTNBBGWNBBGXOBDGLPBDGYQBBGKRBFGZRBFGaTBBGLVBCGaWBBGKXBBGYXBDGMYBBGLZBCGZZBCGSMBBDONCBDRNBBDUNCBDQOBBDTOBBDWOBCDMPCBDMQBCDZQBBDYRBGDLSBDDXSBBDMVBBDXWBFDZWBBDLXDBDNYBBDMZBBDYaBBDSNBCCOOCBCROBBCUOCBCOPBCCQPBBCTPBBCVPBBCNQBCCWQBBCXRBBCMSBDCWSBBCXTBDCMWBBCWWBECOYCBCNZCBCVZBBCMaCBCPPBCARPCCAUPBCAQQBBATQBBAVQBCAORBBAWRBBANSBFAWTBDAOWBCAVWBDAPXCBATXCDAQYDBAPZCBASZBBAOaCBAVaCBAPRGBIOSCBIVSBEIOTBDIPVBCIUVBCIQWEBIRXCBIRZBCIQaBBISaDBIQSFDMPTBCMQVEBM", "RGBBNTGBBNNHBBNQHBBNUHBBNLJBBNYJBBNKKBBNaKBBNbLBBNHMBCNGPBBNFRBCNeRBCNEZBCNSGBBERHBBEMIEBEUIEBEJLBBEHOBBEdOBBEGQBBEdQBCEFTBGEeTBEEeYBCEFaBBESHCBLQIBBLMJBBLUJEBLLKBBLYKCBLaLBBLIMCBLbMBDLcOBBLHPBBLdPBBLGRBCLdSBBLGXBBLeXBBLeaBBLRIBBKTIBBKNJEBKMKBBKXKBBKKLCBKZLBBKaMBBKINBDKaOBBKHQBBKcRBBKGTBEKdTBEKHXBBKGYBBKdYBCKFZBBKGaBBKSIBBHRJBBHTJBBHUKCBHMLBBHYLBBHKMCBHZMBBHJNBCHaNBBHcPBCHIQBBHHRBCHbRBBHcSBBHHUBDHcVBBHdXBBHcYBBHGZCBHHaBBHdaBBHSJBBFNKEBFTKBBFWKBBFXLBBFMMBBFYMBBFKNBBFZNBDFJPBCFaPCBFbQBBFIRBCFbSBBFHTBBFcTBCFIWBCFcWBCFHYBBFbYBBFIZBCFcZBBFRKBBBNLBBBQLBBBULBBBWLBBBXMBBBLNCBBYNBBBKOBCBJRBBBaRBBBITBDBbTBFBJWBBBaXBCBIYDBBJZBCBbZBCBcaBBBSKBBJOLCBJRLBBJTLBBJVLBBJNMBBJQMBBJUMBBJWMBBJXNBBJLOCBJYOBCJKQBBJaQBBJJSBEJaSBEJKWBBJJXBBJZXBCJLYBBJKZBCJaZBCJSLBBGOMCBGRMBBGTMBCGVMBBGNNBCGQNBBGUNBBGWNBBGXOBDGLPBDGYQCBGKRBFGZRBEGYSBBGLVBCGZWCBGKXBBGYXBDGMYBBGLZBBGZZBCGSMBBDONCBDRNBBDVNBBDQOBBDTOBBDWOBCDMPCBDMQBCDYRBBDLSBDDXSBBDYTBEDMVBBDZVBBDXWBFDLXDBDNYBBDWYBBDMZBBDLaBBDYaBBDSNBCCOOCBCROBCCUOCBCOPBCCQPBBCTPBBCVPBBCNQBCCWQBBCXRBBCMSBDCXTBDCMWCBCWWBCCOYCBCNZCBCWZBBCMaCBCPPBCASPBCAUPBCAQQCBATQBBAVQBCAORBBAWRBFANSBEAOWBCAVWBFAPXCBAUXBDAQYEBAPZCBASZCBAOaBBAWaBBAPRGBIOSCCIVSBEIOUBCIPVBCIUVBCIQWEBIRXDBIRZBCIPaCBISaDBIQSFDMPUBBMQVEBM", "SGCBNNHBBNMIBBNVIDBNLJBBNYJBBNKKBBNaKBBNbLBBNHMBCNGPBBNFRBCNeSBBNFXBBNEZBBNRHBBENIEBEUIBBEZKBBEJLBBEbMBBEHOBCEcOCBEGQBBEdQBCEFTBEEeTBEEFYBBEeYBCEFaBBESHCBLRIBBLMJBBLPJBBLUJEBLLKBBLYKBBLaLBBLIMCBLINBBLbNBCLdPBBLHQBBLGRBCLdSBBLGXBBLeXBBLFZBBLeaBBLSICBKNJCBKQJCBKMKBBKXKBBKKLCBKZLBBKKMBBKaMBCKIOBCKcRBBKGTBEKdTBEKHXBBKdYBCKGZBCKSJCBHNKBBHQKBBHUKDBHMLBBHYLBBHLMBBHZMBBHJNBCHaOBBHcPBCHIQBBHHRBCHbRBBHcSBBHHUBDHcVBBHdXBBHGYBBHcYBBHHZBCHdaBBHOKCBFRKBBFTKBBFXLBBFMMBBFYMBBFKNCBFZNBDFJPBCFaPCBFIRBCFbSBBFHTBBFcTBCFIUBBFbVBBFIWBCFcWBCFHYBBFbYBBFIZBCFcZBBFSKBBBNLBBBQLBBBULDBBXMBBBMNBBBYNBBBKOBCBbQBBBJRBCBaRBBBITBBBbTBCBIVBBBJWBBBbWBCBaXBCBIYDBBJZBCBbZBBBcaBBBOLCBJRLBBJTLBCJNMBCJQMBBJUMBBJWMBBJXNBBJLOCBJYOBDJKQCBJaQBBJKRBBJaSBFJJTBDJKVBCJJXBBJZXBCJLYCBJKZBCJaZBCJbaBBJSLBBGOMCBGRMBBGVMBBGQNBBGTNCBGWNBBGNOBBGXOBDGLPBBGZQBHGLRBBGKSBDGYSBBGLVBCGKXBBGMXBBGYXBDGLZBBGZZBCGSMBBDONCBDRNBCDVNBBDOOBBDQOBBDTOBBDWOBCDMPCBDMQBCDYRBBDLSBDDXSBBDYTBEDMUBCDXWBEDLXBBDNXBCDWYBBDMZBBDLaBBDYaBBDSNBCCPOBBCUOCBCOPBCCQPCBCTPBBCVPBBCNQBCCWQBBCXRBBCMSBCCXTBDCMWDBCWWBCCOYCBCVYBBCNZCBCWZBBCMaCBCXaBBCPPBCASPBCAUPBCAQQCBATQBBAVQBCAORBBAWRBFANSBEAVWBCAOXDBASXDDAQYCBAPZCBAVZBCAOaBBAWaBBAPRGBIOSCCIVSBEIUTBBIOUBCIPVCCIUVBCIRWDBIRXBBIRZBBIPaCBISaDBIQSFBMQTECMPUBBMUUBBMRVDBMRaBBM", "SGCBNRHBBNUHBBNMIBBNVIDBNYJBBNKKBBNaKBBNILBBNbLBBNHNBBNdOBBNGQBBNFRBCNeSBBNeVBBNEZBBNNIEBEUIBBEMJBBELKBBEZKBBEJLBBEbMBBEHOBCEbOCBEdRBBEFTBEEeTBCEeWBEEGXBBEFaBBESHCBLRIBBLPJCBLUJEBLYKBBLaLBCLIMBCLbNBBLdPBCLHQBBLGRBCLdSBBLGUBCLdVBBLFYBCLdYBBLeaBBLSICBKNJCBKRJBBKMKBBKXKBBKKLCBKZLBBKJMCBKaNBBKIOBCKcPBBKcRBBKGTBBKdTBCKGWBBKdWBCKHXBBKGZBCKdZBBKSJCBHNKBBHQKBBHUKDBHMLBBHXLCBHLMBBHZMBBHJNBCHaOBCHbPBBHIQBBHcQBBHHRBGHbRBBHcSBCHcVBCHGYBBHcYBBHHZBCHdaBBHOKCBFRKBBFMMBBFYMBBFKNCBFZNBDFJPBCFIRBCFbSBBFIUBBFcUBBFbVBBFIWCBFIXBBFcXBBFHYBBFbYBBFIZBCFcZBCFSKCBBNLBBBQLCBBULDBBXMBBBMNBBBYNBCBKOBDBbQBBBJRBCBaRBCBITBBBbTBCBIVBBBaVBBBbWBCBaXBCBIYDBBJZBCBbZBBBOLCBJTLBBJNMBCJQMCBJUMBBJWMBBJXNBBJLOCBJLPBCJYPBCJZQCBJKRBBJZSBBJJTBDJaTBCJKVBCJaWBBJJXBBJZXBCJLYCBJKZBCJaZBCJbaBBJSLBBGOMCBGTMBCGVMBBGQNCBGUNBBGWNBBGNOBBGXOBDGLRBBGZRBBGKSBDGYSBBGZTBEGLVBBGKXDBGYXBDGLZBBGZZBCGSMBBDONCBDVNBBDOOBCDQOCBDTOCBDWOBCDMPCBDMQBCDYRBBDLSBDDXSBBDMTBDDYTBEDXUBBDLWBBDXWBEDNXBCDWYBBDMZBBDLaBBDYaBBDSNBCCPOBBCVOBCCQPCBCTPCBCNQCBCWQBCCNRBBCXRBBCMSBBCXTBBCNUBBCXVBBCMWDBCWWBCCOYCBCVYBBCNZCBCWZBBCMaCBCXaBBCPPBCASPBCAQQCBATQDBAORBBAVRBBANSBCAWSBEANVBBAVWBCAOXDBASXDDAQYCBAPZCBAVZBCAOaBBAWaBBAPRGBIOSCEIVSBEIQVBCIUVBCIPWBBIRWDBIRXBBIRZBCIPaCBISaDBIQSFDMRVDBM", "TGBBNUHBBNMIBBNVIDBNYJBBNJKCBNaKBBNILBBNbLBBNHNBBNcOBBNGQBBNFSBBNeSBBNFUBCNeVBBNSHBBENIFBEUIBBEMJBBEVJBBEXJBBELKBBEZKBBEJLBBEbMBBEHOBCEbOBBEdRBBEFTBBEeTBCEFWBBEeWBFEGXBBEFZBCETHBBLSIBBLNJBBLPJCBLUJBBLWJBBLMKBBLYKBBLaLBCLIMBDLbNBBLdPBCLHQBBLGRBELdSBBLdVBBLGWBBLFYBBLdYBBLGZBCLTIBBKOJBBKRJBBKXKBBKKLCBKZLBBKJMCBKaNBBKIPBBKbPCBKcRBBKdTBCKGVBBKHWBBKdWBCKGYBBKHZBBKdZBBKSJCBHNKBBHPKCBHUKDBHMLBBHXLCBHLMBBHZMBCHJNBDHaOBCHIQBBHcQBBHHRBFHbRBBHcSBFHHXBBHcYBCHHaBBHdaBBHOKBBFRKBBFMMBBFYMBBFKNCBFKOBBFZOBCFJQBBFIRBGFbSBBFbVBBFcXBBFHYDBFbYBBFIZBCFcaBBFSKCBBNLBCBQLCBBULDBBUMBBBXMBBBMNBBBYNBCBKPBCBbQBBBJRBCBaRBCBbTBCBJUBDBaVBBBbWBCBIXBBBaXBCBKYCBBJZCBBbZBBBJaBBBOLCBJTLBBJQMCBJVMCBJNNBBJXNBBJLOCBJLPBCJYPBCJZQCBJKRBCJZSBBJJTBBJaTBCJKVBCJaWBBJJXBBJYXCBJMYBBJZYBBJaZBCJKaBBJbaBBJSLBBGOMCBGTMBCGQNCBGUNBBGWNBBGNOBBGXOBDGMPBCGLRBCGZRBBGYSBBGKTBCGZTBEGLVBBGKXDBGXYCBGLZBBGYZCBGZaBBGSMBCDONCBDVNBBDOOBCDQOCBDTOCBDWOBCDNPBBDMRBFDYRBBDXSBBDLTBCDYTBEDXUBBDLWBBDXWBCDNXBCDWYBBDMZBBDXZBCDLaBBDYaBBDPOBBCSOBBCVOBCCQPCBCTPCBCNQCBCWQBCCNRBBCXRBBCXTBBCNUBBCXVBBCMWDBCWWBCCOYCBCUYCBCNZCBCVZCBCMaCBCPPBCASPBCAQQCBATQDBAORBBAVRBBANSBCAWSBEANVBBAVWBCAOXDBASXDBAQYECAPZBBAUZBBAOaBBAVaCBAPRGBIOSCEIUSCBIVTBDIQVBCIUVBCIPWBBIRWDBIRXBBIPaGBIQSEDMUTBCMRVDBM", "TGBBNUHBBNMIBBNPIBBNVIDBNYJBBNKKBBNaKBBNILCBNbLBCNHNBCNFSBDNeSBBNeVBCNFWBBNFZBCNeZBBNSHBBENICBEQICBEMJBBEVJDBELKBBEYKCBEIMBBEbOBBEHPBBEdPBBEGQBBEdRBBEeTBCEFVBBEeXBCEeaBBETHBBLSIBBLUIBBLNJBBLPJDBLMKBBLKLBBLaLBCLINBDLbNBBLcPBBLHQBBLdQBBLGRBHLdSBCLdVBCLFYBBLdYBCLGZBCLTIBBKOJBBKSJBBKUJBBKVKBBKXKBBKLLCBKZLBBKJMCBKJNBBKaNBBKaPCBKIQBBKHRBBKcRBBKdUBBKHWBBKdXBBKGYBBKHZBBKdaBBKTJBBHNKBBHQKCBHUKBBHWKBBHXLCBHLMBBHZMBCHJOBCHaOBBHcQBBHbRBBHHSBEHcSBCHcVBCHIWBBHHXBCHbYCBHIZBBHcZBBHHaBBHOKCBFSKBBFNLBBFULCBFMMBBFYMBBFKNCBFKOBCFZOBCFJQBBFbQBBFIRBFFbSBCFcUBBFbVBCFcXBBFIYCBFaYBBFJZBBFIaBBFcaBBFTKBBBQLCBBWLBBBNMBBBUMBBBXMBBBMNBBBYNBCBKQBBBZQCBBJRBCBaRBCBbUBBBJVBCBaVBBBIXBBBbXBBBKYCBBKZBBBbZBCBJaBBBOLCBJSLCBJQMCBJVMCBJNNBBJUNBBJXNBBJLOCBJLPBCJYPBCJKRBCJZSBBJJTBCJaTBCJKVBCJZVBBJaWBCJJXBBJYXCBJMYBBJZYBDJaZBCJKaBBJOMCBGSMCBGQNCBGWNBBGNOBBGXOBDGMPBCGLRBFGZRBBGYSBBGKTBCGZTBCGZWBBGKXDBGXXBCGYYBDGLZBBGONCBDSNCBDVNBBDOOBCDQOCBDTOCBDWOBCDNPBBDMRBFDXRCBDXSBBDYTBEDXUBBDLWBBDXWBBDNXBCDWYBBDMZBCDXZBCDLaBBDPOBCCSOBBCVOBCCQPCBCTPCBCNQCBCWQBCCNRBBCXTBBCNUBBCXVBBCMWDBCWWBCCVXBDCOYCBCSYBBCUYBBCNZCBCWZBCCNaBBCSPBCAPQDBATQDBAORBBAVRBBANSBCAWSBEANVCBAVWBBAOXDBASXDBAQYCCATYBCAPZBCASZBBAUZBCAOaBBAVaBBAPRGBIOSCDIUSCBIVTBDIPVCCIUVBCIRWDBIRXBBIQaEBIQSEDMUTBCMRVDBM", "SHBBNPICBNXIBBNMJBBNYJBBNKKCBNaKBBNILCBNbLBCNHNBCNFSBFNeSBCNeVBCNFZBCNeZBBNTHCBENICBERIBBEVJDBEYKCBEIMBBEbNBBEHPBBEdPBBEGQBCEdRBBEeUBBEeXBCEGZBBEeaBBESIBBLUIBBLNJBBLPJDBLMKBBLKLBBLaLBBLINBDLbOBCLcPBBLHQBBLdQBBLGSBGLdSBCLdVBCLFYBBLdYBCLGaBBLTIBBKOJBBKSJBBKUJBBKVKBBKXKBBKLLCBKZLBBKJMCBKaMBCKJNBBKaPBBKIQBBKHRBCKcRBBKdUBBKHWBBKdXBBKGYBBKHZBBKdaBBKTJBBHNKBBHQKCBHUKBBHWKBBHXLCBHLMBBHZMBCHJOBDHaOBBHcQBBHbRBBHcSBIHHTBDHIWBBHHXBCHIYBCHbYBBHHaBBHOKCBFSKBBFNLBBFULCBFMMBBFXMCBFKNCBFKOBDFZOBCFbQBBFIRBFFbSBFFJYCBFaYBBFJZBBFbZBBFIaBBFcaBBFTKBBBQLCBBWLBBBNMBBBUMBBBMNBBBYNBCBYQDBBJRBGBaRBCBaVBBBIXBBBaXCBBLYBBBZYBBBKZBBBJaBBBbaBBBOLCBJSLCBJQMCBJVMCBJNNBBJUNBBJXNBBJLOCBJLPBCJYPBBJKRBDJZSBBJaTBCJKVBBJZVBBJaWBBJJXBBJLXCBJYXCBJMYBBJaZBCJKaBBJZaBBJOMCBGSMCBGONBBGQNCBGVNCBGNOBBGWOCBGMPBCGXPBCGLRBFGZRBBGYSBBGZTBCGKUBBGYVBBGKWBCGZWBBGXXBDGYYBDGLZBBGZZBBGPNBBDSNCBDOOBCDQOCBDTOCBDNPBBDWPBBDMRBFDXRCBDXSBFDYTBCDLWBBDYWBBDNXBDDWYBBDMZBCDLaBBDXaBBDPOBCCSOBBCVOBCCQPCBCTPCBCNQCBCWQBCCNRBBCNTBCCMWDBCWWBCCVXBDCOYCBCSYBBCUYBBCOZBBCWZBCCNaBBCSPBCAPQDBATQDBAORBBAVRBBANSBBAWSBEANVCBAVWBBAOXDBASXDBAQYCCATYBCAPZBCASZBCAUZBCAOaBBAVaBBAPRGBIOSCDIUSCBIVTBDIPVCCIUVBCIRWDBIRXBBIQaCBITaBBIQSEDMUTBCMRVDBM", "PICBNYJBBNKKCBNZKCBNILBCNbLBCNHOBBNdPBBNdRBBNeSBCNFTBDNeVBCNFXBBNeZBBNTHCBENICBERICBEVJDBEYKBBEJLBBEbNBBEHPBBEcPBBEGQBCEeUBBEGWBBEeXBCEFYBBEGZBBEFaBBEeaBBETICBLNJBBLPJDBLMKBBLKLBBLaLBBLINBDLbOBCLHQBBLdQBBLGSBELdSBCLdVBFLGXBBLGaBBLOJBBKSJBBKUJBBKVKDBKLLCBKYLCBKJMCBKaMBEKJNBBKIQBBKHRBDKcRBBKdUBBKcVBBKHWBBKGYCBKHZBBKdaBBKTJBBHNKBBHQKCBHUKBBHXLBBHLMBBHZMBBHJOBDHcQBBHcSBDHHUBCHIWBBHcWBEHIYCBHbYBBHIZBBHHaBBHOKCBFSKBBFNLBBFVLBBFMMBBFXMCBFKNCBFZNBEFKOBDFaQCBFIRBFFbRBGFHXBBFKYBBFaYBBFJZBBFbZBBFIaBBFcaBBFTKBBBQLCBBULBCBWLBBBNMBBBVMBBBMNBBBYNBEBLOBBBJRBGBaRBCBKVBBBaVBCBIXBBBbXBBBLYBBBZYBBBKZBBBJaBBBbaBBBOLCBJSLCBJQMCBJWMBCJNNBBJUNBBJXNBBJMOBBJLPBCJKRBDJZSBBJaTBCJZVBBJJXEBJYXDBJMYBBJaZBCJZaBBJOMCBGSMCBGONBCGQNCBGVNBBGNOBBGUOBBGWOCBGMPBCGXPBCGLRBFGZRBBGYSBBGZTBCGKUBBGYVBBGKWBBGZWBBGXXBDGYYBDGLZBBGZZBBGKaBBGPNBBDSNCBDQOCBDTOBBDNPCBDWPBBDMRBGDXRCBDXSBFDYTBCDLWBBDNWBEDYWBBDOYBBDWYBBDMZBCDLaBBDXaBBDPOBDCSOBBCVOBCCRPBBCTPCBCNQCBCWQBCCNRBBCNTBCCWWBCCPXBCCVXBDCSYBBCUYBBCOZBBCWZBCCNaBBCQPBCASPBCARQBBATQDBAORBBAVRBBANSBBAWSBEANVCBAOWBCAVWBBAQXFBAQYCCATYBCAPZBCASZBBAUZBCAOaBBAVaBBAPRGBIOSCDIUSCBIVTBDIUUBDIPVCCIRWDBIQaEBIQSEDMUTBBMRVDBM", "THBBNPIDBNVIBBNWJBBNYJBBNKKBBNZKCBNILBCNbLBCNcPCBNeQBBNdRBBNeSBCNFTBDNeVBBNFXBBNeXBBNeZBBNUHBBENICBESIBBEVJBBEXJBBELKCBEYKBBEJLCBEINBBEbNBBEHPBBEbPBBEGQBDEeUBBEGWBBEFYBBEeYBBEFaBBEeaBBETICBLNJBBLPJEBLaLBBLJMBBLIOBCLbOBBLHQBBLdQBBLdSBCLGTBDLdVBDLGYBDLdZBBLOJBBKUJBBKNKBBKVKDBKLLCBKYLCBKKMBBKaMBEKJNBDKIQBBKHRBCKcRBCKdUBBKcVBBKHWBBKGXBBKHYBCKdYBBKdaBBKTJBBHQKDBHXLBBHLMBBHZMBBHKNBBHZOBBHJQBBHbQCBHIRBCHHTBDHcTBCHcWBEHIYCBHbYBBHIZBBHHaBBHOKCBFUKBBFNLBCFVLBBFMMBBFXMCBFLNBBFZNBBFKOBDFZPBCFaQBBFbRBHFaSBBFITBEFJVBBFHXBBFKYBBFaYBBFJZBBFbZBBFIaBBFcaBBFTKBBBQLDBBULBCBWLBBBVMBBBMNBBBYNBEBLOBBBJRBDBaRBBBKVBBBaVBDBJWBBBIXBBBLXBCBZYBBBKZBBBJaBBBbaBBBOLCBJTLBBJOMBBJQMCBJWMBCJNNBBJUNBBJXNBBJMOBBJLPBCJKRBEJYSCBJaTBCJJUBBJZUBCJJXCBJMXBBJYXCBJaZBCJZaBBJPMBBGSMCBGONBCGQNCBGVNBBGNOBBGUOBBGWOCBGMPBCGXPBCGLRBFGYRCBGZTBBGYUBCGKWBBGZWBBGXXBDGMYBBGYYBDGLZBBGZZBBGKaBBGPNBBDSNCBDQOCBDTOBBDVOBBDNPCBDWPBBDNQBBDMRBGDXRBGDYTBBDLWBBDNWBEDYWBBDOYBBDWYBBDMZBCDLaBBDXaBBDPOBDCSOBBCRPBBCTPDBCOQBBCVQCBCNRBECWRBBCWTBBCWWBCCPXBCCVXBDCSYBBCUYBBCOZBBCWZBCCNaBBCQPBCASPBCARQBBATQCBAORBBAVRBBAWSBBAWUBCANVCBAOWBCAVWBBAQXFBAQYCCATYBCAPZBBASZBBAUZBBAOaBBAVaBBAPRGBIOSCDIVSBEIUUBDIPVCCIRWDBIPaGBIQSFCMQUEBMRVDBM", "OHBBNTHBBNQIDBNWJBBNYJBBNKKBBNZKCBNILBCNbLBBNHPBBNcPBBNGRBBNFTBDNeTBBNeVBBNeXBBNUHBBENIDBEVIBCEXJBBELKCBEJLCBEbMBCEINBCEbPBBEGQBBEdRBBEGSBBEeUBBEGWBBEdWBBEFXBCEeYBDEFaBBETICBLNJBBLPJEBLYKBCLaLBBLJMBBLbOBBLIPBBLdQBBLHRBBLdSBELGTBDLdXBDLGYBDLOJBBKTJCBKNKBBKVKDBKLLBBKZLBBKaMBDKJNBDKHQBBKcQBDKHSBBKHVBCKcVBCKGXBBKHYCBKHZBBKdaBBKQKDBHMLCBHXLBCHKMCBHZMBBHKNBBHZOBBHaPBCHIQCBHbQBBHIRBCHbSBBHHTBCHcTBCHIVBBHcXBDHJYBBHbYBBHIZBBHHaBBHOKCBFTKCBFRLBBFVLCBFMMCBFYMBBFLNBBFZNBBFKOBDFZPBCFbRBBFJSBBFaSBBFITBCFbTBFFJVBBFIWBBFHXBBFKYBBFaYBBFJZBBFbZBBFIaBBFcaBBFQLBBBSLBBBULBBBVMBBBMNBBBXNCBBLOBBBYPBCBLQBBBJRBBBaRBBBZSBBBJTBCBKVBBBaVBDBIXEBBLYBBBZYBBBJaBBBbaBBBOLCBJTLBBJOMBBJQMDBJUMBCJWMBCJNNBBJMOBBJYOBBJLPBBJKRBEJYSBBJaTBCJZVBDJJWBBJMXBBJYXBCJKZBBJaZBBJPMBBGTMBBGONBCGQNDBGVNBBGNOBBGUOBBGWOCBGMPBCGXPBCGLRBFGYRCBGZTBCGYUBCGKWBBGXXBDGMYBBGLZBBGYZCCGKaBBGaaBBGPNBBDTNBCDROCBDVOBBDNPCBDRPBBDWPBBDMRBGDXRBGDYTBBDLWBBDNWBEDYWBBDOYBBDWYBBDMZBCDLaBBDXaBBDPOCBCPPBCCSPEBCNQCBCVQCBCNRBECWRBBCWTBBCWWBCCPXBCCVXBDCRYCBCUYBBCOZBBCWZBBCNaBBCQPBCARQEBAORBBAVRBBAWSBBAWUBCANVCBAOWBCAVWBBAQXFBAQYBCATYBCAPZBBARZCBAUZBBAOaBBAVaCBAPRGBIOSCDIUSCBIVTBDIUUBDIPVCCIRWDBIPaGBIQSEDMUTBBMRVDBM", "OHBBNUHCBNNIBBNQIDBNWJBBNYJBBNKKBBNZKBBNbLBBNIMBBNbNBBNcOBBNHPBBNeQBBNGRBBNFTBDNeTBDNeXBBNFYBBNFaBBNOICBETIBBEVIBBEXJBBELKCBEJLCBEbMBBEINBCEbOBBEGQBBEdRBCEGSBBEGWBBEdWBBEFXBBEeYBDEUIBBLNJBBLQJDBLVJBBLYKBCLaLBBLJMBBLIPBBLbPBBLdQBBLHRBBLGTBDLdTBDLdXBBLGYCBLGZBCLdZBCLOJCBKTJCBKNKBBKVKDBKLLBBKZLBBKaMBDKJNBDKHQBBKbQCBKcRBCKHSBBKHVBBKcVBCKIYBBKdYBBKHZBBKcZBBKQKDBHMLCBHXLBCHKMCBHYMCBHKNBBHaPBCHIQCBHIRBCHbSBBHHTBCHcTBCHIVBBHHWBBHGXBBHcXBCHJYBBHIZBBHHaBBHcaBBHOKCBFTKCBFVLCBFMMCBFLNBBFZNBEFKOBDFbRBBFaSBBFITBCFbTBHFJVBBFIWBBFHXBBFKYBBFaYBBFJZBBFIaBBFOLBBBQLDBBULBBBRMBBBVMBBBMNBBBXNCBBLOBBBYPBCBLQBBBJRBEBaRBBBKSBBBZSBBBaVBDBIXEBBLYBBBZYBBBaZBBBJaBBBbaBBBPLBBJTLBBJOMBCJQMBBJSMBBJUMBCJWMBBJNNBBJVNBBJMOBBJYOBBJLPBBJKRBBJLSBBJKTBDJZTCBJaUBBJZVBDJJWBBJMXBBJYYBBJKZBBJaaBBJPMBBGTMBBGQNDBGWNBCGNOCBGUOBBGXOBDGMPBCGLRBBGYRCBGYSBBGLTBDGYUCBGYVBBGKWBBGXXCBGMYBBGXYBCGYZCCGKaBBGPNBCDTNBBDROCBDVOBBDNPCBDWPBBDNQBBDMRBEDXRBGDYTBBDLWDBDYWBBDNXBDDOYBBDWYBBDLZCCDXaBBDQOBBCTOBCCPPBCCRPCBCUPCBCOQBBCVQCBCNRBDCWRBBCWTBBCMVBBCWWBCCPXBCCVXBCCRYCBCUYBBCOZBBCWZBCCNaBBCQPBCARQEBAORBBAVRBBAWSBBANUBCAWUBCAOVBDAVWBBAQXFBAQYBCATYBCAPZBBARZCBAUZCBAOaBBAVaBBAPRGBIOSCDIUSCEIPVCCIRWEBIPaGBIQSEDMRVDBM", "OHBBNUHCBNNIBBNQIDBNXJCBNKKBBNZKBBNbLBBNcOBBNGRBBNFTBDNeTBDNeXBBNFYBBNFaBBNOICBETIBBEVIBBENJBBEMKBBEJLBBEIMBDEbMBDEHPBBEGQBBEdQBDEGSBBEGVBBEdWBBEGYBCEeYBDEUIBBLQJDBLVJBBLLKBBLWKBBLYKBCLKLBBLZLCBLJMBBLIPBBLbPBBLcQBBLHRBBLcSBBLGTBCLdTBDLGWBBLFXBBLdXBBLHYBBLdZBCLGaBBLOJCBKTJCBKNKBBKVKBBKXKBBKLLBBKaMBDKJNBDKHQBBKbQBBKcRBBKHSBBKHVBBKcWBBKIYBBKdYBBKHZBCKcZBBKQKDBHMLCBHKMCBHXMDBHKNBBHaPBCHIQBDHbSBBHHTBCHcTBDHIVBBHHWBBHGXBBHcXBCHJYBBHIZBBHbZBBHcaBBHOKCBFTKCBFVLDBFMMCBFLNBBFZNBEFKOBDFJQBBFbRBBFJSBBFaSBBFITBCFbTBGFJVBBFHXBBFJXCBFKYBBFaYBBFJZBBFIaBBFOLBBBQLDBBULBBBVMBBBMNBBBXNCBBLOBDBYQBBBJRBBBaRBBBZSBBBJTBCBaTBBBaVBDBIWBCBLXBCBZYBBBaZBBBJaBBBbaBBBPLBBJTLBBJOMBCJQMDBJUMBCJWMBBJNNBBJVNBBJMOBBJYOBCJMQBBJKRBFJLSBBJZTBDJaUBBJJWBBJMXBBJZXBBJYYBBJKZBBJaaBBJPMBBGTMBBGRNCBGWNBCGNOCBGUOBBGXOBBGMPBBGXQBBGLRBBGYRCBGMSBBGYSBGGLUBDGKWBBGMWBBGZWBBGXXBEGMYBBGLZBCGYZCCGKaBBGMaBBGPNCBDTNBBDPOBCDROCBDVOBBDNPCBDUPBBDWPCBDNQBBDMRBBDXRBGDLTCBDMUBBDNWBFDOYBBDWYBCDMZBBDQOBBCTOBCCRPCBCVPBCCOQCBCWQBCCNRBDCMVBBCWWBCCOXCBCVXBDCPYBBCRYCBCUYBCCOZBBCWaBBCQPBCARQEBAORBBAVRBBAWSBEANUBCAOVBCAVVBCAPWBBAUWBCAQXEBAQYBCATYBCAPZBCARZCCAOaBBAUaCBAPRGBIOSCDIUSCBIVTBCIUUBCIPVCBIQWEBIQaBBITaBBIQSEDMUTBBMRVDBM", "OHBBNUHCBNNIBBNQIEBNWJBBNYJBBNKKBBNZKBBNbLBBNcOBBNGPBBNGRBBNFTBBNeTBBNeVBBNeXBBNFaBBNPIBBENJBBEJLBBEIMBDEbNBCEHPBBEGQBBEdQBDEGSBBEFUBBEeUBBEGVBBEdWBBEGYBCEeYBDEOIBBLUICBLQJEBLLKCBLWKBBLYKBBLKLBBLZLCBLJMBBLbMBBLIPBBLbPBCLcQBBLHRBBLcSBBLGTBCLdTBDLGWBBLFXBBLdXBBLHYBBLdZBCLGaBBLOJCBKUJCBKNKBBKXKBBKLLBBKYLBBKaMBBKJNBDKaOBCKHQBBKHSBBKHVBBKcWBBKIYBBKdYBBKHZBCKcZBCKQKDBHVKBBHMLCBHKMCBHYMCBHKNBBHaNBBHKPBBHIQBDHaQBBHcRBBHbSBBHHTBCHcTBDHIVBBHHWBBHbWBBHGXBBHcXBCHJYBBHIZBBHbZBBHOKCBFTKCBFRLCBFVLDBFMMBBFXMBCFZNBEFKOBBFJQCBFJRBBFbRBBFaSBBFITBCFbTBDFHXEBFbXBCFKYBBFaYBCFJZBBFIaBBFbaBBFOLBCBQLBBBNMBBBVMBBBLNCBBYNBBBLOBDBYQBBBaRBBBJSBBBZSBBBJUBCBaVBDBIWBBBLXBCBZYBBBPLBBJTLCBJRMCBJUMBBJWMBBJNNCBJVNBBJMOBBJYOBCJMQBBJKRBCJZRBBJLSBBJJTBBJZTCBJKUBCJaUBBJJWBBJZWBCJMXBBJYYBBJKZBBJJaBBJaaBBJPMCBGTMBBGRNCBGUNBCGWNBCGNOCBGXOBBGMPBBGXQBCGLRBBGYRBDGMSBBGKTBBGLUBBGZUBCGYVBDGKWDBGXXBEGMYBDGLZBCGYZCCGKaBBGPNCBDTNBBDPOBCDROCBDVOBBDNPCBDUPBBDWPCBDNQBBDMRBBDXSBFDLTCBDMUBBDYUBBDLVBBDNWBFDOYBBDWYBCDQOBBCTOBCCRPCBCVPBCCOQCBCWQBCCNRBDCMVBBCWWBCCOXCBCVXBDCPYBBCRYEBCOZBBCRZBBCUZBBCWaBBCQPBCARQEBAORBBAVRBBAWSBEANUBCAOVBCAPWBBAVWBBAQXFBAQYBDAPZBCASZCBAOaBBARaCBAUaCBAPRGBIOSCDIUSCEIPVCBIQWFBITaBBIQSEDMRVDBM", "OHCBNUHCBNNIBBNQIEBNWJBBNYJBBNKKBBNZKBBNINBBNcOBCNdQBBNGRBBNdSBBNFTBBNeTBBNFWBBNGYBBNFaBBNNJBBEJLBBEZLBBEbLBBEIMBBEIOBBEbOBBEGPCBEGQBBEcQBBEFUBBEeUBCEGVBBEdWBBEeYBDEGZBBEOICBLUICBLQJEBLLKDBLWKBBLKLCBLaLBBLJMBBLbMBCLIPBBLbPBCLHRBBLdRBBLGSBDLcSBBLdTBCLFXBBLdXBBLHYBBLGaBBLdaBBLOJCBKUJCBKXKCBKYLBCKKMBBKaMBBKJNBDKaOBCKHQBBKHSBBKHVBBKdVBBKGWBBKcWBBKIYBBKdYBCKHZBCKcaBBKQKEBHVKBBHMLCBHLMBBHZMBBHKNBBHaNBBHKPBBHaQBBHIRBBHcRBBHbSBBHHTBCHcTBDHIVBBHbWBBHGXCBHcXBDHJYBBHIZBBHbZBBHOKCBFUKBBFSLBBFVLDBFMMBBFXMBCFLNBBFZNBBFKOBBFZPBCFIQCBFJRBBFbRBBFISBDFaSBBFbTBBFbVBBFHWBBFaWBBFIXDBFbXBCFKYBBFaYBCFJZBBFIaBBFbaBBFOLBCBQLCBBTLBBBNMBBBVMBBBMNBBBYNBBBLOBDBZOBBBKQBBBYQBBBaRBBBJSBBBaTBBBJUBCBbUBBBaVBBBLXBBBaXBBBZYBBBPLBBJULBBJRMCBJWMBBJNNCBJVNBBJMOBBJYOBCJMQBBJKRBCJZRBDJJTBBJKUBBJaUBBJIWBBJZWBBJMXBBJLYBBJYYBBJKZBBJZZBBJJaBBJaaBBJPMCBGTMCBGRNCBGUNBCGWNBCGNOCBGXOBBGMPBBGXQBCGLRBCGYRBDGMSBBGKTBBGLUBBGZUBCGKVBCGYVBDGJWBBGLWCBGXXBEGZXBBGMYBDGLZBCGKaBBGYaCBGPNCBDTNBBDPOBCDROCBDVOBBDNPBCDUPBBDWPCBDMRBBDLTBBDXTBEDMUBBDYUBBDLVBBDNWBFDWXBDDOYBBDYZBBDQOBBCTOBCCOPBCCRPCBCVPBCCPQBBCWQBCCNRBCCXSBBCMTBBCMVCBCWWBBCOXCBCVXBCCPYBBCRYBCCTYCBCOZBBCUZBBCWaBBCQPBCARQEBAORBBAVRBCAWSBEANTBCAOVBCAPWBBAVWBBARXEBAQYBDASYBDAPZBCATZBBAVZBCAOaBBARaBBAUaBBAPRGBIOSCDIUSBFIVTBDIPVCBIQWEBIQXBBITaBBIQSEDMRVDBM", "OHCBNVHBBNNIBBNRIDBNWJBBNYJBBNKKBBNcMBBNINBBNcPBBNGQBCNeRBBNFSBCNdSBBNeTBBNeWBBNGYBBNQIBBEUIBBENJBBEZKBCEJLBBEbLBBEIMBBEIOBBEbOBBEGPBBEcQBBEFUBBEeUBCEGVBBEFWBBEdWBCEeYBBEFaBBEeaBBEOICBLVIBBLQJEBLLKDBLWKBBLaLBBLJMBBLbMBCLHPCBLbPBCLHRBBLdRBBLGSBBLcSBBLdTBBLGUBBLFXBBLHYBBLGZBCLeZBBLdaBBLOJCBKUJCBKXKCBKKLCBKKMBBKYMBBKaMBBKJNBDKaPBBKHQBBKGTBBKdUBCKHVBBKcWBBKGXBBKIYBBKdYBCKHZBBKRKDBHVKBBHMLBBHYLBBHLMBBHZMBBHKNBDHaNBCHaQBBHIRBBHcRBBHHSBDHbSBBHcTBDHGWBBHbWBBHHXDBHcXBEHJYBBHIZBBHbZBBHHaBBHOKDBFUKBBFNLBBFVLDBFMMBBFXNBBFZNBBFZPBCFIQBBFJRBBFbRBBFISBEFaSBBFbTBBFbVBBFHWBBFaWBBFKXBCFbXBCFaZBBFbaBBFOLBCBRLDBBNMBBBVMBBBXMBBBLNCBBYNBBBLOBDBZOBBBJQCBBYQBBBaRBBBJSBBBaTBBBJUBCBbUBBBaVBBBLXBBBaXBCBZYBBBJZBBBIaBBBPLCBJULBBJRMCBJWMBBJNNCBJVNBBJMQBBJKRBCJZRBDJJTBBJKUBBJaUBBJIWCBJZWBBJMXBBJLYBBJYYBBJZZBBJJaBBJaaBBJPMCBGTMCBGPNBBGRNCBGUNBCGWNBCGMODBGXOCBGMPBBGYPBBGXQBCGLRBCGYRBDGMSBBGKTBBGLUBBGKVBCGYVCBGLWCBGYWBCGXXBCGZXBBGMYBDGKZCCGXaCBGQNBBDTNBBDPOBCDROCBDVOBBDNPBBDUPBBDWPCBDMRBBDLTBBDXTBBDMUBBDYUCBDLVBBDXVBBDNWBEDWXBDDOYBBDXZCBDZaBBDQOBBCTOBCCOPBCCRPCBCVPBBCNQBDCPQBBCWQBCCXSBBCMTBBCXUBBCMVCBCWVBCCXWBBCOXCBCPYBBCRYBCCUYCBCOZBBCUZBBCNaBBCWaBBCQPBCARQFBAORBBAVRBBAWSBDANTBCAOVBCAPWBBAVWBCARXEBAQYBCASYCCAPZBBAVZBCAOaBBARaBBAUaBBAPRGBIOSCDIUSCEIPVCBIQWFBIQXBBIPaCBISaCBIQSEDMRVDBM", "VHBBNNIBBNRIBBNTIBBNWIBBNLJBBNYJBBNKKBBNILBDNcMBCNcPBBNGQBCNeRBBNFSBBNdSBBNeTBBNeWBBNGYBBNFZBBNOHCBEQIBBESIBBEUIBBENJBBEWJBBEZKBCEJLBBEaLCBEIOBBEGPBBEcQBBEFTBCEeUBCEGVBBEdXBBEeYBBEFaBBEOICBLVIBBLRJDBLLKBBLWKBBLJMBBLbMBBLbOBDLHPBBLHRBBLdRBBLGSBBLcSBBLdTBBLGUBBLFWBCLdWBBLHYBBLGZBCLeZBCLOJBBKQJBBKUJCBKMKCBKXKCBKKLCBKKMBBKYMBBKJNBDKbNBBKIPBBKaPBBKHQBBKIRBBKGTBBKdUBCKcWBCKGXBBKdYBBKHZBBKdaBBKPJBBHOKBBHRKDBHMLBBHYLBBHZMCBHaNBCHKOBCHaQBBHcRBBHHSBEHbSBBHcTBDHGWBBHbWBBHHXDBHIYBBHcYBBHdZBBHHaBBHcaBBHQKBBFUKCBFNLCBFWLCBFLMCBFKNBBFXNDBFZPBCFIQBBFJRBBFbRBBFISBBFbTBBFIUBCFaWBBFKXBBFbXBEFJYBBFIZBBFaZBBFcZBBFPKBBBRLDBBVLBCBNMCBBWMCBBLNCBBLOBDBZOBBBJQCBBaRBDBJSBBBITBBBJUBBBbUBCBaVBBBHWBBBLXBBBaXBCBKYBBBZYBBBJZBBBIaBBBPLCBJULBBJRMCBJNNCBJVNBBJXOBBJMQBBJYQBBJKRBCJZRBDJJTBBJKUBBJaUBBJJVBCJZVBCJIWBBJKWCBJMXBBJLYBBJYYBBJZZBBJaaBBJPMCBGTMCBGPNBBGRNCBGWNBBGMOCBGVOBBGYOBCGMPBBGLRBCGXRCBGMSBBGKTBBGYTBBGLUBBGKVBBGYVBCGMWBBGZXBBGMYBCGXYBBGKZBCGJaBBGLaBBGQNBBDTNCBDOOCBDROCBDUOBCDWOBCDNPBCDPPBBDXPBCDMRBBDYSBBDLTBBDXTBBDMUBBDYUBBDLVBBDXVBBDNWBBDWXDBDNYCBDWYBCDLZBBDNZBBDXZCCDMaBBDZaBBDQOBBCTOBBCOPBCCRPCBCVPBBCWQBCCNRBCCXSBBCMTBBCXUBBCZUBBCMVCBCWVBCCXWBBCNXDBCRYBBCVYBBCNaBBCWaBBCQPBCATPBCAPQBBARQCBAUQCBAORBBAWSBDANTBCAOVBCAPWBBAVWBCARXEBAPYCCASYDCAOZBCARZBBAVZBBAUaBBAPRHBIOSCBIUSCEIOTBCIPUBCIQVBDIRWEBIPaFBIVaBBIQSEDMPTBBMRVDBM", "VHBBNRIBBNTICBNWIBBNMJCBNZJBBNJKCBNILBDNHOBBNGRBBNeRBBNFSBBNdSBBNeTBBNGYBBNFZBBNOHCBESIBBELJBBEWJBBEJLBBEZLDBEcMBCEIOBBEGPBBEcPBCEFTBCEeUBDEdXBBEeYBBEFaBBEOIBBLQIBBLVIBBLRJDBLLKBBLWKBBLZKBBLbMBBLJNBCLbOBDLHQBCLdRBBLGSBBLdTBBLGUBCLFWBCLdWBBLGXBBLHYBBLGZBCLeZBCLPIBBKOJBBKQJBBKUJCBKMKCBKXKCBKKLCBKJMBBKZMCBKbNBBKHPCBKIRBBKcSBBKGTBBKHUBBKdUBCKcWBCKHXBBKdYBBKHZBBKPJBBHOKBBHRKDBHMLBBHYLBCHKMBBHaNBBHKOBCHJPBBHaPBCHcRBBHHSBCHbSBBHcTBBHHVBBHGWBBHbWBBHIXCBHIYBBHdZBCHHaBBHcaBBHQKBBFUKCBFNLCBFWLCBFLMCBFKNBBFYNCBFaOBBFIQBBFZQBBFJRBBFbRBBFISBBFbTBBFIUBBFcUBCFaWBBFKXBBFbXBBFJYBBFcYBCFIZBBFaZCBFbaBBFPKBBBRLDBBVLBCBNMCBBWMBBBLNBDBXNBBBZPBBBJQBBBaRBDBITBBBJUBBBbUBCBIVBBBHWBBBLXBBBaXBCBKYBBBbYBBBIaBBBPLCBJULBBJRMDBJXMBBJMNDBJVNBBJXOBBJZOBBJKQDBJYQBBJKRBCJZRBBJJSBCJKUBBJaUBCJJVBCJZVBCJIWBBJKWCBJMXBBJLYBBJYYCBJJZBBJZZBBJaaBBJPMBDGUMBBGRNCBGWNBBGMOCBGVOBBGYOBCGMPBBGLRBCGXRCBGZSBCGKTBBGLUBBGYVBCGMWBBGZXBBGXYBBGKZDBGJaDBGQMBBDTNCBDOOBBDROCBDUOBCDWOBCDNPBBDPPBBDXPBCDMRBCDYSBCDLTBBDXTBBDMUBBDKVCBDXVBDDNWBBDWXBDDYXBBDMYCBDNZBBDYZBCDMaBBDXaBBDZaBBDQNBCCTOBBCOPBBCRPCBCVPBBCNQBDCWQBCCXSBBCMTBBCXUDBCMVCBCWVBCCNXCBCOYBBCRYBBCVYBBCXZBBCNaBBCWaBBCQPBCATPBCAOQCBARQCBAUQCBAORBBAVSCBANTBCAWTBCAOVBCAPWBEAVWBCARXEBAQYBCASYDCAOZBCARZBBAVZBBAUaBBAPRHBIOSCBIUSBCIOTBCIVTBDIPUBCIQVBDIUVBCIRWDBIPaFBIVaBBIQSEDMPTBBMUUBBMRVDBM"] }, "behind.ultra": { ox: -16.667, oy: -44, cw: 0.7576, ch: 0.7444, colors: ["#fd254a", "#fb2a4e", "#f6345b", "#fd2549", "#f92d53", "#fc274b", "#fd264a", "#fcecf8", "#f895c1", "#fd254a", "#f43b65", "#f34c7b", "#fb284c", "#fc264a"], alphas: [0.076, 0.332, 0.605, 0.041, 0.447, 0.202, 0.163, 0.995, 0.983, 0.107, 0.797, 0.976, 0.256, 0.134], frames: ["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"] }, "behind.xhigh": { ox: -14.667, oy: -36, cw: 0.7521, ch: 0.7483, colors: ["#fdcc3d", "#f9c434", "#f2bb23", "#fcc838", "#fdcb3d", "#fdfb8a", "#fefdf0", "#f0bc1f", "#fdf257", "#f6be28", "#fdcc3e", "#fdca3c", "#fefdbc", "#f6d12d"], alphas: [0.032, 0.289, 0.631, 0.184, 0.08, 1, 1, 0.832, 0.998, 0.44, 0.052, 0.119, 1, 0.975], frames: ["SKBCARMBBATMBBAOODCAUODCAZOBCANPBCAXPCCAaPBCAPQBBAMRBDALTBCAbUBBAKVBBAJWBDAcWBCAdXBCAeYBCAIZBDAfaBDAHcBDAGeBDAgeBCAFhBHAgjBCAhlBDAEpBBAhqBEAFrBDASMBBKRNBCKTNBCKOQBCKQQBCKUQDBKZQBCKNRBCKPRBCKVREBKaRBDKWSCBKMUBBKLVBCKbVBDKKWBCKcYBCKJZBDKdZBCKeaBCKIcBEKfdBDKHfBDKggBDKGhBGKfkBBKglBDKFoBDKhoBCKGrBDKgrBDKFuBCKhuBCKSNBBERPBEETPBBEURBDEOSBCEQSBDEVSBDEYSCBENTBBEPTBBEWTDBEWUCBEaUBCEMVBEELXBCEaXBDEKYBEEbYBDEcaBCEdbBBEJcBEEecBFEIgBCEfgBEEHiBBEflBCEHmBBEGnBEEgoBDEfrBDEHsBCEGuBCEguBCESOBCLTQBCLRTBBLZTBCLNUDBLUUBDLYUBCLNVBELPVCBLVVDCLaWBBLLZCCLaaBCLbbBCLKcBFLccCBLddBFLJgBCLehBGLIiBBLHjBDLHnBFLfnBELesBCLHuBCLfuBCLSQBBDTSBBDOVBDDZVBBDPWCCDYWBCDUXECDQYBBDNZBCDWZBBDLbCBDacBBDbdCBDceBCDKhBCDJiBCDIjBGDdkBEDenBCDeqBCDIrBFDdrBEDJsBCDeuBCDSRBBBTTBCBRUBBBZWBHBPYBBBYYBBBQZBBBUZCBBXZBBBVaCBBNbBCBLcBBBadBCBLeBFBbeBBBcgBCBdiBCBKjBBBJlBDBclBCBIpBCBepBBBcsBEBKtBDBJuBCBdvBBBSSBBJTVBBJOYBBJPZBBJUaBBJVbCBJMcBBJLdBBJZdBCJafCBJciBBJLjBBJJkBBJcnBBJJoBBJdoBBJdqBBJJrBBJcrBBJKsBBJLvBBJSTBBCRVBCCTWBDCOZBBCYZBBCQaBBCXaBBCNdBBCZfBBCckBBCKmBCCLtBCCbtBDCSUBDHRXBDHTZBBHOaCBHYaBDHObBBHUbBBHXbBBHOdBBHMgBDHbgBBHbiBBHcjBBHKkBCHcoBBHJpBCHdpBBHcqBBHKrBBHbsBBHSXBENRaBCNTaBCNPbCCNOcBBNUcEBNMdBDNYdBDNNeCCNZgCBNahCBNMjBBNbjBJNLkBBNLnBBNKoBDNcpBBNLrBCNMtBDNSbBDIRcBCITcBCIPdCCIUdEBIVeDBIPfBBIXfBBINgCBIYgBBINhBDIZhBBIaiBGIMkBJILlBCILoBDIaqBGINsBEIOtBDIYtCCIPuBBIZvBBIReEBFQfCBFSfDCMVfCBFPgCBFRgBCMVgBCMWgCBFOhCBFQhBDMShDMGWhBCMXhCBFOiBCFPiBCMRiBKGViBLGXiBLMYiCCFWjBKGNkBIFOkBHMPkCGGYkBIMZkBJFaoBCFPqBCMQqBBGOrBCFQrBCMPsBCFRsBCMYsBBFQtBDFStFBMXtBDFRuECFVuBBMWuBCFPvBBFVvBBFYvBBF", "SKBCARMBBATMBBANOBCAQOBCAUODBAaOBCAOPCCAVPFBAXQCBAMRBCALTBCAbTBCAKUBCAcVBCAJWBDAdWBDAeYBCAIZBDAfaBEAHcBDAGeBDAgeBHAFhBHAhlBKAEpBBAFrBDASMBBKRNBEKTNBCKUPBCKNQBCKQQBCKVQCCKZQCBKORCBKXRCCKaRBBKWSBBKMTBBKLVBCKbVBDKKWBCKcXBDKJZBCKdZBBKeaBEKIcBDKfeBEKHfBCKGhBGKfjBCKglBDKFoBDKgrBDKGsBCKFuBCKhvBBKSNBCETPBBERRBCEURBDEZRBCENSECEVSBDEaSBCEWTDCEMUBFEQUBBELXBCEKYBDEaYCBEbZBBEcaCCEJbBFEddBDEeeBDEIfBDEHhBCEfiBBEflBDEHmBBEGnBFEgoBDEfrBDEHsBBEGuBCEguBCESPBBLTQBBLRTBBLZTBBLNUDBLUUBCLaUBELNVBCLPVCBLVVECLQWBBLLZCBLaZBDLMaBBLbaBCLKbBGLccCBLJgBCLdgBBLehBHLIiBBLHjBDLHnBFLfoBDLerBDLHtCBLHuBCLfuBCLSQBBDTRBCDZUBDDOVBCDPWBDDUWBCDNXBBDQXBCDVXEBDVYDBDWZBBDLaBCDMbBBDacCBDbdCBDceBBDKhBCDdhBIDJiBBDIjBGDeoBDDIrBCDdrBFDJsBDDIuBCDeuBCDSRBBBTTBCBOXBBBZXBBBNYBEBUYBCBQZBBBVZBCBXZBBBWaBBBLdBFBadBBBbeBBBcfBDBJjCBBJlBDBclBDBIpBCBJrBBBcsBEBKtBDBJvBBBSSBBJRUBCJTVBCJOYBBJYYCBJPZBBJZZBEJUaBBJWbBBJLcBBJNcBBJaeBBJLiBBJciBBJJkBBJckBBJJoBBJdpBCJKsBBJLtBDJSTBBCRWBDCTXBBCYZBBCQaBBCXaBBCVbBBCMcBBCZdBCCLjBBCcjBBCKnBBCcoBBCJqBBCcrBBCbtBDCSUBDHTYBCHOZBDHRZBBHPaBBHYaBBHQbBBHUbBBHXbBBHNdBBHZfDBHMgBDHbgBDHKkBDHbmBCHKoBBHJpBBHcpBCHKrBBHLsBBHbsBBHSXBENRaBCNTaBBNPbBCNYbBDNOcBENQcBBNVcDBNMdBDNNeBBNZgCBNahBBNMjBBNbjBDNLkBBNboBENKpCCNLrBBNMsBENatBDNNuBCNSbCDIRcBDIUcBCIPdCCIVdDBIWeDBINfBFIPfBBIXfCBIOgBBIYgBCIZhBDIaiBGIMkBIILlBEINrBDIarBCIOsBEIZsBEIPtBCIYuBCISeEBFQfCBFSfDCMVfCBFPgCBFRgBCMVgBCMWgCBFOhCBFQhBCMShBBMThCMGWhBDMXhBCFOiBBFPiBCMRiCKGViBLGYiBDFOjBIMQjBIGXjBEMNkBHFPkBGGWkBIGZkBIFYlBHMXnBEGaoBDFPqBCMOrBBFQrBCMXrBCMPsBBFRsBBMSsBBGWsBBMYsBCFQtCDFStEBMWtCDFSuECFPvBBF", "SMBBARNBCANOBCAQOBCAUODBAaOBCAOPCCAVPFBAMQBCAXQCBAbRBDALTBCAKUBCAcVBCAJWBDAdWBCAIYBEAeYBBAfaBFAHcBDAGeBCAgeBHAFgBJAhlBEAFrBDAhrBEASNCCKRPBCKUPBCKNQBCKQQBDKVQCCKZQCCKORCCKXRCCKMSBBKWSBBKbUBEKLVBCKKWBCKcXBCKdYBCKJZBCKeZBGKIcBDKHfBCKffBGKGgBCKGjBGKglBEKFpBCKhpBCKgrBDKGsBCKFuBCKhvBBKSPCCERRBCEURBDENSBCEVSBDEZSCBEMTBEEOTDBEWTDCEPUCBELXBCEKYBDEbYBCEcZBCEdaBGEJbBFEIfBCEefBEEHhBBEGiBBEekBBEHlBDEflBDEGpBDEgpBCEfsBCEGuBCEguBCESRCCLRTBBLZTCCLNUCBLUUBCLNVBBLPVCCLVVEBLaVBCLVWDBLMXBDLQXBBLWXBBLLZBBLaZBCLbaBCLKbBFLcbBCLJgBCLdgBBLIhBBLHiBDLejBBLelBELHoBILfoBELerBELIsBCLfuBCLSTCBDRUBCDTUBBDOVBCDZVBCDNWBBDUWBCDYWBCDPXBCDVXBCDXXBCDaXBCDQYBBDWYBBDLaCCDabBCDbcBBDcdBBDKgBDDchCBDIiCBDdiBGDIjBJDepBCDJsBDDdsBEDIuBCDevBBDSUBBBTVBBBRWBCBNXCBBUYBCBPZCBBVZDBBNaBBBQaBBBVaCBBLcBGBadCBBceBDBciBDBJjBBBJlBEBcmBCBdoBBBJrBBBdrBBBKsBEBctBDBJvBBBTWBCJZXBBJNYCBJYYBBJNZBBJNbBCJWbBBJMcBBJaeBBJLiBBJKjBBJJkBBJclBBJKmBCJJpBCJdqBBJKrBBJcsBBJLtBCJSVBCCRYBCCTYBBCZYBHCOZBBCPaBBCUaBBCXaBBCQbBBCVbBBCbeBBCMhBCCKoBBCcoBBCdpBBCcrBBCLvBBCbvBBCSXBCHTZBBHYZBBHOaBBHRaBBHMdCBHMeBDHZfBBHbfBFHLjBBHKkBCHbmBBHKpBCHcqBBHLsBBHbtBCHSZBDNTaBBNYaBENObCCNRbBCNUbBCNXbBCNQcBBNVcCBNOdBCNNeBCNafBCNZgBBNMjBBNLkBINbkBCNbnBGNcpBBNMsBENasBCNTbBDIScBDIPdDCIUdEBIVeEBIOfDBIXfCBINgDBIYgBCINhCCIZhCGINjBFIMkBIIanBFINqBGIZrBFIOtCCIYtBCIauBCITeCCFRfCCFVfCBFQgBDFTgDDMWgCBFPhBEFRhBBFShBCMWhBEMXhBDFRiBCMYiBLFOjBEFQjBDMSjEKGRkBIGXkBIMPlBDMWlBHGQmBGGOnBEMZnBEFNoBCFPoBDGOrBCFPrBBMPsBBFQsCBMWsBCMXsBEFQtCDFStEBMSuDBFVuBCMWuBCFOvCBFSvCBMUvBBFYvBBF", "SMCBARNBDAUNBCAQOBCAVOCCAMPEBAXPEBAMQBBAOQCBAXQDBALSBDAbSBDAKVBBAcVBCAJWBDAdWBCAIYBEAeYBCAfbBEAHcBCAGeBCAgeBGAFgBKAhkBFAFrBDAhrBEASNCBKSOBBKUPBDKNQBCKQQCBKVQCCKaQBCKMRBCKORDCKXRDBKWSDBKPTBBKLVBCKbVBDKKWBCKcXBCKdYBCKJZBCKeaBFKIcBDKHeBCKffBGKGgBCKGjBGKgkBFKhpBCKFqBBKgrBDKGsBCKFuBCKhvBBKTOBDESPBCERRBCENSBCEUSCBEZSCDEMTBCEOTBBEQTBCEVTEBEPUBBEVUDBEaVBBELXBCEKYBFEbYBCEcZBDEdaBFEJbBFEIfBCEefBEEHgBCEGiBBEHkBFEflBEEGpBDEgpBCEHsBBEfsBCEGuBCEguBCESRCBLSSBBLRTBDLUTBCLNUCBLYUBCLMVBGLOVDBLVVDBLZVBBLPWCBLVWCBLaWBGLQXBBLLZBCLbaBCLccBBLKdBCLdfBCLJgBBLcgBBLIhBBLHiBCLejBGLIkBELHpBDLfpBDLIsBCLesBCLHtBDLfuBCLTSBDDSTBBDNVBBDUVBDDOWBBDRWBBDXWDCDPXBCDVXCCDQYBBDLbCBDLcBDDacCBDcdBDDKfBEDJhBCDchCBDIiBCDdiBGDJlBDDIoBEDepBDDJrBDDdsBDDIuBCDeuBCDSUBBBTVBBBNWBBBOXBCBRXBBBUYBBBXYDBBPZCBBVZDBBQaBBBWaBBBMcBBBadCBBLfBDBciBBBclBBBKmBCBJoBBBdoBBBJqBBBdrBBBKsBEBJuBCBcuBCBdvBBBSVBBJTWBBJNXBEJRYBBJUZBBJYZCBJVaBCJXaBBJZaBCJQbBBJWbBBJLiBBJJjBCJcjBCJcmBCJJpBBJKrBBJctBBJSWBBCTXBBCOZBBCRZBBCPaBBCNbBDCZcBDCMdBGCaeCBCbgBDCKjBBCKlBBCKoBBCdpBCCKqBBCcsBBCLtBDCbvBBCSXBDHTYBBHOaBBHRaBBHUaBCHYaBCHPbBBHXbBBHZfBBHbfBBHLjBBHbjBBHKkBBHblBCHcoBBHKpBBHcqBCHLsBBHbuBBHTZBDNSaBCNObBFNRbBCNPcCBNUcFBNQdBBNWdBBNYdBDNNeBFNafBGNZgBBNMjBCNLkBINbkBBNbnBHNcpBBNMtBCNScCEIPdBGIRdBDIUdCDIXdBFIQeBDIWeBCIOgBFIYgBEIZhBFINjBNIMlBIIalBLIZsBEIOtBCIYtBDIXuBCIMvBBIRgGBFQhCBFShCCMUhDBFQiBBFRiBCMUiCBMWiCBFPjBDFQjBDMSjEKGWjBBMXjBBFRkBIGWkBIGXkBFMYkBDFOlBDFPmBDMQmBGGZmBGFYnBFMOoBDMPpBCGXpBCGOrBCFPrBCMXrBCMQsCBMWsBBMYsBBFPtCDFRtFBMWtCBFRuGCFOvBBF", "SMCBARNBDAUNCBAQOBDAVOCCAMPEBAXPECAOQCBALRBEAORBBAYRBBAaRBBAbTBCAKVBBAcVBCAJWBCAdWBDAIYBEAeYBEAHcBCAfcBCAGdBDAgeBGAFgBKAhkBFAFrBDAhrBDASNCBKSOBBKUOBEKMQCDKRQBBKVQCDKPRCCKXRBCKZRBDKOSBBKYSBBKaSBCKPTBBKLVBCKbVBEKKWBCKcXBDKJYBFKdZBEKIcBDKecBDKHeBCKfeBGKGgBJKgkBFKhpBCKFqBBKGsBCKgsBCKFuBCKhuBCKTOBCESPBDERRBCEUSBCEMTDBEQTBCEVTECEOUCBEZUCBEYVBBEaVBBELXBCEKYBFEbZBBEcaBCEJdBCEddBDEIfBBEefBCEHgBJEfkBEEGpBDEgpBDEHsBCEfsBCEGuBCEguBCETQBCLSSBBLRTBDLMUCBLUUBBLOVDCLVVDCLZVBCLYWBCLaWBGLQXBBLMYBBLLZBCLbaBCLccBELKdBDLJfBCLIgBCLdgBCLehBHLIkBELfoBELHpBDLerBDLIsBCLHuBCLfuBCLTSBCDSTBBDMVCBDUVBCDMWBCDRWBBDOXCBDVXDBDZXBCDQYBBDVYCBDYYBBDMZBDDLbBFDacCCDKgBCDcgBDDJhBBDIiBCDdiBGDJlBDDIoBEDeoBCDJrBDDdsBCDIuBCDeuBCDSUCBBNWBCBRXBBBUXBBBOYCBBXYBCBPZCBBVZCCBYZCBBQaBBBZaBBBMcBBBbeBBBLgBCBJiCBBJkBBBKmBCBcmBBBJoBBBdoBBBeqBBBKsBDBJuBCBcuCBBdvBBBTVBBJNYBBJRYBBJUYBBJPaBBJXaBBJQbBBJVbCBJZbBEJaeBBJbfBEJLiBBJJjBBJcjBDJKlBBJcnBBJKoBBJJpBCJdrBBJctBBJKvBBJcvBBJSVBCCTWBBCNZCBCRZBCCUZBCCNaBDCYaBBCMdBFCZfBBCbjBBCKkBBCdpBCCKrBBCcsBBCLvBBCbvBBCSXCBHSYBCHOaBBHPbBBHRbBBHUbBBHXbCBHVcCBHYcBBHNdBBHYfBBHafBBHMiBBHaiBCHKjCBHLmBCHbmBBHcoBBHKpBCHcrBBHLsBDHbtBCHTYBFNSaBDNObBFNPcDCNUcBDNXcBDNVdCCNYdBCNNeBENQeBBNYgDCNZiBCNMjBBNLkBCNakCBNblBBNbnBGNLoBENcpBCNatBBNSdCDIPeBFIReBDIQfBCIUfECIOgBEIWhCBINiBFIXiCBIYjBBIMkBFIZkBEIalBIIMsBEIZsBEINtBDIYtBCIauBCISgCCFQhCBFUhCCFQiBBFRiDCMWiBBFPjBCFQjBEMUjDBMXjBCFOkBDFRkBBMSkEIGWkBCMYkBEFPlBDMRlBHGXlBHMWmBGGNnBGFOnBGMQnBFGPoBEGYoBDMZoBEFMpBDFYrBCFPsDBMSsDBGVsCBMXsBEFOtDDFRtFBMWtBDFRuCBFTuCCMVuBCFRvCBMYvBBF", "TLBBASMBCAUMBCAVNBDAQOCCAWOBCAMPECAXPCCAaPBDAZQBBALRCBAORBBALSBCAbTBCAJVCBAcVBCAJWBBAdWBDAIYBEAeYBEAHbBDAfcBDAGdBCAgeBGAFfBKAhkBFAFrBDAhrBDATMBCKSOBCKUOBEKQQCBKVQCDKNRBCKPRCCKXRDCKMSBBKOSBBKaSBCKZTBBKLUBCKbVBDKKWBCKJXBFKcXBCKdZBDKIcBCKecBDKHeBBKGfBKKffBEKgkBFKFpBCKhpBCKGrBDKgsBCKFuBCKhuBCKTOBCESQBCERRBDEUSBCEMTFBEVTECEOUDBEZUCBEaVBBELWBDEKYBEEaYCCEcZBCEJcBCEdcBDEIeBCEHfBJEefBCEfjBFEGpBCEgpBDEHrBDEfsBCEGuBCEguBCETQBDLSSBBLMUCBLRUBCLUUBCLOVDBLVVFBLOWBBLQWBBLVWCBLYWDBLVXBBLaXBBLLZBCLaaCCLcbBFLKcBELJeBDLdfBDLIgBCLehBGLIjBFLHoBDLfoBELIrBDLesBBLHuBCLfuBCLSTCBDMVCCDPWBBDRWBCDXWBCDMXBFDOXBBDQXBCDWXBBDYXCBDVYBBDLbBCDacCBDadBBDLeBBDKgBCDcgBCDJhBBDIiBBDdiBCDJlBDDdmBBDenBCDIoBDDerBBDJsBCDdsBCDetBDDIuBCDSUBBBUWBBBNXBBBPXBDBOYBBBRYBBBWYEBBQZBCBVZDBBVaCBBMcBBBLdBBBbdBBBLfBDBbgBDBJiBBBciBBBJkBBBdkBCBKlBDBdnBBBJoBBBepBCBJrBBBJuCBBduBCBJvBBBTUBBJSVBBJUXBBJRZBBJZZBGJPaBBJQbBBJVbBBJaeCBJbfBBJKiBBJJjBBJclBCJKoBBJdoBBJJpBBJdrBBJKsBCJcsBEJKvBBJTVBBCSWBCCNYBGCUYBDCOZBBCYZBBCRaBCCXaBBCWbBBCMdBBCZfBBCLiBBCbjCBCKkBBCckBBCcnBBCdpBCCJqBBCLvBBCbvBBCTWBCHSYBDHOaBCHYaBDHPbBBHUbBCHXbBBHQcBBHVcCBHMeCCHYeBCHafBFHMgBDHKjCBHLmBCHKpBBHKrBBHcrBBHLtBCHbtBCHTYBGNSbBDNOcCBNRcBCNXcBDNOdBENQdBBNUdDCNYdBBNNgBBNYgCBNZhBBNMjBCNLkBCNakCBNblBFNLoBFNcoBDNKqBBNbrBCNauBCNPdBFIQeECIUfECIQgBBINhCDIXhCBIYiCCINkBBIZkBDIMlBLIalBEIbqBBIZsCCINuBBIYuCBIZvBBIRgDCFQhBCFUhDBFPiBCFRiGBMXiBDFQjCBMSjCKGUjBBMVjBKGWjBBMOkBCFPkCBMRkBIGUkBJGWkBIGYkBEFNlBJFPlBCMQlBHGXlBIMOmBDMPnBFGZnBFFYoBEMOpBCGapBDFOrBCMPsDBMWsBCMYsBCFOtDDFRtFBMXtBDFRuCBFTuCCMVuCCFNvBBFRvBBFSvBBMYvBBF", "TKBCAUMBBASNBBAVNBDAQOCCAWOCDAOPCCAYPDCAMQCBAQQBBALRBDAbTBCAJVCBAcVCBAIWBGAdWBDAeYBEAHbBCAfcBDAGdBCAgeBFAFgBDAFkBFAhlBEAFqBEAhrBDATMBBKUNBEKSOBCKRQBCKVQBDKMRFBKWRFCKNSEBKaTBBKLUBBKbVBDKJWDBKcWBDKJXCBKJYBDKdZBDKIcBCKecBDKHdBCKGfBKKffBCKgjBFKFpBBKhpBCKGrBDKgsBCKFuBCKhuBCKTNBDESQBCEURBDEMSBCERSBDENTEBEVTFBEOUDBEWUFBELVBBEaVBEELXBCEKYBCEbYBBEcZBCEJbCBEJcBCEdcBEEIeBCEHfBJEefBCEfhBGEgoBEEGpBCEHsBCEfsBBEGuBCEguBCETQBCLSSBCLMUCBLUUCBLMVBBLOVBBLQVCCLVVCBLYVCBLVWBCLLZBCLaZCDLKaBBLcbBDLKcBDLJeBDLIgBILdgBCLehBDLelBCLfnBFLHoBELIsBCLesBBLftBDLHuBCLTSBBDNVBBDPVBCDXVBBDMWBBDOWBCDWWBCDYWCBDQXCBDRYBBDVYBBDMZBEDLbBCDacCBDceBEDKfBCDJhBBDdiBBDJkBDDekBBDdmBBDenBCDIoBEDerBBDdsBCDJtBBDetBDDIuBCDTTBBBSUBCBUVBBBNWBBBXWBDBMXBCBPXBDBYXCBBOYBBBQYBDBWYBCBRZBBBVZBCBZcBDBLdBCBadCBBbfBCBKhBBBJiBCBciBBBdjBDBKlBCBJnBCBdnBBBepBCBJsBBBJuCBBcuCCBJvBBBSWBCJUWBBJNXBBJZYBEJUZBCJXZBBJPaBBJRaBBJWaBBJQbBBJVbBBJaeCBJLfBDJbhBCJKkBBJcmBBJKnBBJdoBBJJpBBJJrBBJdrBBJcsBCJKtBBJKvBBJbvBBJTUBCCUXBCCNYBGCSYBCCYYBBCOZBBCRbBBCUbBBCWbBBCQcBBCVcBBCMdBBCKiCBCbjCBCclBBCcnBBCKoBBCJqBBCdqBBCKsBBCbuBBCLvBBCTWBDHYZBHHOaBCHSaBBHXaBCHPbBBHRcBBHUcBBHWcBBHMeCCHZfCBHagBDHKjBBHckBBHLmBCHKpBBHdpBBHKrBBHcrBBHbtBBHLuBBHavBBHTZBENSbBDNOcCDNXcBCNQdCBNUdDBNQeBBNOfBBNMgCBNYgCBNMhBCNZhBBNLjBDNajBBNbkBGNLoBGNcoBDNKqBBNbrBCNatBCNTdBDIReCCIUeECIPfCCIOgBCIWgCBINhBDIPhBBIXhCBIYiCCIMjBNIZkCBIalBDIbqBBIarBCINsBEIZsBEIOuBBIYuBCIRgFBFQhCBFShCCMUhDBFOiCBFQiCBMUiCBMWiCBFOjBBFPjCBMRjEJGVjCBMXjBBFNkBIFOkBIMPkCHGVkBJGWkCBMYkBCFWlBHGXlBDMZlBEFYmBGMXoBDGaoBDFZpBBMZqBCFPrBCMQrBBGXrBCMOsBCFQsCCMSsDBGWsBBMYsBCFPtBDFStEBMWtCDFQuBBFRuDCMUuCCFOvBBFQvBBM", "TLBBAUMBCASNBBAVNBDAQOCCAWOCCAZOBCAMPEBAYPBBAaPBCANQDBAXQBBALRBCAbTBCAKUBCAJVBCAcVCBAIWBFAdWBDAeYBEAHbBCAfcBDAGdBDAgfBCAFhBBAhiBBAFkBBAhkBFAFmBCAFqBEAhrBDATMBCKSOBCKUOBDKMQBCKQQCBKVQCCKYQCCKNRECKXRBBKaRBCKWSBBKYSBBKLTBFKbVBCKKWBCKcWBCKJXBEKdZBCKIbBDKecBDKHdBDKffBCKGgBIKghBHKFoBCKhpBCKgrBDKGsBCKFuBCKhuBCKTOBCESQBDERRBDEURBCEMSBCEVSBDEXSBCEZSBCENTEBEWTBCEYTBBEaTBGEOUBBEbXBCEKYCCEcYBDEJbBEEdbBFEIeBCEefBCEHgBIEfhBCEfkBDEGoBEEgoBDEHsBCEfsBCEGuBCEguBCETQBCLSTBBLUTBBLMUCBLPUDBLXUDBLMVBBLOVBBLQVCBLVVCBLRWBBLMZBCLaZCDLKaCCLcbBCLKcBELJfBCLIgBILdgBCLehBCLfjBBLelBCLfnBFLHoBELIsBCLesBCLHuBCLfuBCLSUBDDNVBBDPVBBDYVCBDMWBBDOWBCDQWBBDVWCBDRXBCDVXBCDMYBBDMbBCDLcBBDacCBDcdBEDKgBCDJhBGDciCBDejBCDdmBBDenBFDIoBEDdsBCDJtBBDIuBCDeuBCDTSBBBUUBBBXVBDBNWBBBPWBDBZWBBBMXBBBQXBEBSXBBBWXBCBRZBBBUZCBBZZBFBVaBBBadCBBbeBBBchBBBKiBBBdjBBBdlBBBJnBBBdnBBBdrBBBJsBBBctBDBJuCCBduBCBTTBBJUVBBJYWBBJNXBBJZXBCJOYBBJSYBBJUYBBJXYBBJPZBBJWZBBJRaBBJUaBBJNbBBJQbBBJVbBBJLdBGJZeCBJbfBEJKjBFJcjBBJdkBBJcmBCJJoBBJdoBBJdqBBJJrBBJKtBBJbvBBJTUBDCUWBCCYXBBCNYBDCOZBBCSZBBCPaBBCWaBCCRbBBCUbBBCNcBCCVcBBCMdBBCYeBBCbjBBCclBBCLmBBCJpBCCdpBBCKsBBCcsBBCbuBBCLvBBCavBBCTXBCHYYBGHXZBCHOaBCHSaBBHPbBBHQcCBHOdBBHMeCCHYfDBHLjBBHckBBHLlBBHLnBBHKoBBHcoBBHKqBCHcqBCHbtBBHLuBBHTZBDNSbBDNXbBCNOcCBNUcBCNWcBBNPdDBNVdBBNOeBCNXfBBNMgCCNYgDBNZhCBNMiBCNaiBCNLkBBNbkBJNLoBGNKpBBNcpBBNatBCNZvBBNTcBEIWdCCIPeECIUeCCIWfBCIOgCBIXgBCIOhBBIYhBCINiBCIZiBDIMkBMIakBFINrBFIarBCIZsBDIOtBCIQgGBFPhDBFShDBMVhCBFOiCBFQiDBMTiCLGViBBMWiCBFOjBBFPjCBMRjCKGVjBKGWjBBMXjCBFNkBHFOkBIMPkCHGWkBJGXkBDMYkBCFZlBEFYmBGMXnBEGZpBBMapBCFZqBCFPrBCMQrBBGXrBCMOsBBFQsBBMYsBEFPtCCFRtGBMXtBDFRuBBFSuBCMTuCBFVuCCMOvCBFQvCBMTvBBMUvBBF", "TLCBASMBCAUMBBAVNBDAQOCCAWOECAMPBCAOPCCAaPBDANQBBAWQCBALSBDAbTBCAJVCCAcVCBAdWBCAJXBBAIYBEAeYBEAHbBDAfbBEAGeBEAgfBCAGjBCAFkBKAhkBEAhpBFATMBCKUNBCKSOBCKQQCCKVQBDKYQCCKMREBKWRCBKMSDBKWSBBKaSBDKMTBBKLVBDKbVBCKcWBCKKXBCKJYBDKdYBDKIcBDKecBDKHeBEKffBDKghBGKGiBBKHjBCKGlBEKhoBBKgrBDKGsBCKFuBCKhuBCKTOBBEUPBDESQBCEPSDBEXSDBENTCBEQTCBEVTCBEZTBBEMUCBEWUBBEaVBEEbXBCELYBDEcYBDEKZBDEJbBFEdbBFEIfBGEefBDEHiBBEfiBFEHlBDEgnBEEGpBDEHsBCEfsBBEGuBCEguBCETPBCLSSBDLPTBBLXTCBLOUBCLQUCBLVUBBLZUBBLMVCBLRVBDLWVBBLMWBGLVWBCLaZCCLLbBBLcbBCLKcBFLJgBCLdgBDLeiBFLIlBDLfnBFLHoBELIsBBLesBCLftBDLHuBCLTRBBDUSBCDPUBBDXUCBDQVBCDSVBCDVVBBDZVBFDNWCCDWWBBDRYBBDVYBBDabCCDLcCBDLdBBDbdCBDceBBDKhBCDchBCDJiBDDdjBBDdlBCDJmBBDenBFDIoBBDIqBCDItCBDdtBBDIuBCDeuBCDTSBBBPVBFBXVCBBXWBBBQXBDBSXBBBWXBCBNYCBBUYBCBNZBEBRZBBBVZBCBZaBEBMdBBBadBBBLeBBBbeBBBcfBCBLgBCBKjBCBcjBBBdkBBBJlBBBclBCBJnBBBdnBBBIpBBBJsBBBdsBBBJuCCBcuCCBTTBBJUUBBJUWBCJYWBBJXXBBJSYBBJOZBBJWZBCJPaDBJUaBBJQbBBJVbBBJNdBBJMeBBJLfBBJbfBFJLiBBJckBBJKlBDJcnBBJJoBBJdoBBJdqBCJJrBBJKtBBJctBBJbvBBJTUBDCUVBBCYXBBCXYBBCSZBBCOaBBCPbBBCRbBBCWbBBCYcBCCNeBBCZeCBCLjBBCLmBBCdpBBCJqBBCcsBBCbuBBCLvBBCTXBCHYYBEHXZBCHSaBBHObBFHUbBBHQcCBHYeBBHMfCBHZfCBHLkBCHbkBBHbmBCHLnBBHKoBBHcoBBHJpBBHcqBCHKrBCHbtBBHLuBBHavBBHTZBDNSbBDNXbBDNPcBBNUcDBNYfBCNMgCCNZgCCNMiBCNaiBCNblBBNLoBGNboBFNKpBCNcpBBNauBBNTcBCIPdDDIUdDBISeBCIVeDBIWfCBIOgDBIXgBBIOhCBIYhBCINiCCIZiBDIMkCBIakBFIMlBLIasBCINuBCIZuBBITeCCFVfBCFRgCBFTgCDMWgBCFQhCBFShBCMVhBCMXhBDFPiCBFRiBCMWiBCMPjBBFQjBCMSjEKGYjBCFOkBDFPkBEMRkBIGWkBJGXkBDMNlBJFQlBHGYlBIMZlBJFOnBGMXnBFGPoBEGapBDFPsDCMXsBCMOtBDFStFBMYtBDFPuDCFSuECMWuCCFZvBBF", "SMDBARNCBAUNBBAPODBAVODCAZOBCAOPDBAYPBBAMQCBAXQBBAMRBBAaRBDALTBCAbTBCAKVBCAcVCBAJWBCAdWBBAIYBEAeYBEAHbBEAfcBDAGeBGAgfBDAhkBFAFlBJAhqBEATNBCKSOBBKUOBCKRPBDKOQDBKVQCCKYQCCKNRCBKQRBCKXRBBKMSCBKWSBBKZSBBKMTBCKaUBBKLVBEKbVBDKcWBCKKXBCKdXBEKJYBDKIcBDKecBEKHfBFKffBDKgiBGKGkBFKhpBBKgrBCKGsBCKFuBCKhuBCKSPCBESQBCEUQBBEPRBCEOSBCERSBDEVSBDEXSCCENTBCEQTBBEWTBCEZTBCEMVBEEaVBEEbYCCEKZCCEJbCBEdbBFEJcBEEIfBFEegBCEfiBGEHkBEEgoBDEGpBDEHsBBEgtBDEGuBCETQBCLURBCLSSBCLPTBBLOUBCLQUBCLXUBBLNVBELRVBCLVVCCLZVBELVXBBLMZBDLaZBDLbaCCLLbBBLKcBFLccBDLJgBELdgBDLeiBGLIkBDLHoBELfoBILIsBBLHtBDLTSBBDUTBBDPUBBDSUBCDYUBBDXVBBDOWBDDQWBCDUWBDDRXBCDWXBBDVYBCDNZBDDZZBEDLcCBDacCBDLdBBDcfBFDKhBCDdjBFDJmBBDInBFDeoBBDerBFDItBDDTTBCBPVBEBUVBBBYVBEBSWBCBXWBBBQYBBBWYBCBOZBBBRZBBBUZBBBVaBBBNcBBBMdBCBZdBBBbdBCBLeBBBLgBCBKjBCBJkBCBckBEBJnBBBdoBBBepBCBJsBEBdsBEBKuBBBcuBCBUUBBJTVBBJXXBDJSYBBJPZCCJYZBFJOaBBJRaBCJWaBBJQbBBJVbBBJNdBCJadBBJLfBBJbfBFJLiBBJKlBDJJoBEJdrBBJKtBBJctBBJKvBBJbvBBJTWBCCSZBCCUaBBCXaBBCObCBCOcBBCZeBBCNfBBCLjBBCbkBBCcoBBCdpBCCcsBBCbuBBCLvBBCTYBCHSbBBHUbBBHWbBBHRcBBHOdBDHYeBBHaeBDHMfBBHZfBBHLkBEHbmBCHKoBFHcpBDHLtBCHbtBBHavBBHTaBCNXbBENPcCCNScBBNUcDBNRdBBNPeBBNYfBCNMgDBNZgBBNMhCBNahBENMiBDNblBBNLoBFNboBFNauBBNTcBDISdBCIUdDBIQeCCIVeCCIPfBEIXfBDIQgBBIWgBBIOhBDIYhCCINiBDIZjBCIMlBLIalBEIasBCINtBDIZtBCIYuBBIUeBDFSfCCFRgBCFVgBCFQhBDFShDCMWhBCFRiBDMViBCMXiBCFPjBCFSjBBMTjBKGUjBBMWjBBMYjBCFOkBCFQkBBMSkBJGUkDIGXkBCMNlBIFPlBCMQlCIGYlBEMZlBEFOmBHMXmBGGPnBFGYpBBGZpBBMapBDFYqBCMZqBDFPsBCMUsCBGWsCBMYsBCFOtBDFQtHBMXtBDFPuCBFRuDCMUuDCFPvBBFQvBBMYvCBF", "SMCBARNBDAUNBCAPOCCAVODCAZOBCANPCBAYPBBAMQCBAXQBBAMRBBAaRBDALTBCAbTBCAJVCCAcVCCAJXBBAdXBBAIYBEAeYBEAHbBEAfcBDAGeBGAgfBDAFkBKAhkBFAhtBBASNCCKUPBBKOQECKVQCCKYQCBKNRBCKXRBBKZRBBKMSBDKQSBBKWSBBKaUBBKLVBEKbVBDKKXBCKcXBCKJYBDKdYBDKIcBDKecBEKHfBEKffBDKgiBHKGkBEKhpBEKGrBCKFuBCKhuBCKSPCCEUQBCEYRBCEOSCCERSBDEVSBDEXSBCEZSBDENTBCEQTBCEWTBCEMVBEEaVBFEbYBDEKZCCEcZBEEJbCBEdbBFEJcBEEIfBEEegBCEfiBGEHjBEEGoBDEgpBHEHsBBEGtBDESRCCLUSBCLTTBBLYTBCLOUCCLXUBBLNVBELQVCCLUVDCLZVBHLUXBBLMZBDLNaBBLaaBCLLbBBLbbBCLKcBFLcdBCLJgBCLdgBDLeiBGLIjBELHnBFLfoBHLIsBBLHtBDLSTBCDTUCBDXVCBDOWCBDXWBBDOXBCDQXCBDVXCCDRYBBDUYBBDNZBBDVZBBDNbBBDLcCBDZcCBDLdBBDbdBBDcfBFDKhBCDJiBCDdjBFDJmBBDInBFDeoBBDeqBGDdsBBDItBDDfvBBDSVCCBYWBDBPXBCBSXBBBXXBCBQYBCBOZBBBRZBBBUZBBBWZBBBVaBBBNcBCBMdBBBZdCBBLeBBBbeBCBKjBBBJkBCBckBBBcmBBBJnBBBdoBBBepBBBJqBGBdrBBBdtBDBKuBBBcuBCBTXBBJSYBBJPZBBJYZBEJOaBBJQaCBJMeCBJLfBEJbgBEJKkBDJclBBJcnBBJJoBCJKtBBJctBBJKvBBJSZBCCXZBBCPaBBCUaBBCWaBBCObBDCRbBBCVbBBCYdBBCZeCBCMfCBCLjBBCbkBBCKnBBCdpBCCKqBCCcsBBCbuBCCLvBBCTYBCHXaBCHPbCBHSbBBHUbBBHWbBBHOeBCHYeBBHZfCCHMgBBHLkBBHLmBBHKoBCHcoBEHKsBBHbtBBHLuBBHTaBCNPcEBNUcEBNPdBCNXdBCNYfBBNNgCBNMhCBNZhCBNMiBCNaiBDNLlBBNblBINLnBHNTcBEIQdDEIUdDDIPfBEIXfBDIWgBBIYgBDIOhBDIQhBBINiBCIZiBDIMkBMIalBLINsBDIZtBCIYuBBITgDBFRhCBFThCCMVhCBFQiCBFSiBCMViBCMWiCBFPjCBFRjBBMTjCKGWjBBMXjCBFNkCBFPkCBMRkCJGVkCIGXkBEMYkBCFNlBHFOlCCMQlBHGZlBEFYmBGMOnBFMPnBEGXoBDGZpBBMZqBDFPrBDMXrBCMOsBEFQsBEMVsBBGWsBBMYsBCFRtFBMWtCDFPuBCFRuDCMUuCCFNvBBFYvCBF", "SMCBARNBCAUNBBAPOCCAVOFBANPCBAVPDBAMQBCAPQBBAaQBDALTBCAbUBBAJVCCAcVBCAdWBDAJXBBAIYBCAeYBDAHbBEAfbBEAGeBFAgfBCAhiBBAFkBEAhkBEAFqBEAhtBBASNCCKUOBCKRPBCKYPCCKNQCCKQQBDKVQDCKPRBBKZRBBKMSCBKWSBBKMTBCKaTBDKLVBEKbVBEKKXBCKcXBDKJYBCKdZBDKIaBFKebBEKHfBDKffBDKghBHKGjBFKFoBCKhoBFKGrBCKFuBCKhuBCKSPCCEUQBCERRBEEYRBBEOSCCEVSBDEXSBBEZSBCENTBCEQTBCEWTBCEMVBEEaWBEEKZCCEbZBCEJaBGEcaBCEKbBBEdcBFEIfBDEefBEEHiBFEfiBGEGoBDEgoBIEHrBBEGtBDESRCCLUSBFLYSBCLTTBBLXTBCLOUCCLZUBELNVBGLQVCCLVVCBLVWBBLMZBDLaaBCLLbBBLZbBBLbbBCLKcBFLccBDLJgBCLdhBCLIiBCLejBFLIlBCLHnBELfoBHLHsBDLSTBBDTUBBDYUBDDXVBCDOWCCDWWBCDQXCCDUXCBDVYBBDZYBDDNbBCDLcCBDZcCBDLdBBDbdBBDcfBEDKhBCDJiBCDdjBFDIkBBDInBJDeoBIDJrBBDJtBBDHvBBDfvBBDSUBDBTVBBBYXBBBOYCBBUYBBBWYBBBQZCBBVZBBBMdCBBZdCBBLeBBBbeBCBKjBBBcjBBBJkBEBdoBBBJqBBBdrBFBJsBBBctBCBJuCBBJvBBBTWBBJSXBBJXXBBJYYBFJOZCBJUZBBJOaBCJRaBBJVaBBJMeCBJaeBBJLfBEJbgBEJckBBJKmBBJcmBCJJoBCJdqBBJKtBBJKvBBJcvBBJTXBBCSYBCCXYBCCWZBCCQaBBCUaBBCOcBCCYdBBCZeBBCMfCBCLjBBCKkBCCclBBCKnBBCcoBBCdpBBCKqBDCcsBBCLvBBCbvBBCTYBCHPaBDHSaBCHXaBCHRbBBHUbDBHOeBCHYeBBHZfCCHMgCBHbkBBHKoBCHcpBDHbtBCHLuBBHTaBDNQbBCNRcCBNUcEBNPdBBNVdBBNXdBBNYfBBNOgBBNMhCBNZhCCNMiBCNajBCNLkBKNblBINatBBNQdFDIWdBDIPeBEIVeBCIXeBDIQgDBIYgBDIOhBCIQhBBINiBDIZjBCIMkBMIalBIINsBDIZsBEIYuBCIauBCITgEBFRhEBFVhBCMWhCBFPiDBFSiDBMWiBCMXiBBFOjCBFQjDBMTjDKGXjBCMYjBCFOkBBFPkCBMRkCJGWkBIGNlBHFOlCCMQlBHGXlBGGYlBDMZlBHFOnBFMPnBEGYoBCGYqBCMPrBFMXrBCMOsBEFQsBEMWsBBMYsBCFRtBDMStCBGUtCBMWtCDFSuDCMVuBCFNvBBF", "SMCBARNCBAUNBBAYNBCANOFCAVODCAZOBBAaPBDAMQBDALTBCAbTBCAJVCCAcVBCAdWBDAJXBBAIYBCAeYBDAHbBEAfbBEAGeBEAgeBEAFjBFAhkBEAipBCAFqBEAhsBCAivBBATNBCKSOBDKUOBCKYPCBKNQFCKVQDBKZQBBKVRCBKNSBBKQSBBKWSBBKaSBDKMTBCKLVBDKbVBDKKXBBKcXBDKJYBCKdZBCKIaBFKebBEKHfBDKffBDKGiBGKgiBGKFoBCKhoBEKGrBCKFuBCKhuBCKTPBDEUQBCEYQBCESRBCEXRBCEZRBDEOSCCERSBDEVSBDENTBDEQTBCEUTBBEWTBBEPUBBEMVBEEaVBEEKYCCEbYBDEJaCCEcaBCEdbBDEJcBEEIfBDEdfCCEehBCEHiBFEfiBGEGoBDEgoBIEHrBBEGtBDETSCBLYSBDLSTCBLXTBCLOUBCLUUBDLWUBCLZUBCLPVDBLVVBCLNWBFLQWCBLRXBBLMZBDLaZBDLLaBCLbbBCLKcBFLccBDLdeBBLJgBCLchCBLIiBCLdiBBLejBFLIlBBLHnBELfoBHLIrBBLHsBELSUCBDSVBBDXVCBDOWCCDWWBBDZWBCDQXBCDUXCBDRYBBDVYBBDZaBCDNbBCDLcCBDacBBDLdBBDbdBBDcfBCDKhBBDJiBBDdjBBDIkBBDImCBDdmBCDInBEDeoBIDJrBBDIsBEDdtBBDfvBBDTVBBBSWBBBYWBCBWXBBBOYBBBUYBBBZYBCBRZBBBZcBCBNdBBBadBBBLeBBBbeBBBKiBBBciBCBJjBBBdkBCBJlBBBJnBEBdqBDBJsBEBctBCBKuBBBduBCBTWBBJXWBBJSXBCJPYBBJWYBBJYYBEJOZBDJQZBBJVZBBJRaBBJMdBCJNeBBJZeCBJLfBEJbfBBJbiBBJKjBBJJkBBJckBBJcnBBJdoBCJcsBBJKtBBJKvBBJcvBBJTXBBCXXBDCPZBBCSZBBCUZBCCWZBCCVaBBCOcBCCYcBCCMfCBCbgBCCLjBBCbjBBCclBCCKmBCCKqBDCcrBBCLvBBCbvBBCTYBCHPaCCHSaBBHXaBCHRbBBHUbDBHOeBBHYeBBHZfCCHMgCBHKkBCHbkBBHKoBCHcoBDHbtBCHLuBBHTaBDNSbBDNPcDBNUcEBNPdBDNRdBBNXdBBNOfBCNYfBCNMhCBNZhCBNMiBCNaiBBNLkBKNblBINatBBNQdBEITdEDIReCCIXeBEIPgBCIRgBBIOhBCIYhBCINiBCIZiBDIajBFIMkBMIarBCINsBDIZsBEIYtBDIXuBBIauBCISgFCFQhCBFPiCBFRiFBMWiCBFOjCBFQjCBMSjCKGUjDBMXjCBFNkCBFPkCBMRkBJGUkDIGXkBEMYkBCFNlBHFOlCCMQlBHGZlBEFYmBFMOnBEMPnBEGXoBDGaoBDFZpBBMZqBCFOrBFFPrBDMXrBBMYrBCFQsBEMUsCBGWsBBMXsBCFRtFBMWtBDFPuBBFRuECMVuBCFNvBBFPvBBMXvBBF", "TLBCASMBBARNBDAUNBBAYNCCANOEBAVODBANPBBAPPCBAVPCBAaPBCAMRBCALTBCAbTBCAKVBBAcVBDAJWBDAdWBDAIYBEAeYBCAfbBEAHcBDAGeBDAgeBEAFiBBAFkBEAhmBCAipBBAFqBEAhtBBASNCCKUOBDKOPBCKSPBBKXPDBKNQBDKPQDBKVQDBKZQBBKPRCBKVRCCKaRBDKQSBBKMTBDKLVBDKbVBDKKWBDKcYBCKJZBEKdZBCKeaBFKIcBDKHfBCKffBDKGhBIKgiBGKFoBCKhoBFKGrBCKFuBCKhuBCKTPBDESQBCEYQBDEORBDERRBDEURBEEXRBCEZRBDEPSBCENTBDEQTBCEVTCBEVUBBEaUBCEMWBDELYBCEbYBDEKZBEEcaBCEdbBDEJdBDEIfBDEdfCBEegBDEHhBHEfiBGEgoBIEGpBCEHqBDEGtBDESSCCLXTCBLOUCCLRUBELWUBBLYUCBLQVBCLUVCBLZVBCLNWBFLUWBBLaWBFLMZBCLLaBCLbbBBLccBCLKdBELdeBBLJgBCLdgBCLchBBLIiBBLejBFLIlBBLHoBCLfoBILHtBDLetBBLSUBBDXUBBDWVBBDYVBBDOWCBDVWBCDQXBBDYXCBDRYBBDZaBBDMbCCDabBCDLcBEDbcBBDceBBDcgBBDKhBCDJiBBDciCBDIjBCDdjBBDImBKDdmBCDeoBFDJsBBDdsBCDeuBCDTUBBBSVBBBWWBBBYWBBBOXBBBUXBBBVYBBBYYCBBZZBBBZbBCBMdCBBadCBBcfBBBLgBDBcjBBBdkBCBJmBCBdoBBBJqBCBdqBCBJtBDBctBCBKuBBBduBCBTVBCJXVBCJSWBCJPXBBJWXBBJOYBEJQYBBJUYBBJRZBBJVZBBJYZBBJZdBCJMeBCJaeCBJJjCBJJlBBJcmBCJJoBCJdpBBJcsBBJKtBBJKvBBJcvBBJTXBBCXXBDCPYBCCSYBCCWYBDCQZBCCUZBCCRaBBCVaBCCYaBDCOcBCCNeBCCZfDBCMgBBCbgBECLjBBCJkBBCckBCCKnBBCKqBDCcqBCCLvBBCbvBBCTYBDHPaBCHSaBBHXaBBHQbCBHUbBBHWbBBHYdBCHOeBBHNgBBHZgCBHMhBCHKkBBHKmBBHKoBCHcoBCHLtBCHbtBCHSbCCNXbBFNPcDBNUcDBNPdBBNVdCBNOfBCNYfBBNNhBCNZhCBNaiBBNMjBBNLkBJNbkBJNKlBBNMtBDNatBDNQdFDIPeBEIVeCDIQgBBIUgBBIXgCCIOhBCIYiCBINjBBIZjCCIMkBJIalBBIaqBDINsBEIZsBEIYtBCIRgDBFQhCBFShBCMThEBFPiCBFRiBCMTiEBMXiBCFOjCBFQjBCMSjCKGUjDBMYjBCFNkCBFPkBCMRkBJGUkCIGWkCBMNlBEFOlBDMQlBIGWlBHGXlCCMZlBDFPmBGGamBEFXnBDGYnBEMOoBDGZoBCMNpBBMNqBCFXqBCMZqBCFOrBBMYrBCFOsBEFPsBBMUsBBGVsCBMXsBEFPtBDFQtGBMWtBDFQuBBFRuECMVuBCFQvBBMYvBBF", "TLBCASMBBAONBCARNBCAUNBCANOBCAPOCCAVOFCAaPBCAPQBBAVQDBAMRBCALTBCAbTBCAKVBCAcVBDAJWBDAdWBDAIYBEAeYBCAHcBDAfcBDAgeBHAGfBCAFhBCAFkBKAhmBCAipBCAhsBCAivBBASNCCKOPBDKRPBCKUPBDKNQBDKQQBDKYQCDKPRBBKVRDCKaRBDKMTBCKLVBEKbVBEKKXBDKcYBCKJZBDKdZBCKeaBFKIcBDKHfBCKffBFKGhBIKglBDKhoBEKGqBDKFuBCKhuBCKSPCCERRBDEOSCCEUSBDENTBEEQTBCEVTFBEVUCBEYUDBEMVBEEaVBBEaYBCELZBCEbZBCEKaBDEcaBCEdbBCEJcBEEdeBBEIfBCEefBEEHhBCEHkBFEfkBEEgoBIEGpBBEHrBCEGtBDESRCCLSTBBLOUCBLRUBDLXUBCLQVBBLUVDBLYVCDLVWBBLaWBCLNXBFLMZBDLaaBCLLbBCLbbBBLccBBLKdBELddBBLdfBDLJgBCLIhBCLHjBBLejBELfoBILHpBCLIsBBLHtBDLetBBLTTBBDOVCBDQWBBDUWBBDWWCBDRXBBDVXBCDYYCBDMcCBDacCBDLdBCDadBBDcfBEDKhBCDJiBBDdiBGDIjBJDenBCDeqBDDJsBCDdsBCDItBDDeuBCDSUCBBOWBEBQXBBBUXBBBWXCBBRYBBBXYBBBVZBBBZZBEBMdCBBbdCBBMeBBBaeBBBceBBBLfBDBcjBBBJmBBBepBBBJrBBBKtBDBctBDBJuBCBduBCBSVCBJPWBBJSWBBJUYBBJWYBCJRZBBJXZCBJOaBCJVaBCJYaBCJZdBCJNeBBJMfBBJLiBBJJjBBJckBBJJlBBJcmBBJJnBEJdoBEJKsBBJcsBBJLvBBJbvBBJTWBBCPXBDCSXBCCQYBDCUZBDCRaBBCWaCCCOcBCCYcBDCbeBBCNfBBCZfCBCMgBBCbiBCCKjBBCJkBBCclBBCcnBBCKrBBCLtBCCbuBBCTXBEHSZBCHPaBBHQbCBHVcDBHOeBCHYfBBHbfBDHNgBBHMhBBHLjBBHKmBDHcoBEHKqBBHbtBBHMvBBHavBBHPbBDNSbCBNQcDBNUcBCNVdDCNXfBBNOgBBNYgDBNNhBBNZhCBNMiBCNKkCBNbkBDNKlBBNKpBBNbpBENLrBCNMtBCNatBCNZuBCNTcBDIQdDCIPeBDIUeBCIVfCCIXgBDIOhBCIWhBBIYhBDINiBCIZiCDIMkBCILlBGIalBBIbnBCIaqBDIMsBBIZsBCINtBDIYtBDIQfECFUgBCFPhCBFRhDBMVhBBFPiBCFQiCCMSiBLGTiDBMWiBBFOjBCFTjBKGUjDBMXjBBFNkBCFPkCBMRkBJGUkCIGWkCBMYkBBFOlCBMQlBHGWlBHGXlCCMZlBHFMmBGFNmCBMPmBGGamBEFNnBEMOnBEGXnBDGYnBFMXqBDMNrBCFOrBBMOsBEFPsCBMUsBEMVsBBGWsBCMYsBBFPtBDFQtEBMVtBBMXtBDFQuBBFRuDCMVuCCFQvBBM", "SLBCATMBBAONBCARNBBAUNBCANOBCAPOCDAVOECAZPBDAMQBCAVQBBAXQCBAaQBCALTBCAbTBCAJVCCAcWCCAJXBCAIYBEAdYCBAeZBBAHcBDAfcBDAGeBDAgfBGAFkBKAhlBDAhrBDASNCBKROBDKTOBBKOPBDKUPBDKNQBEKWQBDKPRCBKVRBCKXRCBKMSBDKQSBBKYSDBKZTCBKaUBBKLVBDKbVBEKKXBDKcYBCKJZBDKdZBCKeaBGKIcBDKHfBCKffBFKGhBMKglBEKhoBDKgtBBKFuBCKhuBCKSOBDETPBCERRBDEOSCCEUSBDEXSBCEQTBCEVTCCEYTBBENUBCEZUBCEMVBEEaVBEELYBCEbZBCEKaBCEcaBCEdbBBEJcBEEIfBCEdfBBEegBDEHhBHEfkBEEgpBEEHrBCEGtBDEguBCESRCBLTSBBLOUCBLRUBDLXUCBLQVBBLUVDBLYVBDLNWBFLUWCBLZWBDLVXBBLMZBDLaZBDLLaBDLbbBBLKcBFLccCBLddBCLJgBCLdgBDLIhBCLejBELHoBDLfoBILIsBBLesBBLHtBDLSSBBDTTBBDOVBBDXVBCDWWBBDRXBBDVYBCDYYBCDZZBCDNbBCDMcBBDacCCDLdBCDcdBBDcgBEDKhBBDJiBBDIjBJDdjBFDenBCDerBBDItCBDdtCBDIuBCDeuBCDSTBBBTUBBBPVBBBOWBDBQWBBBUXBBBWXCCBRYBBBVaBBBYaBBBZbBCBMdCBBaeBBBceBCBLfBCBKiBBBJmBCBepBCBJrBCBdsBBBKtBDBctBDBJuBCBduBCBSUBBJTVBBJPWBCJQXBCJUYBDJOZBCJRZBBJWZCBJXaBBJVbBBJYbBBJZdBCJMeCBJbeBBJLhBCJJjBBJckBBJJlBBJcmBBJJoBDJdoBBJdqBCJKsBBJLuBCJbvBBJSVBECTWBBCPYBCCQZBCCRaBBCWaBCCObBCCUbBBCXbBBCYcBDCMfCBCZfDBCbgBECKjBBCJkBBCclBBCcnBBCdpBBCKrBBCcsBBCLtBBCbuBBCTXBDHSZBBHPaBBHQbCBHVcDBHOdBCHMgBCHLjBBHbkBDHKmBDHcoBBHcqBCHLsBBHbtBBHMuBCHavBBHSaCCNPbBCNQcCBNTcCBNUdEBNVeDBNOfBBNXfCBNNgBBNYgDBNZhCBNMiBBNaiBBNKkCBNKlBBNbnBGNKpBCNcpBBNMtBBNatBCNScBDIPdDCITdBCIUeBBIPfBBIVfCCIOgBCIXgBCINhBDIYhBCIZiBCIMjBCIajBKILlBHIMsBBIZsBEINtBDIYtBDIQfFBFPgCBFRgDCMUgBBFPhBCFQhBDMUhBCMVhCBFOiBCFRiDLGViBBMWiCBFPjBBMUjCKGWjBCMXjCBFNkBBFOkBCMPkCIGXkBCMYkCBFMlBDFNlBEMWlBHGYlBHMZlBHFOmBGGXmBFGMoBDMNpBBGNqBCMMrBBFXrBCMNsBBFOsDBMWsBBMYsBBFOtCDFQtGBMWtCDFQuCBFSuDCMVuBCFQvBBFRvBBM", "SMCBAONBDARNBBANOBCAPOCCAUOGBAVPFBAMQBCAPQBBAXQBBAZQCCALTBCAbTBCAJVCBAcVBDAJWBDAdWBDAIYBEAeYBDAfbBEAHcBDAGeBDAgfBGAFkBKAhlBDAhrBDASNCBKROBDKTOBBKUPBEKNQCCKQQBDKVQCDKYQBCKPRBBKXRBBKMSCCKZSCCKMUBBKaUBBKLVBDKbVBDKKWBDKcYBCKJZBDKdZBCKebBEKIcBDKHfBDKffBDKGhBIKglBDKhoBDKGrBCKFuBCKhuBCKSOBCETPBDERRBDEOSCCEXSCCEQTBCEUTDBENUBCEVUBBEZUBCEMVBEEaVBCELYBCEbYBCEKZBDEcaBCEdbBBEJcBEEKdBBEIfBDEdfCBEegBCEHiBGEfiBGEgoBIEGpBCEHsBBEGtBDESQBCLTSBBLRUBCLUUBDLWUDBLVVCBLYVBCLNWBDLVWBCLZWBCLaXBFLMZBCLLaBCLbaBDLKcBBLccCBLddBCLKeBDLJgBCLdgBCLIiBCLeiBFLHoBELfoBBLfrBFLHtCBLHuBCLSSBBDTTBBDOUCBDOVBBDQVBBDXVBBDRWBDDWWBBDUXBCDYXBCDVYBCDZYBBDNZBDDMbBCDLcBCDacBCDbdCBDKhBBDchBCDJiBBDdiBCDIkBJDdmBBDenBCDfpBCDerBFDJsBCDdsBCDIuBCDSTBBBTUBBBOWBCBQWBBBXWBCBWXBCBRZBBBUZBBBYZCBBVaBBBZaBCBNcBBBMdBBBLeBCBaeDBBcfBCBKiBBBJjBBBcjBBBdkBCBJlBDBdnBBBepBCBJrBBBKsBEBctBDBJuBCBduBCBSUBDJPVBDJTVBBJQXBDJOYBCJXYBCJWZBCJUaBCJYaBBJVbBBJZcBDJNdBBJLgBDJKjBBJJkBBJcmBBJJoBBJdoBBJdrBBJcsBBJLuBCJbvBBJTWBBCSXBCCPYBCCOaBCCQaCBCXaBCCWbBBCYbBDCMeCBCZfDBCbgBECckBCCcnBBCJpBCCdpBCCKrBBCLtBBCbuBBCTXBDHSZBBHPaBBHQbCBHOcBCHVcDBHYeBBHMfCBHMgBBHZgBBHLjBBHKkBEHbkBDHcoBEHLsBBHbtBBHMvBBHavBBHSaCCNPbBBNQcCBNUcBCNVdDBNOeBCNWeCBNYfBCNNgBBNagBENMhBCNZhBBNLkBBNbnBGNKoBDNasBDNMuBBNPcBDIScCCIQdCCISeBBIUeCBIVfDBIOgBCIWgCBINhBDIXhCBIYiCBIMjBCIZjBBIakBIILlBHIMsBCIZsBEINtBDIYtBDIOuBBIXuBBITeBCFPfEBFUfBCFPgCBFRgDCMVgBBFPhBCFQhBCMUhCBMWhBBFOiBCFRiEKGViCBMXiBBFPjBBMQjBJGVjCJGXjBKMYjBBFNkBBFOkCIGYkBIMZkBIFMlBCFNlBEMMnBEMNpBBGNqBCMMrBBFNsBBFOsEBMSsEBGWsBBMYsBBFOtDBFRtFBMWtCBFPuEBFTuBCMUuDCFOvEBFSvBBMXvBBF", "SMCBARNBDAPOCCAUODCANPCBAXPDBAMQCBAVQDBAZQCBAMRBBAaRBBALTBCAbTBCAJVCBAcVBCAJWBDAdWBDAIZBEAeZBDAfbBEAHcBDAGeBFAgfBGAFkBFAhlBDAFqBEAhsBCASNCCKOQEBKUQBDKYQBCKNREBKVRDBKZRBCKMSCCKQSBBKVSCBKaSBCKMUBBKLVBDKbVBCKKWBCKcXBCKJZBEKdZBCKecBDKIdBCKHfBDKffBDKGjBGKglBCKhoBEKFpBBKGrBCKFuBCKhuBCKSPCCERRCBEOSCBERSBCEXSCCEOTBBEQTBCEUTDCEZTBCENUBCEaUBCEMVBFEbXBDEKYCCEcZBDEKaBDEdbBFEJdBDEIfBCEefBDEHiBGEfiBFEgnBJEGpBCEHsBCEGtBDETRBCLSSBCLPTBBLOUBBLRUBELXUCBLQVBBLUVDCLZVBCLNWBBLaWBFLUXCBLLaCBLbaBDLLbBBLccBDLKdBDLJgBCLcgCBLIhBDLdhBBLeiBFLfnBCLHoBELfrBELIsBCLHuBCLTTBBDPUBBDSUBBDOVBBDXVCBDQWBBDYWBCDNXBEDWXBBDZXBBDRYBBDUYCBDVZBBDMbBBDabBDDLcBBDbdBBDcfBBDKgBCDchBCDJiBCDdiBCDIkBFDdmBBDenBCDfpBCDIqBCDerBFDJsBDDdsBCDIuBCDfvBBDTUBBBPVBBBSVBCBOWBCBXWBBBQXBCBWYBCBYYCBBRZBBBUZBCBVaBBBNbBBBMcBBBLdBCBbeBCBKiBBBJkBEBdkBCBdnBBBIpBBBepBCBJrBBBdrBBBKtBDBctBCBduBCBJvBBBTVBBJPWBEJSXBBJXXBDJOYBCJQZBBJYZCBJRaBBJWaBBJZaBEJVbBBJNcBBJMdBBJaeBBJLfBDJbgBBJKjBBJcjBBJclBDJdoBBJdqBBJKsBBJcsBBJLvBBJcvBBJTWBDCSYBCCOaBBCQaBBCXaCCCUbBBCWbBBCYcBBCNdBBCZeBCCafBBCbhBDCLiBBCKkBBCckBBCJoBBCcoBBCdpBBCJqBBCcrBBCLtBCCbuBCCTZBBHPaBBHSaBBHObBCHQbCBHVcDBHYdBDHMeCBHZgCBHLjBBHKlBDHbmBCHJpBBHcpBCHKrBBHLsBBHbtBBHMvBBHTaBCNPbBBNSbBBNQcCBNUcBCNOdBCNVdDBNXeBBNMfBBNYgBBNZhCBNaiBCNLkBBNbkBCNKoBDNboBFNLrBBNMtBCNatBDNPcBDIScCCIQdCBIQeBBIUeDBINfCBIVfDBIMgCDIXgBBIYhBCIZiBCIMjBCIakBJILlBGIMsBBIZsBEINtBDIYuBBIReDCFPfCCFUfBCFOgBEFRgDCMVgCBFPhBBFQhBCMUhCCMWhCBFPiBCMRiDKGWiBCMXiBBFNjBCFQjBJGUjCJGXjBJMYjBBFOkBBMPkBIGWkBIGYkBHMZkBIFMlBEFNlBHMOlBGGMpBCMMrBBFOrBCMYrBDFNsBBFPsECMTsCBGVsCBMXsBEFOtBDFTtDBMWtBDFPuDCFSuDCMVuBCFYvBBF", "SMCBARNBCAQOBCAUODCAYOCCANPDBAXPBCAaPBCAMQCCAPQBBAVQCBALTBCAbTBCAJVCBAcVBCAJWBDAdWBDAIZBDAeZBDAfbBEAHcBDAGeBEAgeBGAFkBFAhkBEAipBCAFrBDAhtBBASNCCKRPCBKOQBCKQQCBKUQBDKYQCCKPRCBKVRDCKaRBDKMSCCKQSBBKLVBDKbVBCKKWBDKcXBCKJZBEKdZBCKIcBDKecBDKHfBCKffBDKGiBHKgkBDKhoBFKFpBCKGsBCKFuBCKhuBCKTPBBESQBCERRBCEOSCCEYSCCEQTBCEUTEBEMUCBEUUDBEaUBBEMVBFEbXBEELYBCEKZBEEcZBDEdbBFEJdBCEIfBCEefBCEHhBHEfiBFEgnBJEGpBDEHsBCEGuBCETQBCLSSBCLRTBFLOUCCLXUDBLNVBBLQVBCLUVDCLZVCBLaWBELWXBBLLaCBLLbBBLbbBBLccBELKdBCLJfBCLdgBCLIhBDLehBGLIlBBLfnBJLHoBELIsBCLHuBCLTSBBDSUBBDXVCBDNWDBDZWBBDNXBBDPXCCDUXCCDRYBBDWYBBDVZBBDaaBDDMbBBDLcBBDbcBBDKfBDDcgBDDJhBDDdiBBDIkBBDdlBCDImBDDenBJDIrBBDJsBCDdtBBDIuBCDTTBBBSVBCBXWCBBOXBCBXXBBBNYBDBQZCBBUZBBBWZBBBVaBBBMcBBBLdBCBadCBBbeBBBKiBBBdjBCBJkBDBcmBBBdnBBBIpBCBdrBCBKtBDBctBCBJuBCBduBCBTUBDJSXBBJYXCCJXYBCJOZCBJZZBFJQaCBJWaBBJNbBCJVbBBJMdBBJLfBDJbfBEJKjBBJcjBBJclBBJJnBBJcnBBJdoBDJJrBBJKsBBJcvBBJTXBBCSYBBCYZBCCOaBBCUaBBCXaBCCWbBBCNdBBCZeCBCafBCCLiBBCbjBBCckBBCJoBBCcoBBCcsBBCLtBDCbuBCCTYBCHSZBBHPaBBHObBCHQbCBHUbBBHYbBEHWcBBHMeCBHZfBCHahBBHLjBBHKkBEHbnBBHJpBCHcpBDHbtBBHMvBBHavBBHSaCCNPbBBNQcCBNUcCBNXcBBNOdBBNMfBCNYfBBNZhBBNaiBCNLkBCNbkBDNKoBENboBFNLsBBNatBCNMuBBNPcBDIScCCIQdCBIUdEBIOeBDIQeBBIVeDBINfBEIWfCBIXgCBIMhBEIYhBBIZiBDIakBJILmBGIMsBCIZsBEINtBDIYtBCIXuBBIReECFPfCCFVfBCFRgDCMUgBBFWgBCFOhCBFQhBCMUhCDMXhBCFOiBCFPiBCMRiCLGTiBBMWiBEMYiBEFNjBCFQjBJGTjBKGXjBJMOkBBMPkBIGUkCIGMlBEFNlBHMOlBGGZlBHFWmBGGYmBFMMpBBMMqBCFOrBCMYrBCFNsBBFPsCBMUsBBGVsCBMXsBCFOtCDFQtGBMWtBDFQuBBFRuECMVuBBFQvBBMVvBBMXvCBF", "SMCCARNBCAUNBCAQOBCAVOCDAOPCCAXPECAMQCBAMRBBALSBDAbTBCAKVBCAcVBBAJWBDAdWBCAeYBEAIZBDAfbBEAHcBDAGeBDAgeBGAFkBFAhkBEAipBCAFrBDAhtBBASOCCKRPBCKUPBDKQQBDKNRDCKVRGCKMSBCKNTBBKWTBBKLVBDKbVBCKcWBDKKXBDKdYBDKJZBEKIcBDKecBDKHfBCKffBDKGhBHKgkBEKhoBFKFpBCKGsBCKFuBCKhuBCKSQCCERRBEEUSBCEOTDBEVTBCEXTEBEMUCBEPUCBEWUCBEaUBCEMVBEEbXBEELYBCEcZBDEKaBDEdbBFEJdBCEIfBCEefBCEHhBGEfiBGEGoBEEgoBIEHtBBEGuBCESSCCLOUBCLUUBDLYUCBLNVBBLPVDCLVVDCLaWBFLWXBBLMZBCLLaBCLbbBBLccBELKdBDLJfBCLdgBCLIhBDLehBHLIlBBLHnBGLfoBILItBBLetBBLHuBCLSUCBDSVBBDYVCBDNWCBDNXBBDPXDCDUXCBDXXBDDVYCBDWZBBDMbBBDabBCDLcBCDbcBBDKgBCDcgBCDJhBDDdiBBDIkBBDdlBDDImBCDeoBFDIrBCDJsBCDdtBBDIuBCDeuBCDTVBBBSWBBBYWCCBOXBBBNYBCBUYBBBZYBBBQZCBBVZBCBWaBBBMcBBBLeBBBKiBBBciBBBdjBCBJkBDBcmBBBIoBBBdoBCBdsBBBKtBDBctBDBJuBCBduBCBTWBBJSXBBJOYBBJYYBCJPZBBJUZBBJZZBFJNaBCJQaCBJXaBBJVbCBJMdBBJadCBJbeBFJLfBDJKjBBJclBBJJnBBJcnBCJIpBCJdqBCJJrBBJKsBBJLuBCJbvBBJTXBBCSYBBCOZBCCUaBBCYaBCCXbBBCNcBCCMeBBCZeCBCafBBCLiBBCbjCBCckBBCJoBBCcsBBCLtBBCbuBBCTYBCHSZBCHPaBBHObBBHQbCBHUbBBHWcBBHYcBDHZfBCHagBBHLjBBHKkBEHbmBCHJpBCHcpBDHKrBBHbtBBHMvBBHavBBHTaBCNPbBBNSbBBNOcBBNQcCBNVcBBNXcBBNWdBBNNeBCNMfBENYfBBNZhCBNaiBCNLkBBNbkBCNKoBDNboBFNLsBBNatBCNMuBBNPcBEIScDCIOdBDIQdCCIVdBCIXdBFISeCBIWeBDIQfBBINgBDIYgBDIZiBDIMjBCIakBJILlBHIMsBCIZsBEINtBDIYtBCIUeBDFRfDCFVfBDFOgDCFRhEDMWhBCFOiCBFQiBCMViBCMXiBCFNjCBFPjBBMWjBCMYjBBFNkBBFOkBBMPkHIGXkCCMMlBHFNlBGMOlBGGWlBHGZlBHFXmBFGYmBGMNrBCFOrBCMXrBBMPsDBMSsEBGWsBBMXsCBFOtCDFQtDBMTtBBGUtCDMWtCDFQuCBFSuCCMQvBBFRvBBMYvBBF", "SMCCARNBBAUNBCAQOBCAVOCCANPDCAXPDCAMQBCAWQBBAaQBCAYRBBALTBCAbTBCAKVBCAcVCBAJWBEAdWBCAeYBDAIZBDAHcBCAfcBDAGeBDAgfBFAFkBEAhkBEAEpBCAipBCAFsBCAhsBCARODCKUPBDKQQBEKVQBDKNRDCKWRCDKZRBCKMSBCKYSBBKaSBDKNTBBKLVBDKbVBDKcWBDKKXBDKdYBDKJaBDKebBFKIcBDKHeBCKffBDKGhBHKgkBEKFoBEKhoBEKGsBCKgsBCKFuBCKhuBCKRQDCERSBDEUSBCEOTCCEVTBCEYTCBEMUCBEQUBBEWUCBEZUBBEMVBEEWVBBEaVBEELYBCEbYBCEcZBDEKaBCEdbBFEJdBCEIfBBEHgBHEegBCEfiBGEGoBBEgoBEEGrBBEftBBEGuBCEguBCESSCCLUUBDLYUBDLNVFBLVVBCLXVBDLZVBDLNWEBLWWBCLNXBBLMZBCLaZBDLLaBCLbaBCLKcBELccBFLJfBCLIgBGLdgBCLeiBGLHnBCLfoBFLGpBCLHrBFLetBBLfuBCLSUCBDRWBCDOXDBDUXCBDYXBCDNYBBDPYCBDVYDBDZYBEDWZCBDMbBCDLcBBDacBBDKgBCDJhBCDchBBDdiBBDdlBDDImBCDeoBFDHpBCDIrBFDJsBCDdtBBDeuBCDSVCBBOYBBBRYBBBUYBBBNZBCBQZBBBVZBBBYZBBBWaBCBZcBBBbcBBBLdBCBbfBBBciBBBJjBBBdjBCBJlBDBclBDBIoBBBdoBCBdrBCBKtBDBctBDBJuBCBduBCBSWCBJSXBBJPZBBJRZBBJQaBBJVaBCJXaCBJNbBCJMdBBJZdDBJbeBBJLfBDJbgBDJKiBBJcjBBJJkBBJcoBBJIqBBJdqBBJJrBBJKsBBJLvBBJbvBBJTXBBCSYBDCOZBBCUZBBCRaBCCXbCBCMeBBCZeCBCLiBBCKjBBCbjBBCckBBCKmBCCJoBBCIpBBCKrBBCcsBBCLuBBCbuBBCTYBCHOaCBHUaBCHObBBHQbBBHSbBBHWcBBHYcBBHNdBBHMfBBHZfCCHLjBBHKkBCHbmBCHJpBCHcpBDHLsBCHbtBBHMvBBHavBBHTaBCNPbBCNOcBBNQcDBNVcBBNXcBBNWdBBNYdBDNNeBDNMgBDNZhCBNaiBCNLkBENbkBCNKoBDNboBFNLrBBNMtBCNatBCNTcCBIOdGCIVdBDIXdBFIWeBDIOfFBIOgDBIYgBDINhCBINiBCIZiBCIMjBCIakBDILoBDIaoBFIMqBDIZrBFINsBEIOtBDIYtBCIPuBBIUdBEFTfBCFRgCBFVgBCFPhDBFShDCMWhBCFOiCBFQiCCMViBCMXiBCFOjBBFPjBBMSjDKGWjBBMYjBBFNkBBFOkBBMPkDIGVkCIGXkCBMZkBHFMlBBFNlBBMOlBFGXlBEGYlBFMMmBCMNmBBGNnBDManBBFMoBCFXpBDMNqBCFOqBCMYqBDFOsBBFPsCBMRsBBGVsBBGWsBBMXsBEFPtCBFRtCBMTtBBGUtCCMWtBDFQuCBFSuCCMPvCBFRvBBMUvBBMVvBBFYvBBF", "SMCBARNBBATNCBAQOBCAUOCBAOPCCAVPGBANQBBAWQFBAMRBCALTBCAbTBCAKVBCAcVCBAJWBDAdWBBAeYBEAIZBDAfbBFAHcBCAGeBCAgfBFAFhBBAFkBEAhkBFAEpBCAhrBDAFsBCASNBDKROBEKTOBCKUPBCKQQBEKVQBCKNRDCKWRFBKWSDBKaSBDKMTCBKPTBBKWTBBKMUBCKLVBEKbVBDKcWBCKKXBDKdXBEKJZBCKIcBCKecBEKHeBCKGgBHKfgBCKgkBFKFoBEKhpBCKgsBCKFuBCKhuBCKSQCCEURBDERSCBEVSBDEZSBCEOTBCERTBCEXTCBENUBCEPUCBEWUCBEaVBEEMWBDEbYCCELZBCEKaBCEcaBBEJbBEEdbBFEIeBCEHgBHEegBDEfiBHEGnBCEgpBDEGrBFEftBBEguBCETSBCLSTBBLUUBCLYUCCLOVECLVVDCLNWBCLZWBCLMZBDLaZBCLbaBBLLbBBLcbBGLKcBELJfBCLIgBDLdgBDLejBGLIkBBLHnBCLGpBCLfpBELHrBFLesBCLItBBLfuBCLSUCBDUWBBDYWBCDOXEBDVXDBDNYBDDPYCBDWYCBDZYBEDabCBDLcBBDacBBDKgBBDJhBBDchBCDIjBBDdjBGDIlBEDHpBCDepBDDIsCBDdsBCDJtBBDIuBCDeuBCDSVBCBOYBBBRYBBBVYBCBYYBBBPZCBBWZCBBWaBBBNbBBBMcBBBZcBBBbcBBBLdBCBbeBBBKhBBBJiBCBcjBEBJlBDBdqBCBIrBBBKtBDBctBDBJuBCBduBCBTVBBJSXBDJUXBBJOZBBJRZBCJYZBBJQaBBJVaBBJXaBBJWbBBJNcBBJMdBCJZdDBJLfBBJbfBFJKiBBJJkBBJKmBBJcnBBJIpBCJdpBBJJqBCJKsBBJcsBBJLvBBJbvBBJTWBCCUYBCCOaCBCSaBBCYaBBCQbCBCVbBBCNdBBCZeCBCMfBBCLgBDCKjBBCKnBBCJoBCCcoBBCKqBCCLuBBCbuBBCMvBBCTYBCHUaBCHObCBHSbBBHXbCBHNeBCHZfCBHLjBBHKkBCHbkBEHKoBBHcpBDHLsBCHbtBBHTaBCNOcFBNVcEBNOdBCNQdCBNYdBCNMgCBNZgCBNahBDNLkBFNboBFNKpBBNLqBCNasBENMtBCNNvBBNTcCCIPdBFISdBDIVdDCIQeCCIOfBDIWfDBIQgBBIXgCCIMhCCIZhBPIYiBBIMjBBIakBIILpBBIMrBCINsBDIOtCCIYtBCIOvBBITeCDFVfBDFRgCBFWgBDFQhCBFShDBMOiCBFQiCBMSiCLGUiCBMXiBCFNjCBFPjCBMRjBJGUjBKGVjCBMYjBKFMkCBFOkBBMPkCHGVkCHGXkBIMMlBGFNlBFMOlBFGNqBCFOqBCMPrBBMQrBBGVrBCGWrBCMOsCBFQsCBMXsBEFQtBDFRtFBMWtBDFRuBBFSuDCMVuBCFPvBBFRvBBMYvBBF", "SMCBARNBBAUNBBAQOBDAVOCCAZOBCANPDCAXPCCAaPBDAMQBCAWQBBAORBBALTBCAbTBCAKVBCAcVBCAJWBDAdWBCAIYBDAeYBEAHbBDAfcBDAGeBCAgfBDAFkBEAhkBFAEoBDAhqBEAFsBCASNCCKROBFKUOBDKSPBBKVQBDKZQBBKNRBCKPRCCKWRDBKMSBEKOSBBKWSCBKaSBCKWTBBKLVBDKbVBDKKXBDKcXBCKdYBDKJZBCKIbBDKecBEKHeBBKffBDKGgBHKgiBHKFoBEKhpBBKgsBCKFuBCKhuBCKTPBDESQBCEURBDEZRBEEYSBCENTFCEVTBCEXTBCEWUBBEaUBFENVBBEMWBDELYBCEbYBCEcZBCEKaBCEJbBEEdbBFEIeBCEHfBIEegBDEfiBHEGnBJEgpBDEHsBBEfsBCEguBCESSCBLSTBBLUUBBLYUBCLOVEBLVVDBLZVBCLNWBBLQWBBLVWCBLMZBCLaZBDLLaBCLbaBCLcbBHLKcBCLJfBBLIgBDLdgBDLejBFLHnBCLfpBDLHrBBLIsBCLHtBDLetBBLfuBCLTTBBDSUBBDUVBBDOWCCDRWBBDXWCCDNXBDDQXBCDVXCBDZXBEDWYBBDMbBBDLcBBDacCBDbdBBDKeBDDJgBCDciBBDIjBGDdjBFDeoBFDHpBCDIrBBDJsBCDdsBCDIuBCDeuBCDTUBBBSVBCBUWBBBRXBBBPYBBBVYBBBXYBBBQZBBBWZBBBNaBCBZbBBBMcBBBLdBCBadBCBbeBBBKhBBBcjBCBJlBDBcmBCBdoBBBIpBCBdrBBBKtBDBctBDBJuBCBduBCBSXBCJOYBBJRYBDJYYBBJPZBBJVZBBJXZBBJQaBBJWaBBJNcBBJZcBCJMdBCJbfBFJJiBDJclBBJKmBBJJoBEJdpBCJKsBBJcsBBJLvBBJTVBDCUXBCCOZBBCSZBCCYZBBCPaBBCVaBBCQbCBCNdBCCZeBBCLfCBCafBBCLgBCCKiBBCKlBBCKnBBCcoBBCKqBCCbtBDCLuBBCMvBBCTYBBHUZBCHOaBCHXaCBHPbBBHSbBBHVbCBHYbBBHNfBBHZfBBHLiBCHKjBCHbkBCHKoBCHcpBDHLtBBHTZBDNUbBBNXbBCNOcFBNVcCBNYcBDNOdBDNQdBBNMgCBNZgCBNahBDNLkBBNLmBHNbmBHNMsBDNasBENTcCCIPdBFIRdCCIVdDCIQeBDIRfBBIWfDBIOgBCIYgBBIMhCCIZhBPIMjBCIakBIILlBBIMpBDINsBEIYsBEIOtBCIXtBCIPuBBITeCCFSfBCFVfBCFRgBCFTgCCMWgCCFQhBBFShBCMVhBCMYhBLFOiCBFQiCBMTiCKGWiBCMXiBBFNjCBFPjCBMRjCJGVjBJGXjBJMNkBCFOkBIMPkCHGWkBHGMlBEFNmBCMNoBEFPrBBMQrBBGWrBCMOsCBFQsDBMTsBBGUsCBMXsBBFPtDBFStCBMUtDDFQuECFOvCBFXvBBF", "SMCBARNCBAUNBBAQOCCAVOCCAYOCBAMPEBAXPCBAaPBDAMQBEAOQDBAWQCBAbTBCALUBBAKVBDAcVBCAJWBDAdWBCAIYBCAeYBEAHbBDAfcBDAGeBCAgfBDAhiBHAFkBDAEpBCAhqBEAFsBCATNBCKSOBDKUOBDKZPBDKNQBDKRQBDKVQBDKYQBBKORDCKWRCBKWSBCKaSBCKMUBCKLVBEKbVBDKcXBCKKYBCKdYBDKJZBCKIaBEKdcCCKHeBCKeeBCKffBDKGgBHKgiBGKFnBFKhpBBKGsBCKgsBCKFuBCKhuBCKTPBCESRBBEURBDEYRBDEXSBCEZSBDENTFBEVTBCENUBBEQUCBEWUBBEaUBFEMWBDEbYBCELZBBEcZBCEKaBCEJbBEEdbBBEIeBCEdeBDEHgBHEegBDEfiBGEGnBFEgoBEEHsBBEfsBCEGuBCEguBCETRBBLSSBCLOUCBLUUBBLXUCBLNVBCLPVDBLVVCBLZVBBLMZBCLaZBCLLaBCLbaBCLcbBHLKcBBLJfBCLIgBCLdhBDLejBFLIkBDLHnBFLfoBELIsBCLHtBDLetBBLfuBCLTSBBDSUBCDOVBCDXVCCDPWDBDVWCBDZWBDDNXBCDPXCBDWXBCDQYBBDMbBCDabBCDLcBCDbcBCDKdBFDJhBBDIiBCDciBBDdkBEDJmBBDInBDDeoBFDIrBBDJsBCDdsBCDIuBCDeuBCDTTBBBUVBBBSWBBBOXBBBRXBCBVXBBBXXBBBPYBBBNZBDBQZBBBZZBCBMdBBBadBCBbeBBBcjBBBJlBBBJnBCBdoBBBIqBBBJrBBBdrBBBKtBDBctBDBJuBCBduBCBTUBBJUWBBJSXBCJYXBBJOYBBJVYBBJRZBCJWZBBJZbBCJNcBCJLeCBJbfBFJJiCBJJkBBJckBBJcmBCJJpBCJdpBCJKrBCJcsBBJLvBBJTVBCCUXBBCXYCBCOZCBCSZBCCVZBCCQaBBCWaBBCZdBCCNeBCCLfCBCafBBCLgBDCJjBBCKlBDCclBBCKqBBCcrBBCLuBBCbuBCCTXBCHUYBCHXZCCHOaCCHQbCBHWbBBHZfBBHKjCBHKkBBHbkBBHKoBCHcoBDHLtBBHbtBBHMvBBHTZBCNUaBCNSbBBNVbBBNXbCCNOcEBNWcBBNOdBDNQdBBNYdBCNMgCBNZgCBNMhBBNahBDNLkBJNblBINasBENMtBCNTbBCIScBCIUcCBIPdBDIRdBDIVdDBIQeBCIWeCBIXfCBIOgBBIYgBCINhBBIZhBGIMiBLINjBBIakBIIZrBFIYsBDINtBDITdCDFSeBCFVeBCFWfBCFPgDBFSgECMXgBDFOhDBFRhBCMWhBCMNiDBFQiBCMSiBBMTiDKGYiBGFOjBBFPjBBMRjCJGWjBIGXjBIMNkBJFOkBIMPkCHGZnBEFYoBCMYqBCFPrBCMQrBBGWrBCMXrBFFOsBEFQsDBMTsCBGVsBCMPtDDFStDBMWtBDFSuECFYvBBF", "TLBCAUMBCASNBCAYNCCANOBCAPODDAVODCAMPBFAOPBBAaPBEAWQBBALTBCAbTBCAcVBCAJWCCAdWBCAIYCBAeYBEAIZBDAHcBDAfcBDAGeBDAgfBDAhiBGAFkBDAEoBCAhpBFAFrBDATNBCKUOBDKSPBCKYPCCKNQCCKVQBDKXQBCKPRDBKWRBCKZRBDKNSBCKQSBBKaTBCKMUBBKLVBEKbVBDKcXBCKKYBCKdYBGKJZBCKIcBDKecBEKHfBCKffBDKGhBGKgiBGKFnBEKhoBBKgrBDKGsBCKFuBCKhuBCKTPBBESRBDEURBDEYRBCEOSCCERSBCEXSBCEQTBBEVTCBENUBBEZUBBEMVBEEaVBEEZWBBEbYBCELZBCEcZBDEKaBCEJbBFEcdBCEdeBEEIfBCEegBDEHhBGEfiBGEGnBFEgoBDEHsBBEfsBCEGuBCEguBCETQBCLYTBCLOUFBLVUDBLNVBCLQVCBLVVCBLZVBBLZXBCLMZBCLaZBCLbaBCLLbBCLKcBDLccBBLcfBCLJgBCLIhBGLdiBBLejBELHnBFLfoBELIsBBLesBCLHtBCLfuBCLTSBBDUUBBDOVCCDSVBCDXVCBDQWCCDVWCBDNXBCDWXBBDZZBBDMbBCDabBCDbcBCDLdBBDKfBDDchBBDJiBBDdjBBDJlBBDdmBBDInBCDenBFDIqBCDJsBCDdsBCDItBDDeuBCDHvBBDTTBBBOXCBBSXBBBVXBBBQYCBBWYBBBNZBDBRZBBBZaBCBMdBBBadBBBLeBCBbeBCBKiBBBciBCBJjBCBdkBCBJmBCBdnBCBIpBBBJqBCBdrBBBKtBCBctBCBJuBCBduBCBTUBBJUVBBJXWCBJYXBBJOYBBJSYBBJVYBBJQZBBJRaBBJNcBCJZcBBJMeBCJaeBBJLgBBJbgBEJKjBBJJoBCJdpBCJKsBBJcsBBJKvBBJcvBBJTVBCCUWBBCXXBBCPYBCCYYBCCOZBCCSZBBCVZCBCQaBBCRbBBCZdBCCNeBCCLhBCCKkBECckBBCcmBCCKqBCCcrBBCbtBDCLuBCCTXCBHUYBCHXYBDHPaBCHSaBBHVaCBHYaBCHObBCHQbBBHVbBBHZfCBHMgCBHLjBBHbkBBHclBBHKoBCHcoBBHcqBBHbsBBHLtBBHMvBBHTYBDNUaBCNSbBBNWbCBNPcDBNYcBCNOdBCNZgCCNMhBCNaiBDNLkBJNblBHNcpBBNasBENMuBBNTbBCIScBCIUcEBIPdDBIVdDCIPeCBIYeBGIOfBDIXfBBINhBDIZiBFIMjBLIalBHIZrBFINsBEIYtBDIOuBBIXuBBITdCCFReCCFPfCCFTfBCMUfDBFRgCBMUgCCMWgCBFPhBDFQhCBMShCLGWhBDMXhBDFOiBCFQiBCMRiBKGUiCKGNkBIFOkCBMQkBIGWkBIGXkBIMYkBEFOlBHMPlBFGZnBEFYoBDMPqBDMYrBCFOsBCFQsDBMTsCBGVsCBMXsBCFPtDDFStEBMWtBDFSuECFOvBBFXvBBF", "TLBCASNBCAUNBCANOFBAVODCANPBCAPPDBAYPBCAWQCBAZQBDAMRBDAaRBDAbTBCALUBBAcVBCAJWCBAdWBCAJXBCAIYBEAeYBEAHcBDAfcBDAGeBDAgfBDAhiBMAFkBDAFsBCATNBBKOPBCKSPBDKUPBDKPQDBKVQBCKNRBDKQRCBKWRDBKWSBBKYSBBKZTBBKMUBBKaUBCKLVBDKbVBEKKXBCKcXBCKdYBFKJZBCKIcBDKecBEKHfBCKffBDKGhBGKgiBFKFnBFKgqBEKGsBBKFuBCKhuBCKTOBCEORCCEQSDCEUSCCEXSBCEWTBBEYTBCENUBBEZUBDEMVBCEaWBDELYBDEKZBDEbZCCEJbBFEcbBBEddBEEIfBCEegBCEHhBGEfiBCEflBCEGnBFEgnBDEHsBBEfsBCEGtBDEguBCETQBBLOTCCLQUDBLVUDBLNVBCLQVBBLYVBBLMXBELZXBCLaZBDLLbBCLbbBCLKcBDLccBDLJgBCLIhBFLdhBBLeiBCLfkBBLelBBLHnBFLfnBFLesBCLHtBDLfuBCLTRBBDUUBBDOVCBDRVCBDVVDBDQWCBDWWDBDNXBDDRXBBDWXBBDZZBCDMbBCDacBBDLdBBDbdBBDKfBDDcfBEDJiBBDdiBCDekBBDImCBDemBGDInBJDJsBCDdsBCDeuBCDTSBBBOWCBBSWBBBVWBBBQXBBBXXCBBRYBCBWYBBBYYBBBNaBDBZbBBBMdBBBadBBBLeBCBbeBBBKiBBBJjBDBcjBBBdmBCBJnBBBJrBBBdrBBBcsBEBKtBDBJuBCBduBCBTTBBJUVBBJOXBDJSXBCJVXBDJQYBBJYZBBJRaBBJZcBCJNdBBJMeBCJaeBBJLgBBJbgBEJdkBCJJoBDJdoBBJdqBBJKsBBJbuBCJTUBCCUWBBCPXBCCXYBBCQZBBCSZBBCWZBBCOaBBCVaBBCYaBBCNeBCCZeBBCbfBBCLhBCCKjBBCKmBBCcnBBCdpBBCKrBBCcrBBCbtBBCLuBCCTWBBHUXBCHPZBDHXZBCHQaBCHSaBBHWaBCHObBCHRbBBHVbBBHYbBBHZfCBHMgCBHLjBBHKkBCHckBDHKnBBHKpBCHcqBBHbsBBHLtBBHavBBHTXBDNUZBDNSbBBNXbBCNPcCBNVcCBNYcBENOdBCNZgCCNMhCBNMiBBNaiBCNLkBJNbkBENKoBBNcoBCNbrBBNMtBDNatBCNTaBDIRcCBIUcBCIPdDBIVdDCIPeCBIOfCCIXfBCIYgBEIOhBDINiBCIZiBEIMjBCIakBJIboBDIMqBDINsBEIZsBEIYtBCIOuBBISdCCFReBDFUeBCFQfBDFSfBBFTfBCMVfCCFSgBCMUgBCMPhBDFRhBDMThBMGVhBCMWhCBFQiBCMSiBLGUiBLGWiBCMXiBCFVjBKGNkBIFOkCBMQkCIGWkBIGXkBEMYkBCFMlBFFOlBGMPlBFGYmBFMZmBGFXoBDGPqBCMOrBDFXrBBMYrBCFPsBEFQsBCMRsBBGWsBBMXsBEFRtFBMWtBDFQuBBFRuECMVuBCFOvBBFQvBBMYvBBF", "TMBBAONBCASNBBAUNBCANOBDAPODBAVODCAQPCBAYPBBAZQBCAMRBCAaRBDAbTBCALUBBAKVBCAcVBCAJWBDAdWBDAeXBFAIYBEAHbBEAfcBDAGeBDAgfBCAFhBGAhiBMAFrBDATNBBKSOBDKOPCBKUPBDKOQBBKQQCCKVQECKNRBCKVSCBKYSCBKMTBCKZTBBKaUBCKLVBEKbVBEKKXBDKcXBDKJZBCKdZBCKIcBDKecBEKHfBCKffBCKGhBFKghBGKFnBEKgoBBKgqBDKGsBBKFuBCKhuBCKTOBCEPQBDEORBCESRBDEQSCCEUSBCEXSBCENTBDEVTCBEYTBBEZUBCEMVBDEaWBDELZBCEbZBCEKaBCEcaBCEJbBEEdbBEEIfBCEegBCEHhBFEfhBCEGmBGEgnBBEgpBBEHsBBEfsBCEGtBDEgtBDETQBCLOTCBLOUBBLQUDBLVUEBLVVCBLNWBCLZWBCLMYBDLaZBCLLbBBLbbBBLKcBCLccBBLJfCBLcfCCLJgBBLIhBCLdhBBLeiBBLfjBJLIkBBLHmBGLIsBBLesBCLHtBDLfuBCLTSBBDPUBBDUUBBDQVDBDXVCBDRWBCDVWCBDYWBBDNYBCDZYBDDMbBCDabBCDLcBCDbcBCDcdBCDKeBBDKgBCDJhBCDchBCDdiBCDIjBBDejBBDIlBHDelBHDJmBBDJsBCDdsBDDItBDDeuBCDTTBBBOVCBBOWBCBQWBBBSWBCBXWBBBVXCBBYXBBBRYBBBVYBBBNaBCBZbBBBMdBBBadBBBLeBBBKiBBBJjBBBcjBBBekBBBJlBBBdmBCBJrBBBdrBBBKtBDBctBDBJuBCBdvBBBUVBBJQXBCJXXBBJOYBBJSYBBJWYBBJYYBBJRZBBJVZBBJNcBCJZcBDJMeBBJaeCBJLfBBJKjBBJJkBBJdlBBJJnBBJdoBBJJpBCJdqBBJKsBBJcsBBJbuBCJLvBBJTUBBCPWBCCUWBDCOZBCCQZBBCYZBCCRaBBCVaBBCNeBCCMfBBCbfBFCLgBDCdkBBCKmBBCcnBBCJoBBCdpBBCKrBBCcrBBCbtBBCLuBBCTVBCHPYBDHXYBCHSZBBHUZBBHWZBCHQaBCHObBCHYbBCHYeBBHZfCBHLjBBHKkBCHckBDHKnBBHKpBCHcqBBHLsBCHMvBBHavBBHTXBDNSaBBNUaBCNXaBENPbBCNRbBBNVbCCNOdBDNYdBBNYfBCNMgCBNZgCBNMhBBNahBDNLkBGNbkBDNKoBBNboCCNbqBDNLrBBNMtBCNatBCNTaBFISbBEIQcCEIUcBEIPdBEIVdCDIXeBEIOgBCIWgBBINhBCIYhCDIMiBDIZkCBIalBCIbnBBIapBEILqCBIMrBCINsBEIZsBEIYtBCIOuBBISfCCFQgCBFUgCBFPhCBFRhEBMVhCBFOiCBFQiCBMSiCLGUiCBMWiCCFNjCBFPjCBMRjBKGUjBKGVjBBMNkBIFOkBIMPkCIGVkBJGWkCBMYkBBFMlBFFWlBHGXlCBMZlBHFXmBEGYmBFManBCFXqBCMYrBCFOsBCFPsBBMQsBBGWsBBMXsBEFPtBDFQtGBMWtBDFQuBCFRuDCMUuCCFOvBBFYvBBF", "TMBBAONDBASNBCAUNBCANOCBAQOCBAVOECANPBCARPBBAZQBBAMRBCAaRBDALTBCAbTBCAKVBCAcVBDAJWBCAdWBDAIYBDAeYBEAHbBEAfcBDAGeBDAgfBDAFhBGAhkBKAFrBDATNBDKPOBCKOPBBKQPBDKSPBCKUPBDKRQBCKVQECKNRBCKZRBDKVSCBKMTBCKaUBCKLVBDKbVBEKKXBDKJYBDKcYBCKdZBCKIbBEKecBDKHfBCKffBDKGhBFKgiBHKFnBEKgrBDKGsBCKFuBCKhuBCKOQCCETQBBESRBDEOSBBEQSCCEUSBCEXSCCENTBEEVTCBEZUBBEMVBDEaWBDELYBDEbZBCEKaBCEcaBCEJbBDEdbBDEIfBCEefBDEHhBCEfiBGEGmBGEgpBCEfrBDEHsBCEGuBCEguBCETRBCLPSBCLOTBBLQUDBLUUFBLVVCBLZVBDLNXBCLMYBDLaZBDLLbBBLbbBCLKcBDLccBBLJeBDLdeBELIhBCLeiBFLHjBJLfoBDLesBCLItBBLHuBCLfuBCLTTBBDOUBBDQVDBDUVBCDXVCBDRWCBDVWCBDRXBCDVXBCDZYBCDNZBBDMbBBDLcBBDacBBDbdCBDceBFDKfBDDJhBCDdiBCDIjBKDdmBBDenBFDJsBCDdsBEDIuBCDeuBCDPUBBBTUBBBOVBCBQWBCBYWBBBSXBBBUXBBBWXBBBVZBBBNaBCBZaBCBMcBCBLdBBBZdCBBbeBBBKiBBBJjBBBcjBBBdkBCBJlBDBdnBCBJrBBBdrBBBKsBEBctBDBJuBCBPVBBJTVBBJXWBBJOXBCJYXBBJQYBBJUYBBJRZBBJNcBCJZcBBJLeCBJZeCBJKjBBJJkBBJJoBDJdpBCJcsBBJbuBCJLvBBJPWBCCTWBBCXXBBCSYBBCWYBCCYYBCCOZBCCUZBBCVaBBCNeBBCLfBECZfBBCbfBDCbjBBCckBBCKmBCCcmBCCcrBBCLtBCCbtBBCavBBCTXBCHPYBDHXYBCHQZBCHSZBBHRaBBHUaBBHWaBBHYaBCHObBCHVbBBHYdBDHMfCBHafBBHbiBBHLjBBHKkBCHbkBBHclBBHKoBEHcoBDHLsBBHbsBBHauBBHMvBBHTZBENSaBDNXaBENPbDCNUbBCNWbBCNVcBBNYcBBNOdBDNMgCBNYgDBNahBDNLkBINblBHNMsBDNasBCNZvBBNPdIDIXeBDIOgCCIMhCCIYhCCIMjBBIZjBCIakBIIMmBCIMqBCINsBEIZsBDIOtBCIYtBCIQgHBFQhBBFRhDBMUhBBFVhBCMWhCBFOiCBFQiCBMSiBLGTiCBMWiBCMXiBCFNjCBFPjCBMRjBKGTjDKGYjBCFMkCCFOkBBMPkCIGWkBJGXkBCMOlBFGYlBEMZlBHFNmBCFXmBGGMoBCFNoBCMYpBBGNqBCFOqBCMYqBCMOsBBFPsCBMXsBBMYsBBFPtBDFQtHBMXtBDFQuBCFRuFCMWuBCFOvBBFYvBBF", "SMCBAONBBAQNDBAUNBCAYNBCANOBDAQOCBAVODCAZOBCARPBBAVQBBAMRBDAaRBCALTBCAbTBCAJVCCAcWCBAJXBBAdXBCAIYBDAeYBDAHbBEAfcBDAGeBDAgfBCAFhBDAhkBKAFlBCAFsBCAPNBDKTNBCKOOBCKSOBCKQPBDKUPBDKYPBCKRQBCKWQCBKZQBCKNRBCKVRCBKaTBDKMUCBKLVBDKbVBEKKXBCKcXBDKJYBDKdZBCKIbBEKebBDKHfBCKffBDKGhBCKghBIKFkBBKGmBBKFnBFKgrBDKGsBCKFuBCKhuBCKTPBCEOQCCESQBCEXRCBEQSCBEUSEBEZSBCENTBBERTBBEVTCBEMVCCEZVBBEaWBEEMXBBELYBCEKZBCEbZBCEcaBCEJbBDEdbBCEeeBEEIfBCEHhBCEfiBGEGjBDEGnBFEgpBCEfrBDEHsBCEGuBCEguBCETRBCLOSCBLSSBCLYSBCLOTBBLQTBCLUTBCLXTBCLRUBCLVUCCLZUBBLZWBBLNXBCLMYBDLLaBCLaaBCLKbBCLbbBCLccBBLddBFLJeCBLJfBCLIhBCLeiBFLHjBJLfoBDLIsBCLesBCLHuBCLfuBCLPTBBDTTBBDOUBBDSUBCDYUBBDQVBCDUVBCDRWBCDVWCBDVXBCDZXBCDNZBBDMbBBDLcBBDacBBDKdBBDbdCBDceBFDKfBDDJhBCDdiBCDIjBJDdlBCDJmBBDenBFDJsBDDdsBDDIuBCDeuBCDPUBBBTUBBBOVBBBXVBBBUXBBBWXBBBVZBBBZZBCBNaBCBMcBCBZcBCBLdBBBadBBBbeBBBKiBBBJjBBBcjBBBdkBBBJnBDBdnBBBdqBCBJrBBBKsBEBcsBEBJvBBBdvBBBPVBBJTVBBJYVBBJOWBDJSWBBJQXBBJRYBBJUYBCJWYBBJZbBBJNcBCJZeCBJKjBBJJkBCJKmBBJdoBCJJqBBJbuBCJLvBBJPWBBCTWBBCXWCBCSXBBCYXBBCQYBBCOZBCCRZBBCWZBBCUaCBCLeDBCLfBECZfDBCbjBBCckBECKnBBCKpBBCKrBBCcrBBCbtBBCLuBBCPXBDHTXBCHXXBDHSYBCHYYBCHQZBCHRaBBHWaBBHObBCHYcBEHZgBBHbgBDHLjBBHKkBCHbkBBHKoBBHcoBDHKqBBHLsBCHbsBBHavBBHTZBDNPaBDNSaBDNXaCCNQbCCNUbDCNXcBCNOdBCNMfCBNMgBBNagBCNLkBINblBHNMsBENatBCNTcBEIPdEDIUdDDIXeBDIOfBDINgBEIPgBBIYgBDIMhBLIZhBDIaiBLIZrBFINsBEIOuBBIQgHBFPhCBFRhDBMUhEBFOiCBFQiCBMSiCMGUiDBMXiBBFOjBBFPjCBMRjBKGUjBLGVjDBMYjBBFNkBIFOkBIMPkCHGVkCJGXkCBMZkBHFXlBFGYlBGMXqBDMPrBCMQrBCGYrBFFOsBCFPtBDFQtCDMVtCDMXtBDFSuDCMOvBBF", "OMBCASMCBAPNDBAYNBCANOBDAQOCBAUOEBAZOBBAVPDBAaQBDAMRBDALTBCAbTBCAKVBCAJWBDAcWBCAdXBDAIZBDAeZBDAHcBDAfcBDAGeBDAgeBDAFhBCAhkBKAFlBCAFsBCASNCCKOOCCKQPCDKUPBCKYPCBKVQDBKZQBBKNRBEKVRCBKaTBDKMUBBKLVBDKbVBDKKXBCKcYBDKJZBDKdaBCKIcBDKecBCKHfBCKffBCKGhBBKghBIKFjBCKFnBFKgqBBKGsBCKgsBCKFuBCKhuBCKSPCCEOQCCEYQBCEURBCEXRBDEZRBCEQSCBEVSCCERTBBEVUBBEMVCCEaWBEEMXBBELYBCEbYBDEKZBDEcbBCEJcBCEdcBCEeeBEEIfBDEHhBCEfhBIEGiBKEgpBBEgrBBEHsBCEfsBCEGuBCEguBCESRCBLOSCBLSSBBLYSBCLOTBBLQTBDLUTBBLZTBCLRUBCLWUBCLVVBBLNXBBLMYBCLLaBCLaaBBLbbBCLKcBDLcdBBLJeBELdeBELIiBBLeiBFLHjBJLfpBDLIsBCLesBCLHuBCLfuBCLTSBCDPTBCDSTBCDOUBBDUUBDDXUBBDZVBCDRWBBDVWCCDNYBDDVYBBDMaBCDabBCDLcBBDbdBBDceBFDKfBDDJiBBDdiBFDIjBBDIlBHDenBFDJsBCDdsBCDIuBCDeuBCDTUBBBYUBBBOVBBBQWBBBUXBCBZXBCBVZBBBNbBBBMcBCBZcBCBLdBBBadBCBbeBCBKiBBBJjBBBcjBBBIkBBBJmBCBdnBBBdqBCBJrBBBcsBEBKtBDBJuBCBduBCBPVBBJSVBBJXVBBJOWBBJQXCBJWYBBJUZBBJZZBDJNcBCJLeBFJZeBCJafBBJKjBBJJlBBJcmBBJJoBDJdoBCJKsBBJbtBDJTVBCCYVBBCPWBBCSWBBCXWBCCOXBECQYCBCUaCBCMeCBCagCBCbhBDCJkBBCckBCCKnBBCcnBBCcrBBCLuBCCYWBDHPXBCHSXCDHXYBCHQZCCHWZBBHObBBHUbCBHYcBEHZgBBHLjBBHKkBDHKoBBHcpBCHKqBCHbsBBHLtBBHavBBHPZBDNYZBDNSaCDNWaCDNQbCCNOcBCNUcCBNXdBBNMfCBNMgBDNYgBBNZhCCNajBBNLkBJNbkBINcoBBNKpBBNauBBNMvBBNPcBEIQdHCIOeBDIXeBDIWfBBINgBEIYhBDIMjBMIZjBCIakBEIarBDINsBEIZuBBIQfGBFPgCBFRgDCMUgDBFOhCCFQhBDMUhCCMWhCBFRiDLGWiBCMXiBCFOjBBFPjBCMUjCLGNkBIFOkBIMQkBIGWkBJGXkBDMYkBBFPlBHGYlBIMZlBEFXnBFGaoBDFZpBBMZqBEFOsBEFPsCCMXsBCMRtCDMTtBBGWtBDMYtBDFPuCCFTuDCMXuBCFZvBBF", "SMCBAONBCARNBBAUNBCAPOCBAVODCANPBCAQPBBAYPCBAXQBBAaQBDAMRBDALUBBAbUBBAKVBCAJWBEAcWBDAdXBDAIZBDAeZBDAHcBDAfcBCAGeBCAgeBDAFhBBAhkBKAFlBDAFsBCASNCBKROBDKTOBBKOPCCKUPBCKQQBCKVQCCKYQCCKNRBDKXRBBKWSBBKaTBDKMUBCKLVBDKbVBDKKXBDKaXBBKcZBCKJaBDKdaBCKIcBDKecBCKfeBDKHfBCKGgBDKghBIKFiBDKGmBBKFoBEKgrBDKGsBCKFuBCKhuBCKSOBBETPBCEORCDERRBEEURBCEQSBCEVSBDEXSDCEWTBCENUBCEMWBCEaWBBELYBCEaYCCEKaBCEbaBBEcbBCEdcBCEJdBDEeeBDEIfBDEHhBCEfhBHEGjBDEGnBFEgpBCEHsBCEfsBCEGuBCEguBCESPBDLTRBBLUTBDLOUDBLXUBCLZUBBLQVBCLVVCCLNWBDLMYBDLLaBCLaaBCLbbBCLKcBFLcdBBLdeBELJgBCLehBGLIiBBLHjBJLfoBELesBCLItBBLHuBCLfuBCLSSCBDTTBBDYUBBDOVCBDZVBCDUWBDDXWBCDQXBBDVXCCDNZBCDMbBBDZbBCDLcBBDacBCDbdBCDceBFDKhBCDJiBBDdiBFDIjBBDIlBDDenBFDIqBDDdsBDDJtBBDIuBCDeuBCDSTBBBRVBBBYVBBBOWBBBZXBEBQYBBBXYBBBUZCBBNbBBBMcBBBLdBCBZdBCBaeBCBbfBBBLgBCBJjBBBcjBBBIkBBBJnBBBdnBBBIoBCBdqBCBJsBBBcsBEBKtBCBJuBCBdvBBBSUCBJPWBBJRWBBJYWBBJOXBDJWZBBJUaCBJNcBCJMdBBJLfBBJZfBBJbgBBJLiBBJKjBBJJmBBJcmBBJdpBBJJrBBJKsBBJKvBBJbvBBJSVCBCTWBCCPXBBCRXBDCYXBCCQZBBCXZBBCOaBBCWaBBCUbCBCYbBECagBBCbhBBCckBCCJlBBCcnBBCJoBDCdoBBCcrBBCLtBDCbtBCCSWBDHPYBCHTYBCHYZBCHQaCBHXaBCHObBBHWbBBHMeCBHYfBBHZgBBHbiBCHLjBBHJkBBHKnBBHcpBCHKrBBHbsBBHSZBDNPaBCNTaBCNQbCBNOcBDNUcEBNXdBBNMfCCNYgBBNMhBDNZhCBNaiBBNKkCBNbkBINKlBCNKoBDNcoBBNLsBBNasBENMuBCNPcFDIUdDCIXeBDIOfDBIWfBBIOgCBINhCBIYhBCINiBCIZiBBIajBCIMkBDILlBHIaqBCIMsBCIZsBEINtBDIYuBBIRfFBFQgCBFSgCCMUgDBFPhBCFQhCBMUhCCMWhCBFOiBCFQiBCMRiDLGWiBCMXiBCFPjBBMUjCKGYjCBFNkBEFOkBJMPkCIGWkBIGXkCBMZkBIFXlBGGYlBGMalBFFMnBFFNoBDMNrBCFXrBCMYrBDFPsBCMQsBBGWsBEMOtBDFQtEDMUtBBGVtBDMXtBDFPuBBFUuBCMPvBBMYvBBF", "SLBBARMBBATMBCAOODCAUODBAZOBCANPBDAVPEBAXQCBAaQBCAMRBDALUBBAbUBBAKVBBAJWBDAcWBCAdXBCAIZBDAeZBCAfbBCAHcBDAGeBDAgeBCAFhBCAhkBEAFlBDAhqBEAFrBDASMBBKRNBDKTOBBKUPBDKOQDCKVQCCKZQBCKXRCBKNSBCKQSBBKWSCBKaSBDKMUBBKLVBDKbVBEKKWBDKcYBDKJZBDKdZBDKebBCKIcBDKfdBDKHfBCKggBIKGhBCKFjBCKGmBBKFoBDKhoBCKGrBDKgrBDKFuBCKhuBCKSNBCETPBCERQBEEOSCCEUSCCEYSCCEQTBCEWTCBENUBBEVUCBEMVBEEaVBFELYBCEKZBDEbZBDEcbBBEJcBEEdcBBEedBEEIfBDEfgBHEHhBCEGjBDEGnBEEgoBDEHsBCEfsBCEGuBCEguBCESPBCLTRBBLOUCBLUUBCLXUDBLNVBFLQVBBLVVDCLMZBCLLaBCLaaBCLKcBFLbcCBLddBFLJgBCLehBGLIiBBLHjBJLfnBFLeqBBLesBCLItBBLHuBCLfuBCLSRBBDTSBBDRUBBDOVCDDYVCCDQWBDDUWBDDVXDCDWZBBDNaBCDZaBDDMbBBDLcBBDacBCDbdCCDcfBDDKhBCDJiBBDdiBFDIjBBDIlBDDenBDDIrBCDdrCBDJsBCDdsBDDIuBCDeuBCDSSBBBTTBBBYXCCBOYCBBQZBBBUZCCBXZBBBZZBBBMcCBBLdBGBZdBCBaeBCBbfBBBciBBBJjBBBIkBBBcmBBBJnBBBdnBBBIoBDBcsBEBKtBCBJuBCBdvBBBSTBBJTUBDJRVBBJOZBBJWaBBJZfBBJKjBBJclBBJJmBBJJoBBJdoBBJdqBBJJrBBJcrBBJKsBBJKvBBJSUBBCRWBCCTXBCCPZBBCYZBECOaBBCQaBBCXaBBCUbDBCNdBBCagCBCLjBBCcjBCCJlBBCKnBBCcnBBCdpBBCLtBDCbtBDCSVBEHRYBDHTZBBHPaBBHObBCHMdBBHYdBCHNeBBHZgBBHMhBCHbhBCHJkBBHKmBBHbmBBHKoBBHcoBBHJpBCHcqBBHKrBBHbsBBHSZBCNTaBCNPbDBNXbBDNPcCBNUcDBNOdBDNMeBDNNfBCNYfBBNahBCNMjBBNbjBDNKkCBNKlBBNbnBFNKpBCNcpBBNLsBBNatBBNMvBBNSbBDIRcBCITcBCIPdCDIUdDBIVeDBIXfBBIOgCBIYgBCINhCBIZhBCINiBCIajBKIMkBBILlBHIMpBGINsBEIZtBCIauBCIReECFVfCBFQgCBFSgEBMWgCBFPhCBFRhCBMThCMGVhCBMXhBBFOiCBFQiCBMSiBLGViBMGWiCBMYiBCFOjBBFPjCBMRjBJGWjBKGXjBBMZjBKFNkBBFOkBIMPkCHGXkBHGYkBIMMlBEFNlBDMNoBEFPrBCMQrBBGXrBDMOsBEFQsCBMYsBEFPtCDFRtDBMUtBBGWtBDMRuBCFSuECMXuBCFZvBBF"] }, "front.high": { ox: -9.333, oy: -15.667, cw: 0.7391, ch: 0.75, colors: ["#f3e8a6", "#f5e782", "#f7e362", "#f8e772", "#f4eaaa", "#f7e898", "#f8e686", "#f5e26f", "#f9e26c", "#f9e37b"], alphas: [0.029, 0.035, 0.042, 0.127, 0.042, 0.06, 0.079, 0.028, 0.057, 0.05], frames: ["FQBBAIHBBCMOBBEGQBBFKJBBD", "MOBBALNBBBKIBBJFPBBJGPBBFMNBBGJQBBG", "KGBBCLMBBCFOBBEMMBBIJOBBFJPBBD", "LKBBHLPBBAKPBBEFNBBJNPBBJLLBBIJOBBFJNBBD", "LOBBBLJBBCKOBBJJMBBDNNBBD", "LNBBELIBBJNMBBJJKBBINLBBGKNBBG", "JJBBCNJBBCNKBBIKMBBI", "NIBBJKLBBG", "NGBBHKKBBI", "OOBBE", "QOBBBOMBBF", "OKBBBPNBBBNRBBEOLBBGQNBBG", "PMBBHQMBBJOJBBFNPBBF", "RQBBANOBBB", "PJBBHRQBBALOBBBNMBBC", "TOBBHNKBBALMBBBHPBBBRPBBI", "TNBBBLLBBCROBBC", "HNBBHLKBBBRNBBCKPBBI", "LJBBBMJBBIKOBBF", "GMBBAKMBBAMIBBEKNBBG", "TNBBHGLBBEKMBBF", "RPBBAKKBBBJOBBCMNBBIKLBBF", "GOBBHJMBBAKKBBBJNBBCMMBBG", "KIBBCGNBBCJLBBGMLBBD", "JJBCHKQBBBKPBBEMKBBG", "MIBBBMJBBCIQBBEIRBBFKOBBG", "NHBBHKOBBCIQBBJKNBBDIPBBD", "KMBBDIOBBD", "KKBBBKLBBDIMBCD", "UQBBBKJBBEIMBBCKOBBEKKBBGILBBD", "UPBBEGSBBEKIBBIKMBBGIKBBD", "LHBBHUOBBHMQBBAKHBBCKKBBJIIBBGKLBBGGRBBG"] }, "front.max": { ox: -12.333, oy: -19.167, cw: 0.7581, ch: 0.75, colors: ["#acebf9", "#b1eaf9", "#abeaf9", "#aeebfa", "#acebfa", "#aceffc", "#aaeaf9", "#afebf9", "#aeeaf9", "#aeedfb"], alphas: [0.106, 0.056, 0.14, 0.076, 0.296, 0.667, 0.192, 0.043, 0.032, 0.46], frames: ["MMBBIGOBBIKOBBIJFBBHLFBCHIGBBHKGBBHOGBCHHHBBHNHBBHPHBCHUIBBHHKBCHWKBBHPLBBHZLBBHHNBDHLNBBHYNBBHIOCBHYPCBHUQBBHRRBBHJVBBHYOBBBUPBBBNQBBBMFBCDNGBBDHIBBDPKBBDMLBBDOLBBDWLBBDLMBBDKNBBDGPBBDQSBBDUSBBDNFBBAJGBBAHJBBAPJBBALLBBANLBBAINBBAFPBBASQBBAIHBBCMHBBCOIBBCKKCBCKMBBCRSBBCJHDBGIIBBGNIBBGKJCBGMKBBGKLBBGJNBBGZOBBGVQBBGNRBBGJICBEIJCBEOJBBEIKBDEVPBBELICBJMJBBJJKBDJNKCBJNJBBF", "IGBBIWIBBIMMBBIKOBBIQOBBIQQBBIUQBBIMWBBIJFBBHLFBCHKGBBHNGCCHPHBFHHKBCHNLCBHVLBBHLMBCHFNBBHHNBCHIOBBHROBBHYOBBHZPBBHZVBBHNWBBHMGBBBGPBBBRQBBBJSBBBYVBBBHIBBDOIBBDMLBBDUMBBDINBBDKNBBDSOBBDYTBBDMFCBAJGBBAIHBBAKHDBAHJBBALLBBAVNBBAZOBBAFPBBAQPBBAJTBBAIIBBCKKDBCIMBBCKMBBCJHBDGIJBDGKJCBGOJBBGKLBBGVMBBGJNBBGNOBBGRPBBGKICBENIBBEMJBBEJKBBENKCBEMIBBJNJBBJJLBCJ", "UKBBISMBBIUOBBILFBBHQGCBHUIBBHPJFBHWJBBHRLBBHFNBCHRNBBHYOBCHZPBBHJRBBHYRBBHNTBBHZTBBHMUBBHTVBBHVKBBBOLBBBSLBBBGPBBBGTBBBVIBBDZOBBDMFCBAUJBBANLBBAQMCBAFPBBAJQBBCYSBBCMTBBCVJBBG", "UMBBIaQBBIYUBBIKWBBIWWBBIQGCCHNHBBHQIBBHTIBBHVIBCHPJBBHUJBBHWJCBHQKBBHWKBCHYKBCHVLBDHXLBBHZLBDHFNBCHHOBCHaOBCHGQBCHTQBBHZRBCHQTBBHXUBCHNVBBHWVBBHLWBCHMXBCHVXBBHTYBBHRKBBBWMBBBKVBBBRICBDSJBBDYMBBDJOBBDGPBBDUPBBDMQBCDZQBBDSRBBDRSBBDYSBBDPUBBDOVBBDNWBBDVWBBDUXBBDSYBBDMFCBATJBBAXMBBAJNBBAVOBCAFPBBAZPBBAUQBBATRBBARTBBAXTCBAWUBBAPVBBANXBBATXBBARYBBAQJBBCZOBBCSSBBCXSBBCQUBBCOWBBCUWBBCQYBBCRJBBGWNBCGURBBGYRBBGWTBBGQVBBGYNBBEWPBBEVQBBETSBBEWSBBESTBBERUBBEVVBBETWBBENYBBEXNBBJYOBDJXRBBJVTBCJTVCBJPWBBJOXBBJQXDBJPYBBJXOBDFWQBCFVRBCFUSBDFTTBCFSUBDFRVBCFQWBBFPXBBFOYBBF", "IWBBIRHBBHJLBBHYMBBHFNBDHHNBBHVNBBHZNBBHaOBBHGPBBHPPBBHUPBBHZPBDHTQBBHSRBBHRSBBHQTBBHIUBBHLUBCHPUBBHXUBCHNVCBHWVBBHNWBBHMXBCHUXCBHTYBBHWMBBBGOBBBKVBBBXMBBDMNBBDVOBBDZOBBDUQBBDKUBBDWUBBDVWBBDRYCBDMFCBAWNBBAMOBBAVPBBATRBBAYSBBAKTBBARTBBAXTBBAQUBBAPVBBAUWBBANXBBATXBBAURBBCSSBBCXSBBCWTBBCOWBBCQYBBCWOBCGVQBBGYRBBGSTBBGQVBBGTWBBGOXBBGNYBBGYNBCEYQBBEVRBBEXRBBETSBBEWSBBERUBBEVUBCEUVBBESXBBEXNBCJYPBBJWQBBJUSBBJVTBBJSUBBJUUBBJTVBBJPWBBJQXCBJOYCBJXPBCFWRBBFVSBBFTTCBFTUBBFRVCCFQWBBFPXBBF", "MKBBIaOBBIISBBIUUBBIJIDBHKJCBHGMBEHFNBDHHNCBHJOBCHHPCBHHRBBHLTBBHYPBCBIRBBBMFBBDMLBBDHOCBDKSCBDKTBBDUVBBDNFBBAKRBBALVBBA", "IIBBIGOBBIYOBBIWUBBIQWBBINDBBHPDBBHREBCHSFBBHJHBBHUHBBHVIBCHHJCBHHKBBHPLFBHIMBBHNMBCHFNBDHHNBBHJNBBHLNBBHKOBBHGPCBHJPBBHLPBBHQPEBHPQBBHVQBCHLRBBHNRBBHWRBBHJUBFHVUBCHRVEBHIWBBHPXBBHOYBBHUQBBBKSBBBMSBBBMEBBDTGBBDIKBCDOKCBDUKBBDMMBBDGNBBDINBBDKNBBDJOBBDIPBBDKQCBDQQBBDSQCBDKRBBDORBBDWSBBDKTBBDTUBBDQVBBDPWBBDKXBBDODBBAQEBBALFBBAJIBCAUIBBANLBBAJMBBAHOCBAKPBBARQBBAPRBBAURBBANSBBAMTBBAWTBBARUCBAUUBBAKVBCAPVBBAOXBBAKYCBANEBBCKGBBCSGBBCNKBBCKMBBCOQBBCOSBBCKUBBCQUBBCOWBBCNYBBCOECBGMFBBGOFBBGQFBBGKHBBGTHBBGNJDBGUJBBGQKBBGSKCBGMLBBGLMBBGQRBBGTRBBGLSBCGNTBBGRTCBGVTBBGLWBCGNXBBGNFBCEPFBBELGCBEOGBBERGBBELHBBEKIBBENICBETIBBEJKBCEMKBBERKBBESRBBEVSBBEQTBBETTBBEPUBBELVBBEOVBBEPGCDJMHDBJRHCBJLICBJSIBCJKJBDJMJBBJQJBBJLLBBJRRBBJPSBBJUSBCJOTBBJLUCBJNWBBJMYBBJRIBCFLJBCFTJBBFQSEBFPTBBFNUCBFMVCBFMWBCF", "aOBBIKQBBIWUBBIIWBBIOYBBINDBBHPDBBHLFBBHRFBBHJHBCHUHBBHVIBCHNLBBHQLEBHIMBCHFNBBHJNBBHLNCBHFPBBHLPBBHQPGBHZPBBHPQBBHVQCBHKRBBHNRBBHVRBBHLSBCHKTBBHTUDBHXUBBHJVBBHQVBBHTVBBHJXBBHPXBBHMEBBBQEBBBUIBBBKOBCBMSBBBWSBBBODBBDOKCBDUKBBDJMBBDMMBBDONBBDQQBBDTQBBDORBBDWRBBDNSBBDWTBBDRUCBDKWBCDPWBBDOXBBDJYBBDLYBBDKGBCASGBBATHBBAJJBBAPJBBAQKBBALMBBAOMBBAKNBBALOBBALQBBARQBBAPRBBAOSBBAMTBBARTDBAQUBBAKVBBAPVBBAKYBBANYBBANEBBCQFBBCOJBBCUJBBCNKBBCSKCBCMLBBCKMBBCSQBBCUQBBCUTBBCKUBBCLWBBCOWBBCOECBGMFBBGOFBBGLGBBGRGBBGKIBBGNIBCGTIBBGJKBCGMKBBGNTBBGVTBBGLVBBGOVBBGLXBBGNXBBGNFBCEPFBCEMGBBEOGBBEQGBBELHBBESHBBEMIBCEOICBEKJBBEQJBBESJBBERKBBELLBBEQRBBEPSBBEVSBBEQTBBELUBBEPUBBEMHGBJLIBDJQIDBJTJBBJKKBCJRRECJQSBBJOTBCJMUBFJNWBBJRJBBFPTBBFNUBCF", "KGBBIKIBBIYMBBIYQBBISSBBIYUBBIKFCBHNFBBHMGBCHNHBCHTHBEHMJBBHIKBBHUKBEHHLBBHJLBDHVLBBHXLBHHLMBBHFNCBHKNBBHYNBCHIOBBHKPBBHTPBDHZPBBHUQBCHYSBBHTTBCHXTBCHWVBBHKYBBHKMBBBGOBBBaOBBBUSBBBYTBBBMFBBDLGBBDUHBDDMIBBDOIBCDVIBBDWJBBDLKBBDKLBBDIMBCDTOBBDTSBBDXSBBDWTBCDUWBBDJYBBDLHBBAKJCBAVKCBAILBBALLBBAWLBBAHMBEAVMBCALNBBAVRBBAUVBBAVWBBALIBBCJKCBCUOCBCWPBBCVQBBCUTBCCVJBBGWMBDGUPCBGWQBBGVSCBGVTBDGWRBBE", "SGBBIGKBBIYMBBIKOBBIKQBBILFBBHNFBBHKGBBHPGBBHRGBBHJHBBHTHBDHWJBBHUKBBHXLBCHFNBCHPNBBHYNBBHJPBCHRPBBHZPBDHGRBBHLRBBHPRBBHTRBCHNTBBHXTBBHPUCBHRVBCHTVBBHUWBBHFXIBHQGBBBOMBBBQOBBBYOBBBSQBBBYSBBBKYBBBMFBCDLGBBDNGCBDKHBBDUHBDDVIBBDTKBBDKMBCDaOBBDGPBBDHQCBDKRBBDFSBBDUSBBDETBBDOTBCDWTBDDEVBBDQVBBDUVBBDFWBBDJYBBDSHBBAIIBBAHJBBASJBCAVKCCAGLBBAKLFBATLCBAJMBDAPMBBAVMBBAQNBBAXNBBAROBBASPBBAYPBBAHRDBAURBBAMSBCAXSBBAUTBCANUBBAPVBBAVWBBANXBBASIBBCIJBCCHKBBCMKBBCGMBBCIMBBCGOBBCXOBBCIPBBCTQBBCGSBBCLSBBCEUBBCOVBBCGWBBCIWDBCQXBBCLHCBGJIBEGRJBCGVJBBGKKCBGNKBBGHLCBGHMBBGQMBBGUMBBGWMBBGGNBBGINBBGRNBBGVNBBGHPBBGTPBBGVRBBGXRCBGKSBBGWSBBGVTBCGNVBBGHWBBGLWBBGOXCBGNHFBEKIBCERIBBEQJBBEOKBBEPLBBESLBBETMBCEUNBBEWNBCEHOCBESOBBEXPBBEUQBBEWRBBEHSDBEFTCBELTBBEFUBCEMUBBEJVCBEVVBBEQWBBELIGBJLJDBJPKCBJRLBCJSMBCJHNBBJTODBJWPBBJVQBBJXQCBJVSBBJGUBCJIVBBJLVCBJMWEBJOJCBFQLBBFUPCBFWQBBFHTECFLUBBFHVBBF", "MGBBISGBBIKMBBIOMBBIWMBBIKQBBIMQBBIWSBBIQUBBIQYBBINFBCHOGEBHJHDBHTIBBHHJBBHJLBBHLLDBHULBBHIMBBHVMBBHFNBCHJNBEHPNBBHYNBBHQOBBHHPBCHPPBBHRPBBHZPBDHIQBBHSQBBHGRBBHLRBBHTRGBHFSBBHXSBBHNTCBHPUBBHEVBBHRVBDHFWBCHGXGBHLYDBHGOBBBMSBBBOYBBBMHBBDIIBBDSIBDDIKDBDTKCBDGLBBDILBBDHMBBDPMBBDUMBBDQNBBDROBBDaOBBDIPBBDSPBBDTQBBDKRBBDORBBDLSBBDNUCBDQVBBDJWBBDVWBBDMXBBDJYCBDPYBBDSHBBAJIBCAIJBBATJBBALKBBAHLBBAKLBBAOLCBATLBBAGMBBAJMBBARNBBAVNDBAYPBBAUQBBAHRDBAGSBBAFTBBAEUBBAFVBBAPVBBAGWBBAKWBBAQHBBCKIBBCHKBBCMKCBCGNBBCINBBCUNBBCWODBCLQBBCMTBBCHWCBCLWBBCNHDBGLIBBGRJBBGSLBBGQMBBGTMBBGHOCBGYQBBGHSBBGKSBBGLTBBGJVCBGOVBBGMWBBGNXCBGQXBBGRHBCEMIBCEKJBBENJBBEQJBBEOKBBERKBBEHNBBETNBBESOBBEVOBBETPCBEXPBCEVQCBEISCBEGTBBEFUBBEMUBBEGVBBEIVBBELVBBENVBBEQWBBEPXBBENIEBJLJBBJOJCBJPKCBJQLCBJRMCBJSNBBJTOCBJWPBBJHTBBJKTBCJGUBBJJUBBJLUBBJHVBBJMVBBJNWDBJVPBBFITCBFHUCBF", "OKBBINHDCHUHBCHQICBHTIBBHMJCCHRJCBHJKBCHKLCBHVLCBHLMBBHPNBBHYNBBHQOBCHUOBCHLPCBHRPDBHYPCBHMQCBHYQBBHNRBBHXRBBHOSBBHWSBBHPTGBHQEBBBUGBBBKIBBBSIBBBLOCBBYOBBBMSBBBYSBBBSUBBBVUBBBKYBBBMFBCDQFBBDMIBBDLKBBDMLBBDOLBBDYLBBDVMBBDPOBBDaOBBDRQBBDXQBBDORBBDPSBBDVSBBDJYBBDNFDBANGBBARGDBALHBBATHBBALJBBAPMBBAWMBBAYMBBALNCBAVNBDANPBBAPPBBAXPBBASQCBAWRBBAQSBBASSBBAUSBBAVTBBAOGBBCQGBCCMHBBCSHBBCKJBCCMMBBCOMBBCQQBBCUQBBCTSBBCPGBBGRHBBGLIBBGNLBBGXLBEGONBBGWNBBGNOBBGMRBBGRSBBGNMBCEOOBDEWOBDEPQBCEVQBCEQRFBE", "WIBBIQKBBIQOBBIGQBBIaSBBIGWBBIRECBHNFBBHVFBBHVHBCHTICBHJJBBHRJDBHPLBEHWLCBHHMBEHVMBCHYMBEHUNBBHIODBHIPCBHMPBDHQPCBHZPBDHKQCBHNQBBHFRBBHLRBBHDTBBHXTDBHWUBBHEVCBHTVBBHHWBBHRWBBHJXHBHUOBBBYSBBBIWBBBKYBBBQEBBDMFBBDOFBBDUHBBDKIBBDSIBBDPKBBDILBBDINBBDaOBBDSPBBDHQDBDYRBBDZSBBDUUCBDGVBBDSVBBDJWBBDOWDBDJYBBDRFBBAUFBBAMGBBALHBBATHBBAMIBBARIBBAQJBBAWMBBAJNDBAONBBAXNBDAVOBBANPBBAPPBBATPCBARQBBAYQBBAKRBBANRCCAESBBANTBBAVTCBAEUBBAHVCBARVBBANWBBAQFBBCOGBBCVGBBCQIBBCMJBBCJKBBCOLBCCMNBCCQQBBCXQBBCGRBBCMSBCCETBBCOTBBCUTBBCTUBBCQVBBCMWBBCPFBBGSFCBGNGBDGUGBBGMHBBGOHBBGSHBBGLIBBGKJBBGPJBBGOKBBGIMBBGKMDBGXMBBGWNBBGNOBBGVPBBGOQBBGSQCBGWQBBGIRCBGFSBBGPSBBGXSBBGFUBBGSUBBGJVBBGKWCBGPGBBERGDBEQHCBEPIBBELJBBENJBBEKKBBEJLBCEMLCBENMBCEOOBCEWOBCEPQBCEUQBBEHRBBEQRCBEXRBBEGSBDELSBDERSBBEFTBBEPTBBETTBBEKUBBEMUBBERUBBEPVBBEQGBBJPHBBJOIBCJLKDBJKLCBJVQBBJSRDBJWRBCJHSEBJQSBBJSSBBJVSBBJHTCCJKTBBJJUBBJNUCCJQUBBJKVDBJVRBBFTSCBFJTBBFQTDBFPUBBF", "WIBBIIOBBIGQBBIMQBBISQBBIaQBBIWUBBIRFCBHMHCBHRHGBHLIBCHRIFBHKJBBHQJCBHJKBBHPKBCHILBBHOLBBHHMBCHJNFBHJOBBHTOBBHHPBBHVPDBHZPBCHTQBBHFRBBHLRCBHORFBHDTBBHWTCBHVUBBHFVBBHSVCBHHWBBHPWCBHJXHBHOGBBBMIBBBKKBBBOMBBBaOBBBYQBBBESBBBUUBBBIWBBBUFBBDMMCBDINBBDVOBBDYOBBDHQEBDVQBBDXQBBDNSBBDEUBBDTUBBDGVBBDJWBBDNWCBDJYCBDTFBBAPGBBAUGCBAPICBAPJBBANLBBAUQBBAWQBBAGRCBATRBBAMSBBAOSBBAXSBBANTBBAVTBBAHVBBAQVCBAMWBBATGBBCOKBBCKRBBCETBBCFUBBCRUCBCIVBBCQGDBGQHBBGNIBBGMJBBGOJBBGLKBBGJLBCGIMBBGKMCBGIRCBGURCBGXRBBGFSBBGPSCBGSSCBGWSBBGMTBBGOTBBGUTBBGGUBBGJVBBGKWCBGOHCBEOIBBEMKCBEKLBBEMLBBEGSBCELSBDERSBBEUSCBEFTBBEHUEBEMUCBEQUBBEOVCBENJBBJLLBBJWRBBJHSECJPTFBJOUBBJKVEBJPUBBF", "aQBBIUYBBIWJBCHVKBBHTMBBHZMBBHMOBBHTOBBHHPBBHKPBBHSPBBHaPBBHQSBBHaSBBHNTBBHPTBDHVVCDHQWBBHTWCBHXWBBHRXBBHKYBBHUMBBBKOBBBMQBBBSQBBBITBBBOTBBBSWBBBaYBBBLQBBDQTBBDWUBBDbUBBDUVBBDRWBBDYWBBDbWBBDVLBCAYLBBAUOBBAaOBBATPBBAORBBARRBCAZRBBAXTBDAVUBBAYUBCAbVBBAXXBBAVYBBAYMBBCUNBBCXSBBCaXBBCZYBBCWLBBGVNBBGZNBEGLPBBGUPBBGTQBBGSRBCGZSBBGRTBBGWTBBGYTBBGaTBDGQUBCGUUBBGZUBDGTVBBGYYBBGXLBEEWMBBEYNBGEVOBBEXRBBEWSBBESTBBEUTCBEZTBBERVCBEaWBBEYXCBEWYCBEWNBFJVPBEJXPBCJUQBDJTRBEJRUCBJ", "WIBBIMOBBIIQBBIMQBBIOQBBIUWBBIMEBBHNFBBHOGBCHJHBBHWHBBHNJBBHUJBCHWJBCHHKBCHJLBBHVLBBHYLCBHMMBBHUMBBHZMBBHHNBBHJNBBHLNBBHTOBBHRPBBHaPBBHRRBBHHTBBHJTBBHPTBDHGUBBHXUBDHVVCBHQWBBHWWBCHRXBBHVXBBHMKBBBOOBCBSQBBBORBBBQSBBBKTBBBaYBBBLEBBDNIBBDIJBBDJMCBDVMBBDMNBBDUNBBDaOBBDQTBBDWUBBDbUBBDUVBBDYVBBDRWDBDbWBBDLFCBAKGBCANGBCAMJBBALKBDAKLBBAIMBBAVNBBAZNBBAUOBBATPBBAZPBDANRBBARSBBAXTBBAaTBBAVUBBAYUBBAZVBBAbVBBAYWBBAZYBBAJIBBCIKBBCYMBBCSRBBCUUBBCZWBBCLGCBGKIBBGMIBBGLJBBGKKBBGILBBGWLCBGZOBBGUPBBGTQBBGZSBBGRTBBGWTBBGYTBBGQUBCGZUCBGTVBBGaVBDGXXBBGWYBBGYYBBGLHCBELIBBEJJCBEJKBBEWMCCEYNBGEVOBBEXOBCESSBBEWSCBEUTCBEZTBBETUBBERVCBEYXCBEXYBBEWOBEJVPBEJUQBDJXQBCJTRBDJSTBCJRUBBJ", "KMBBIOOBBIaOBBIYQBBIUUBBIMEBBHNFBFHOGBCHJHBBHWHBBHHLBBHJLBBHLLBBHYOBBHXPBBHZPBBHGRCBHJRBBHVRBBHTTBBHWIBBBOPBBBKRBBBVSBBBXSBBBWYBBBLEBBDKGBBDJIBBDIJBBDMKBCDKLBBDOLBBDIMCBDYPBBDLFCBAKHBBALJCBAIKBBALKBBANPBBAXTBBAMGBBCMIBBCXOBBCLGBBGMHBBGKIBBGJJBCGKKBBGILBBGLHBCEKJBBE", "OIBBIUUBBIWHBBHXLCBHNMBBHHOBCHFPBBHJPBBHKQCBHXQBBHNRGBHTSCBHTTBBHFVBDHUVBBHGXBBHTXEBHSYCBHXYBBHKPBBBEQBBBVQBBBUWBBBUYBBBWIBBDGPBBDFQBBDHQCBDTQBBDERBBDMRBBDURBBDPSBBDFUBBDRYBBDVYBBDNNBBAVPBBAGQBBAJQBBAUQBBALRBBAXRBBAOSBBATUBBAGWBBAHXBBALXCBASXBBAQYBBAKRBBCQSBBCHWBBCLWBBCKXBBCLYBBCWYBBCFRBDGHRDBGNSBBGPTBBGSUBBGLVBBGTVBBGMWBBGNXBBGRXBBGKYBBGMYBBGGRBFELSCBERSCBEOTBBEQTBBESTBBEIWBDEKWBBENWBBETWBBEOXBBEQXBBEJYBBEPYBBEHSEEJLTDCJRTBEJOUDDJMVCBJSVBCJJWBCJPXBBJNYCBJ", "KOBBISQBBIESBBIWSBBIUUBBIUWBBISYBBIKFBFHJGBBHOGBCHLHBDHPHBDHWHBBHJIBEHHJBDHVJBBHKLBBHJNBBHHPBBHSPBBHVPBBHJQEBHNREBHTRBDHFVBDHUVBBHGXCBHTXBBHWIBBBKKBBBOKBBBVOBBBMPBBBUPBBBGQBBBGWBBBVYBBBMFBBDLGBBDIIBBDOIBCDSOBBDFQBBDHQCBDQQBBDERBBDMRBBDSRBBDQSBBDRYBBDWYBBDLFBBAJHBBAIJBBAILBBAMLCBATNBBAVNBBALPBBAXPBBAHRBBALRBBAPSBBAFUBBATUBBAHWBBALXDBASXBBALYBBAQYBBANGBBCMIBBCIKBBCLKBBCNKBBCUNBBCKRBBCOSBBCIWBBCLWCBCIYBBCMGBCGNHBBGLLBBGRQBCGFRCBGIRCBGFSBCGMSCBGSSBBGGTBBGIVBBGTVBBGNWBBGIXBBGKXBCGOXBBGRXBBGMYBBGNIBCEMJBCEGSBBERSBBEHTBBEOTDBESTBCEGUBCEHVBBEJVBBEKWBBEOWBBERWDBEQXBBENYDBEHSFBJITGCJRTBDJHUBBJOUDCJKVEBJSVBBJJWBDJPWCBJPXBBJ", "OKBBIQOBBIWQBBIQSBBIYSBBIUUBBIMFBBHJGCFHOGBEHLHBDHPHBCHWHBBHIIBBHUJBBHTKBBHJLBBHNLBBHMMBBHXNBBHNQBBHITBBHXTBBHWIBBBSKBBBMNBBBQNBBBYTBBBLGBBDNKBBDKLBBDMLBBDLMBBDRSBBDXUBBDWYBBDLFBBANGBCAIJBDASLBBALNBBARTBBAMGBDCNIBBCLKBBCMJCBGMKBBGLLBBGVLBBGRNBCG", "SEBBIUGBBIYMBBIOOBBIYQBBIKSBBIUYBBIRDBBHQEBBHPFBBHSFCBHVHCBHLIBCHKJBBHQJBCHXJBBHJKBCHPKBBHSKBBHNLBEHRLBBHTLBBHXLBDHKMBBHMMBBHUMBBHVNCBHIQBBHUSBBHNTBBHFXBBHNGBBBKKBBBOKBBBQLBBBRQBBBXQBBBKTBBBVYBBBTGBBDWJBBDTKBBDXKBBDULBBDLMBBDWOBBDWTBBDOGBBAMHBBARHBCAPICBAWIBBAOJCBASJCBARKBBAKLBBAMLBBAVMBBARPBBAXRCBAWYBBAREBBCUHBBCSIBBCNKBBCUKBBCQFCBGPGBBGSGBBGQHBBGVIBBGNJBBGRJBBGUJBBGWKBBGVLBBGQGCBENHCCESHCBEMIBDETICBELKBCEVKBBEWLBCEPHBBJVJBBJ", "SEBBIUGBBIYMBBIUQBBIWQBBISSBBIUWBBINDBBHRDBBHKFCCHSFCBHJGBCHVGBCHKHBBHWHBBHRKBCHJLBBHTLBBHXLBDHIMBBHKMBBHMMBBHUMBBHVNCBHYOBBHJPBCHNQBBHOSBBHXTBBHHVBBHWVBBHFXBBHWYBBHMEBBBOEBBBQEBBBMGBBBOKBCBSKBBBKQBBBSRBBBWRBBBNEBBDPEBBDTGBBDKIBBDQJBBDWJBBDJKBBDLMBBDXOBBDMFCBANGBBALHCBAUHBBAJIBCAPIBCAWIBBANJCBARJBBAKKBCANKBCATKBBAULBBARMBBAVMBBAYPBBAREBBCLIBBCQIBBCKJBBCSJBBCUKBBCMLBBCOFDBGOGBBGSGBBGOIBBGVIBBGLJBBGTJBBGWKBBGVLBBGRFBBENHBCEPHDBETHBBEMIBDERIBBEUJBBELKBCEVKBBEWLBCEPGDBJOHBBJSHBCJTICBJVJBBJ", "KGBBIWIBBIKKBBIYOBBIWYBBINDBBHMEBCHKFCBHNFBDHJGBFHOGBDHSGBBHMHBBHPHCBHTHCBHKICBHQIBBHVIBCHRJCBHWJBBHNNBBHFPBBHXPBCHHRBBHWRBBHUUBBHFXBBHKNBBBUOBBBOQBBBQFBBDPGBBDSHBBDKJBBDYNBBDSOBCDWOBBDWSBBDOFCBAQGCBARIBBAUIBCATJBBAJNBBAJRBBASIBBCRHBBGTIBBG", "UIBBIYKBBISOBBIUSBBIWYBBIQHEBHPIBEHVJCBHWKCBHZLBBHQMBBHJNBBHRNBBHbNBCHTOBBHFPBBHUPBBHXPEBHHRBBHLRBBHNUBBHYUBBHNWBBHFXBBHONBBBUTBBBTIBBDUJBBDQLBBDRMBBDaMBBDUOCBDXOCBDaOBBDKTBBDYVBBDSIBBATJBBAVKBBARLBBASNCBAXNEBAWPBBAQIBBCQKBBCUKBBCWLBBCWOBBCZOBBCRIBBGVLBBGXLCBGZMBBGUNBBGWNBBGQJBBERKBBETKBBEULBBESMBBEXMCBEVNBBESJBDJTMEBJRJBBFTLBBF", "QMBBIWUBBIQHFBHPIBEHVICBHXJBBHQLBBHZLBBHRNCBHbNBFHTOBBHFPCBHVPCBHKRBBHWRBDHGSBBHNTBBHXTBFHaUBBHVWBBHFXBBHYXBBHUYBBHYKBBBUOBBBHQBBBNSBBBFWBBBaYBBBSIBBDQKBBDRMBBDVOBBDKQBBDURBBDaRBBDNUBBDYVBCDaVBDDYYBBDTIBBAWJBBARLBBAaMBBATNCBAWOBBAaOBDAXPDBAZQBBAHRBBAXSBBAZTCBAVYDBAQIBBCUIBBCXKBBCSMBBCaNBBCXOBBCXQCBCaSBBCYUBBCRIBBGQJBBGTJDBGRKBBGTKCBGWKBBGYLBBGZMBDGVNBBGYOBBGXRBBGZRBCGYTBBGZUBFGVKBBEULBBEXLBBEWNDBEYRBCERJCBJSKBCJTLBCJVLCBJUMCBJXMCBJWMBBF", "WIBBIUMBBIUUBBISGBCHRHBBHTHBBHVIBBHPJBBHTJBBHWJBBHULBBHVMBCHZMBCHaNBBHWOBBHbOBEHFPBBHHPBBHXPBBHZPCBHGQBBHLQBBHZQBBHWRBCHXTBEHNUBBHaUBBHYVBDHFXBBHUYBBHUIBBBUKBBBaOBBBUPBBBMRBBBFWBBBWYBBBYYBBBTIBBDXKBBDYLBBDWNBBDXOBBDYPBBDKQBBDXQBBDaQBEDNSBBDVUBBDaVBEDVYBBDXYBBDUJCBAVKCCAXLBBAYMBBAXNBBAKOBBAHRBBANRBBAXRBCAZRBBAYUBBAZWBDAWMCBCYNBBCYQBBCYTBBCYOCBGYRBCGZSBBGZVBBGZTBCE", "KKBBIYQBBIGSBBIKSBBIUSBBIRHBBHNJJBHWKBBHJLBBHXLCBHIMBBHHNBDHZNBBHGOBBHOPIBHXPBBHGRBBHKRCBHJSBBHVTBBHFXBBHMQBBBVSBBBUTBBBLKCBDVKBBDWLBBDINBBDRODBDGPBBDWPBBDYPBBDHQBBDLQBBDNQBBDHSBBDNKBBAPKBBAUKBBALLBBAJMBBAUOCBAXOBBAFPBBALPCBAZPBCAJRBBAISBBAZSBBANTCBAOKBBCRKBBCTKBBCKLBBCYMBBCSNBBCIOBBCMOFBCWOBBCYOBBCKQBBCQKBBGSKBBGMLBBGOLBBGULCBGTNBBGZOBBGKPBBGNPBBGHRBBGNLBBEKMBBEXMBCEJNBBEMNBBERNBBEUNCBEYNBBELOBBEIPBBEJQBBEPLBBJRLBBJTLBBJLMBBJSMBBJVMCBJKNBCJNNEBJWNBBJIQBCJQLBCFSLBBFMMEBFRMBBFTMCBFLNBBFJOBCF", "KGBBISGBBIIIBBIIKBBIGMBBIaMBBIMQBBIYQBBIGSBBIOSBBIIUBBIKUBBILFDBHLGBDHOGEBHJHBBHMHBBHPHCBHSHECHQICBHWICBHHJBDHKJBCHMJFBHTJEBHJKBCHLKBBHWKBBHILBCHXLDBHZNBBHGOBBHHPBBHNPEBHVPDBHZPBBHLQBCHGRBBHKRBBHNRBBHJSBCHHTBBHLTBBHVVBBHFXBBHKIBBBMKBBBOQBBBURBBBKSBBBNSBBBVUBBBKHBBDVKBBDWLBBDHMBBDINBBDHOBBDQOGBDGPBBDMPBBDYPBBDHQBBDZQBBDHSBBDRHBBARJCBANKDBAUKBBAKLCBAJMBBAZMBBAHNBBASNCBAOOCBAFPBBALPBBAKQBBAHRBBAJRBBAVRBBAKTBBAQKEBCYMBBCUNBBCLOBBCNOBBCWODBCKPBBCORBBCISBCCMLDBGVLBBGKMBBGQNCBGIOBBGMOBBGZOBBGULBBESMBBEWMCBEJNBBEMNBBEONCBEVNBBEYNBBEKOBBEIPBBEPLBBJRLBCJTLBCJLMBCJUMCBJNNBBJWNCBJJPBCJIQBCJQLBCFSLBBFMMEBFKNBBFJOBBF", "OGBBISGBBIWIBBIMMBBINFBBHPGDCHKHBBHSHEBHVIBBHZJBBHHKBIHNLBBHYNBBHGOBBHXOBBHIPBBHVPBBHYPCBHHTBBHIUBBHFXBBHNKBBBUPBBBKQBBBOQBBBVSBBBMFBBDOOBBDYOBBDGPBBDLQBBDIRBBDKRBBDGUBBDFPBBAOPBBAIQBBANQBBALRBBAVTBBAZOBBG", "OIBBIYMBBIGOBBIMQBBIWQBBISSBBINFBBHPHFBHNIBCHLJCBHUJBBHJKBCHVKCBHXLBBHYNBBHHOBCHIPCBHXPBBHZPBBHHRBBHTRCBHWRBCHNSBCHOTDBHMFBBBKKBBBFOBBBISBBBWTBBBPIBBDTIBBDUKBBDIMBBDIOBBDXOBBDGPBCDKPBBDWPBBDYPBBDHQBBDNQBBDUQBBDRSBBDXSBBDOJBBATJBDALKBBAULBBAXNBBAYOBBAFPBBALPDBAVPBDATQBBANRBBARRCBAQSBBAXTBBAUUBBAQICBCMKCBCXMBBCMOBBCWOBBCGRBBCPJBBGOKBBGKLBBGSLBCGVLCBGJMBBGTMBBGINBBGJOCBGNOCBGVOBBGZOBBGOPBBGTPCBGSQBBGOSCBGSIBBEPKBBESKBBELLDBERMBCEUMBBESNBBEWNBBELOBBEPOBCEOQBBERQBBEQRBBEQJBBJSJBBJOLBBJRLBBJQMBBJWMBBJJNBBJLNBBJNNDBJTNBBJUOBBJSPBBJRJBCFQKBCFPLBCFKMFBFVMBCFKNBBFMNBBFQNBEFUNBBFRODBFRPBBFPQBCFORBBF", "IKBBIYMBBIKQBBISSBBISUBBIWUBBIWYBBIYYBBIaYBBINFBBHPHFBHOIBBHMJCBHUJBCHVKCBHJLBBHXLBBHIMBBHGNCBHYNBBHHOBEHZPBDHIQBBHLQDCHVQBCHYQBHHTRBBHMSCBHWSCCHNTEBHZTBGHXUBFHWVBDHVWBDHaWBCHMFBBBKKBBBFOBBBZSBBBPIBBDTIBBDOJBBDLKCBDXMBBDINBBDYPBBDWRBBDRSBBDQIBBATJBDANKBBAULCBAXNBDAIOBCAYOBBAFPCBAJPFBARRCBAURBBAXRBBAQSBBAKLBBCWLBBCGOBBCKODBCWOBCCOPBBCTQBBCOSCBCRIBBGPJBBGMLDBGSLBCGJMBBGTMCBGJOBBGNOBBGZOBBGPPBBGVPBBGOQBBGSQBBGUQBBGWQCBGSIBBEOKCBESKBBELLBBERLBDEMNBBEONCCESNCBEWNBBEVOBBEUPBBEQJBBJSJBBJKMBCJQMBDJVMCBJJNBBJLNBBJNNBBJUNBBJTPBBJPQBBJRQBBJORBBJQRBBJRJBCFQKBCFPLBCFLMEBFVNBBFROEBFQPDBFQQBBFPRBBF", "OKBBIUUBBIYUBBIWWBBIaWBBIMGCBHLIBCHNLBBHHNBEHJNBCHUNBBHXNCBHGOBBHIOBBHKPBBHWPCBHZPBCHXQCCHXSBEHNTBBHZVBBHWXBBHZXCBHMFBBBOIBBBINBBBFOBBBXOBBDGPBBDYPBBDSSBBDNFBBAOLBBAWNBCAYOBBAFPBBAVSBCAUMBBCNUBBCZOBBG"] }, "front.medium": { ox: -10.833, oy: -17.667, cw: 0.75, ch: 0.75, colors: ["#f9f5a6", "#f9f3d4", "#faf4b3", "#fbf5b5", "#faf4b5", "#faf3af", "#fbf5b6", "#faf2b0", "#f9f4b6", "#f9f4b5"], alphas: [0.03, 0.026, 0.071, 0.17, 0.033, 0.026, 0.33, 0.043, 0.051, 0.101], frames: ["KDBBFENBBFWMBBEVSBBELDBBITTBBIVTBCIXMBBCTUBBCUUBBJOWBBJQWBBJUTBBGPWBBG", "KDBBFWMBBFENBBFVSBBETUBBELDBBIXMBBIVTBCIQWBBCUUBBJOWBBJTTBBDUTBBGPWBBG", "KDBBBENBBFRQBBFXMBBEVSBBETSBBHQWBBHLDBBIVTBBIPUBBIVUBBCOWBBCTTBBDUUBBDUTBBGPWBBG", "KDBBFENBBFPUBBFXMBBEGUBBEQVBBEQWBBHLDBBIVSBBIVUBBCOWBBCTSBBJVTBBJPVBBJUUBBDUTBBGPWBBG", "TUBBFQVBBFUSBBAKDBBEHWBBEGUBBHQWBBHLDBBIRPBBIVSBBIRUBBIOWBBIVUBBCTSBBJVTBBJPVBBJUUBBDUTBBGPWBBG", "KDBBFUSBBEHWBBEQWBBEGUBBHOWBBHRPBBITRBBIVSBBIRUBBIPVBBITSBBCVUBBCVTBBJUUBBDUTBBGPWBBG", "KDBBFTUBBBOWBBAGVBBEURBBHGUBBHRUBBHIWBBHTSBBIRTBBIVUBBCHWBBCTRBBJVSBCJUUBBDPWBBDUTBBG", "KDBBFFQBBBTQBBBTUBBFURBCETSBBEGUBCEVTBBIIWBBIVSBBCHWBBCRTBBJVUBBJUUBBDPWBBDUTBBG", "UQBCFGUBBAFQBBEGVBBERSBBHRTBBIIWBBIHWBBCPWBBCUUCBJUTBBG", "UQBBFUSBBBGUBBFEQBBAFQBBEURBBETSBBEVUBBEPWBBERSBBCIWBBCUUBBJHWBBJUTBBD", "EQBBFVSBBFGUBBFTUBBFFQBBETSBBEVTBBIRSBBCIWBBCUUBBJHWBBJUTBBD", "FQBBBRSBBFVSBBFTUBBEVUBBEVTBBIIWBBIRRBBJUUBBJHWBBJUTBBD", "FQBBFRQBBBVUBBEVTBBIIWBBIRRBBJUUBBJHWBBJUTBBD", "UPBBBITBBBUWBBFRQBBHIWBBIUUBBCHWBBCUTBBJ", "UPBBFIWBBARQBBEUWBBEUUBBHHWBBIUTBBJ", "TOBBBRQBBBIWBBFUUBBEHWBBERPBBIUWBBIUTBBC", "JQBBBUUBBFTOBBEHWBBERPBBIUTBBITWBBIUWBBC", "TOBBFIRBBBUUBBAUTBBEJUBBEUVBBEHWBBESWBBHJPBBITWBBCUWBBJ", "SNBBFHWBBBUTBBEUVBBESWBBEJPBBIJUBBITWBBCUWBBJ", "JOBBBUTBBEJUBBITWBBIUWBBJ", "IUBBEJUBBITWBBIUWBBJ", "QRBBBDUBBFIUBBFTWBBERRBBIJUBBCUWBBC", "KNBBBRQBBBDUBBFIUBBFXMBBETWBBEUWBBIJUBBC", "EPBBFDUBBFXMBBEIUBBETWBBEUWBBHJUBBJ", "EPBBFDUBBFUWBBAXMBBEIUBBEPWBBEJUBBJ", "WMBBFEPBBFDUBBBIUBBFUTBBEXMBBIFPBBIPWBBCJUBBJ", "WMBBFEPBBFDUBBFIUBBFUUBBBXMBBIFPBBIUTBBIJUBBJPWBBJ", "EPBBFIUBBFUUBBFENBBEWNBBEWMCBIFPBBIJUBBCUTBBJPWBBD", "EPBBFIUBBFENBBEWNBBESRBBEWMBBHUUBBHJUBBIPVBBIXMBBJUTBBJPWBBD", "PUBBFTUBBFENBBESRBBEJUBBEOVBBEOWBBHQWBBHWMBCIXNBBIUUBBITVBBIXMBBJUTBBJPVBBJPWBBG", "KDBBFENBBESRBBEPUBBETUBBHWMBCIPVBBIOWBBIQWBBCXMBBJUUBBJUTBBDPWBBG", "KDBBFENBBEWNBBEVSBBEVUBBEWMBBHLDBBIUUBBCXMBBJTUBBJOWBBJQWBBJUTBBDPWBBG"] }, "front.ultra": { ox: -8.833, oy: -19.667, cw: 0.7609, ch: 0.76, colors: ["#f9a1ba", "#f89eb9", "#f59fb8", "#f8a3c0", "#f89db6", "#f99eb7", "#f7aec4", "#f8a0b9", "#f99db8", "#f6809c"], alphas: [0.049, 0.041, 0.032, 0.212, 0.087, 0.064, 0.034, 0.128, 0.026, 0.033], frames: ["MMBBIMNBBJKRBBBIWBBBDPBDAILBBFESBBFKSBBFNJBCEJLBBEQOBBELRBBEQNBBHLSBBHIUBBHIMCBDIVBBD", "LOBBCFQBBCMQBBCGSBBCNGBBJQJBBJIQBBGNQBBGIIBBBEPBBBKQBBBIUBBBDOBBAFPBBAEQBBAQVBBAQKBBFLQBBFJIBCEIJBBEKPBBHFSBBHISBBHLPBBDIRBBDFTBBD", "MOBBIIRBBCENBBBNOBBBKMBBAINBBANNBBAETBBAFUBBAHUBBAKNBBFIOBBFGUBBFLMBBEISBBEQSBBEEUBBEFNBCHLNBBH", "QOBBIIMBBCISBBCGQBBBKKBBAIOBBAFRBBAEQBCFHQBBFLKBBEINBBEHRBBEJRBCEFSBBEPTBCEIPBBHQPBBHGRBBHGSBBD", "GOBBIIOBBIQQBBCQLBBJHOBBGIPBBGSTBBGEUBBGENBBBLHBBAQMBBAFQCBASSCBAFUBCAGMBBFGPBBFIMBBEGNCBEJOBCHFPBBHPRBBHPQBBD", "QMBBIISBBISSBBIQUBBISQBBCINBBJITBBGFMBBBGNBBBSPBBBPMBBATPBBAFQBBARRBBAOTBBAIJBBFQNBBFPOBBFLSBBFQTBBFJLBCEFNBBEFRBBELQBBHPNBBDLRBBD", "QKBBIPKBBCOQBBCJOBBJROBBJKTBBGETBBBLUBBBPJBBARPBBASQBBAFTBBALTBBARVBBAJIBBFIQBBFQQBBFSRBBFOSBBFIPBBELMBCHORBBH", "LIBBJKQBBJSRBBGEXBBGFSBBBIMBBAQNBBAERBBFOOBBEFRBBERTBBEEWBBEOPBBHLRBBH", "GSBBITUBBCIIBBJGUBBGLOBBBEPBBBFQBBBMSBBBIJBBALPBBAOVBCAOLBBFRQBBFEVBBFGWBBFOMBBEFPBBEEUBBEGVBBH", "MPBBCJQBBCEUBBCGOBBJMOBBGGQBBGORBBGJSCBGMUBBBFUBBAERBCFMTBBFFNBBEJRBBEOSBBEETBBEGTBBEGRBBHGSBBD", "MMBBIKQBBCERBBCOPBBJEOBBGEQBBGESBBGFLBBAMLBBAGNBBAOOBBAKPBBATUBBADVBBANOBBFMPBBFGQBBFFSBBFNSBBFJNBCEMOBBEGOBCH", "GKBBIOSBBIKUBBIEQBBCMHBCJGLBBBFQBBBJJBBANJBBAGMBBANPBBAPRBBADTBBANUBBAMJBBFJKBBFKNBBFFPBBETRBBEOTBBE", "KKBBJFSBBGSUCBGOPBBBKRBBBMSBBBLRBBAKSBBAFTBBAFVBBAJVBBANSBBFJUBBFNLBBE", "ESBBISRBBCTSBBCNIBBJLKBBJGPBBBMPBBBIRBBBPLBBALNBBANPBBAFQBBAKQBBAFSBBASSBBAQUBBAHVBBANQBBFFPBBENTBBEJRBBH", "QQBBIGSBBISUBBIKOBBCTQBBCKSBBCSSBBCFMBBJSQBBGFSBBGSVBBGJMBBBJNBBAFPBBALPBBAHRBCAPRBBAESBBARTBBAEUBBAJOBBFETBBFNNBBENRBBEQRBBENQBBH", "KQBBIUSBBIFOBBCPOBBCSSBCCNKBBJKPBBJQUBBGFWBBGPWBBGGOBBBQOBBBQRBBBFNBBALNBBAHOBBAEPBBALTBBALVBBAQSBBFJLBBENNBBEEQBBERRBCEQTBBENOBBHLUBBH", "QOBBCESBBCJIBBJLKBBJRMBBJENBBJGOBBJETBBGSTBBGJUBBGQNBBBRNBCAQQBBAIRBBALRBBAGTBBAFUBBAPUBBFNLBBEQPBBELQBBHFTBBH", "QUBBIMWBBCQLBCJLMBBJERBBGPSBBBEQBBAGQBBASRBBAGSBBAMSBBAJTBBAINBCFGRBBFJSBBFFQBBEPRBBEFRBBH", "MUBBIENBBCSPBBCMQBBGMTBBGIUBBGLWBBGMPBBBQQBBBPOBCATRBBAPSBBAFTCBAQTBBAGUBBAIKBBFFOCBFGQBBFJQBBFKRBCFGSBBFFUBBFJRBBH", "QMBBITOBBCFQBBCMRBBCOUBBCQQBBJQUBBGFLBBBJOBBBNSBBBPMBBAPPBBAISBBAHTBBALUBBANVBBAQVBBAKNBCFMNBBFGOBBFGQBBFRUBBFGPBBEIRBBEJPBBHNTBBH", "GUBBIQPBBCNSCBCPMBBJGRBBGORBBGDUBBGGLBBBESBBBHSBBBQSBBBJNBBAMPBBAQQBBAHRBBAHVBBAGMBBFIPBBFRQBBFFUBBFIOBBELRBBEQRCBEFSBBENQBBHFRBBH", "MMBBIGSBBISUBBIFOBBCFMBBBNOBBBOPBBBHQBBBGRBBBSVBBBIMBBASOBCAHPBBANQBBAERBBAHRBBAFSBBAISBBADUBBAFVBBAQNBCFRUBBFILBBEFNBBEFPBBEDRBBEHSBBERVBBEFRBBHNNBBD", "FSBBCSSBBCIIBBJJUBBGEVBBGOKBBBQKBBBSRBBBFOBBAIOBBARTBBADSBBFSTBBFNKBBEHNBCERSBBERRBBH", "IKBBIFOBBCDQBBCJSBBCHKBBJIRBBGESBBGKUBBGFWBBGQSBBBFLBBAHLBBAFRBBAISBBAKTBBAROBBFRRCBELUBBELVBBH", "SOBBIFSBBCETBBCQOBBJKRBBGTWBBGSPBBBROBBAKQBBAFTBBATVBBAMUBBFIOBBERPBBEDTBBHLQBCD", "ESBBIEPBBCFQBBCRMBBJKNBBJGRBBGGUBBGKWBBGMQBCBETBBBILBBALNBBADPBBAFPBBAPRBBATRBBADTBBAIUBBAIKBBFTSBBFLMBBH", "MMBBITOBBCEQBBCSWBBCKUBBGUVBBGGOBBBSUBBBDQBBALTBBASVBBAMNBBFISBBEKTBBE", "UUBBIIRBBCGQBBGETBBGUVBBGSRBBBFQBBAPRBBAUSBBAESBBFOSBBFSSBBFIQBBEKQCBESTBBEPSBBH", "MSBBIUQBBCENBBGROBBGKMBBBUPBBBGTBBBQTBBBMVBBBRPBBAPRBBARRBBALVBBAMWBCALMBBFKNBBFONBCFIOBBFQSBBFEOBBESPBCEPTBBELUCBELNBBHPNBCHPSBBD", "SMBBGQOBBGJUBBGKJBBBLKBBBQPBBBIMBBANUBCAOJBBFGRBBFMVBBFPJBBESNBBELQCCEIUBBEMUBBEJVBBELJBBHPOBCD", "SKBBIIQBBIIUBBIEWBBIMMBBJJUBBGORBCBNSBBBMNBBANQBBAGRBBAGTBBAEXBBAPKBBFGPBBFITBBFFPBBEPLBBHIRBCHGSBBHMSBBHNRBBDJSBCD", "NMBBCDUBBGEVBBGDSBBBCTBBBOMBBAMQBBAQQBBAEUBBAJOBBFIQBBFGOBBENOBBEMPBBEQRBBELUBBEGNBBHIOBBHDTBBHNNBBDIPCBDJQBBD"] }, "front.xhigh": { ox: -12.333, oy: -19.167, cw: 0.7581, ch: 0.75, colors: ["#b2dde1", "#efeba4", "#ede79b", "#96d4f2", "#9cd6ee", "#9bdbf8", "#a5dcf4", "#a0d8ee", "#a2dbf3", "#99d7f5"], alphas: [0.032, 0.043, 0.054, 0.221, 0.122, 0.602, 0.058, 0.077, 0.043, 0.391], frames: ["MGBBAKOBBAJFBBILFBCIIGBBIKGBBIHHBBINHDBIPIBBIHJBDIVJBBBPLBBIMMBBIHNBBILNBBIIOCBIMOBBBNOBBCVWBBCHIBBHPKBBHMLBBHOLBBHLMBBHKNBBHMPBBHJQBBHRQBBHKUBBHJGBBEIHBBEMHBBEOIBBEPJBBELKBCENLBBEKMBBEINBBENPBBEJRBBEVVBBEJHDBDIICCDNIBBDKJCBDOJBBDIKBDDKKBCDMKBBDJNBBDKIDBJMJBBJJKBBJNKCBJNJBBFJLBCF", "KGBBAOIBBAJFBBINHBBILJBBIPJBBIHKBBILLBBINLBBILMBBBRPBBBRVBBBKKBBGJGBBHKHBBHMHBBHHIBBHKJBBHLKCBHKMBBHMMCBHINBBHIHBCELHBBEJIBBENIBBEHJBBEILBCEKLBBEJNBCEHTBBEKTBBEVUBBEJHBBDKIBBDIJCCDMJBBDOJBCDNKBBDLICBJJLBCJNJBBF", "YOBBAQGCBIPJIBIMKBBBJLBBBYPCBIKRBBBRTBBBOUBBBJMBBCKSBBCRSBBCHSBBHHRBBEVTBBD", "KQBBAOUBBAMWBBAWWBBAUYBBAQGCBIPJJBIYKBCIRLBBBXLBBIZLBDIVNBBIRPBBBTQBBIZQBCIQTBBIXUBCINVBBIWVBBILXBCIVXBBITYBBIWMBBGYMBBGUPBBHRQBBHSRBBHOSBBHRSBBHYSBBHWUBBHOVBBHNWBBHVWBBHMXBBHUXBBHSYBBHXMBBEVOBCEZOBCEHQBBEUQBBETRBBESSBBEXSBCERTBBEWTBBEPUCBEOWBBEUWBBETXBBEMYBBERYBBEWNBCDYNBBDVQBBDURBBDYRBBDTSBBDSTBBDPVCBDTWBBDNXBBDQYBBDXNBBJYOBBJWPBBJYQBBJXRBBJWSBBJVTBDJRUBBJUVBBJPWBBJOXBBJSXBBJNYBBJXOBDFYPBBFWQBCFVRBCFUSBDFTTBDFSUBDFRVBDFQWBCFPXBCFOYBBF", "YSBBAMYBBAVNBDITRBBIPTBBBQTCBIXTBCIPUBCIWVBBINWBCIVWBBITXCBISYBBIRMBBCHOBBCPSBBCSSBBGQUBBGOWBBGWNBBHOQBCHUQBBHYRBBHWUBBHUWBBHQYCBHRNBBEYNBCEWOBBEURBBETSBBEXSBBESTBBEWTBBEQVBBETWBBEOXBBEWPBBDYPBCDVQBCDXRBBDWSBBDVTBDDRUBBDTVCBDQXBBDSXBBDNYBBDXNBBJWQBBJUSBBJSUBBJUUBBJPWBBJRXBBJOYCBJXOBDFWRBBFVSBBFTTCBFTUBBFRVCCFQWBBFPXBBF", "KIBBAKWBBAJIBBILIBCIKJBBIGNDBIHOBCIJOBCIIPBBILPBBBPRBBBKNBBCOOBBCPQBBCHMBBHIOBBHOPBBEVPBBE", "IIBBAOMBBAOQBBAWUBBAQWBBAKYBBANDBBIPDBBILFBBIRFCBIJHBBIUHBBIVIBDIHJCBIHKBBIOLGBIIMBCINMBBIGNCBIJNEBIVNBBBHOBCIJOBCIQPEBIPQBBIVQBCINRBBILSBCIWSBCIKTBBIJUBEIVUBCIRVEBIPXBBIOYBBIIKBBGUQBBGWQBBGMSBBGUUBBGMEBBHQEBBHTGBBHUIBBHOKCBHUKBBHILBBHMMBBHIOBBHPOBBHQQBBHSQCBHORBBHSUCBHQVBBHKWBCHPWBBHODBBENEBBEKGBBESGBBEJIBCENKBCEJMCBEONBBERQBBEPRBBETRCBENSCBEMTBBEQUCBEKVBBEPVBBEOWBCELYBBENYBBEOECBDMFDBDQFBBDLGBBDRGBBDKHBCDTHBBDNIBCDOJCBDUJBBDJKBBDMKBCDQKEBDLMBBDQRBBDNTBBDRTFBDKUBBDOVBBDLWBCDNXBBDPFBCJMGDBJQGBBJLHDBJSHBBJMIBCJOICBJTIBBJKJBBJQJBBJJLBBJLLBBJRRCBJPSBBJVSBBJOTBBJQTBBJLUCBJPUBBJLVBBJNWBBJOHEBFLIBDFQIDBFRJDBFKKBCFQSFBFPTBBFNUCBFMVCBFMWBDF", "MEBBAUKBBAIMBBAOMBBAWSBBASUBBAPDBBIQEBBILFBBIRFBBISGBBIJHBCITHBBINLBBIPMBBBJNDBITQBBIORCBIVRBBIMSCBIJTCBBLTBBIRTDBIRUBBIPVBDIKWBCIOXBBILYBBIOKBBGMMBBGQUBBGODBBHKGBBHUJBBHQKBBHSKCBHJMBBHRQCBHKSBBHOSBBHMTBBHKUBCHLWBBHNYBBHNEDBEOFBBEQFBBERGBBEKHBBEJJBCEOJCBENKBBERKBBEMLBBEOLBBEKMCBEURBBEUTCBEOWBBELXBBENXBBEMFCBDPFBCDLGBBDOGBBDQGBBDSHBBDKIBBDNIDBDTIBBDNJBBDQJBBDSJBBDMKBBDJLBBDQRBBDPSBBDRSBBDVSBBDNTBBDQTBBDPUBBDLVBBDOVBBDMGCCJLHBCJOHEBJMIBCJQIDBJKJBDJTJBBJLLBBJRRDBJQSBBJSSDBJOTBCJLUCBJMVBEJNWBBJLJBCFRJBBFPTBBFNUBCF", "KIBBAMKBBAOKBBAKMBBAGOBBAOQBBAYQBBAKFBBIMHBBITHBDIMJBBIIKBBIUKBGIHLBBIJLDBIVLBBIXLBJIJMBCIIOBBIJRBBBLRBBBTRCBIKSBBBRSBBBTSBDIWUBBIMIBBGUQBBGUSBBGUWBBGLGBBHUHBDHVIBBHOJBBHWJBBHLKBBHIMBCHKQBBHLSBBHWTBBHLHBDEKJBCEJKBBEVKCBEILBBEWLBBEHMBEEVMBDEWNBBEWPBCEVQBCEWSBBEUTBDEVUBBETVBBEVWBBEVJBBDWMBBDWOBBDVPBBDWRBBDVSBCDVVBBD", "SGBBAGKBBAKMBBAOSBBAYSBBAUWBBAKGBCINGBBIPGBBIRGBBIJHBBITHBEIVIBBIWJBBIUKBCILLBBIVLBBIXLBDIFNBBIPNBCIJOBDIKOBBBRPBBIHQBBIKQBBBGRBBILRBBITRBBIXSBBINTCBIWTBBIPUCBIRVBCIFXIBIKPBBCMGBBGOGBBGQGBBGOMBBGQOBBGYOBBGGPBBGSQBBGMSBBGUUBCGLGBBHUHBDHSJBBHWKBBHKLBBHMLBBHUMCBHGOBBHIQBBHKRBBHURBCHYRBBHFSBBHETBBHOUBBHEVBBHQVBBHFWBBHMHBBESHBCEIICCEHJBCEVJBCEIKBBEKKDBESKBBEGLBCEJLBDENLCBETLBCEWLBCEIMBBEPMBBEQNCBEROBBEXOBBEIPBBELPBBESPCBEYPBBETQBBEHRDBEXRBBEGSBBELSBBETSBBEWSBBEMTBBEUTBBEEUBBENUBBEOVCBEGWBBEIWDBEVWBBENXEBELHBBDNHEBDKIBCDRIBDDJKBBDNKBBDHLCBDPLBBDSLBBDHMBBDQMBBDGNBBDINBCDTNEBDWOBBDHPBBDXPBBDUQBBDYQBBDVRCBDHSBBDKSBBDVSBEDLTBBDTTBBDMUBBDFVBBDJVCBDNVBBDHWBBDLWBBDRHBBJLICCJPICBJNJBBJQJBBJOKBBJRMBBJHNBCJSOBBJVOBBJWPBBJVQBBJXQBBJISCBJFTCBJFUBBJGVBBJIVBBJLVBBJMWBBJPWCBJNICBFOJCBFPKCBFQLCBFSMBCFTOCBFUPCBFWQBBFHTECFGUBBFLUBBFHVBBFMVBBFNWCBF", "OMBBAMSBBAOGDBIMHBBIIIBBIHJBBISJBCIJKCCILLFBITLBBIHMDBIPMBBIJNBCILNBBBUNDBIXNBBBROBCIXOBBIHPBBIGRBBIJRDBIORBBBURBBBVRDBIFSBBINTBBIOUBBIEVBBIPVCBITVBBBFWBCIRWBBIGXCBIMXBBIKMBCCONBBCSHBBGUMBBGWOBBGUQBBGKWBBGSIBBHIKBCHLKCBHGLBBHSLBBHINBBHQNBBHIPBBHSPBBHYPBBHGSBBHMTBBHNUBBHGWBBHIWCBHLWBBHPHCBEJIDBEIJCBERJBBEHKBCENKBBEGMBCEQMBBETMBBERNBBETPBBEVQBBEHRCBETRBBEKSCBEFTBBEEUBBEFVBBEKVBBEOVBBEHWBBEMWBBENXCBEQXBBENHCBDRHBCDMIBBDKJBBDQJBBDOKBBDRKBBDHNBCDTNBBDIOBBDSOBBDVOBBDUPBBDXPBBDTQBBDWQBBDYQBBDHSCBDGTBBDLTBBDMUBBDGVBBDIVCBDLVBBDNVBBDQWBBDNIEBJLJDBJPJBCJQKBCJRLBCJSMBCJUOBBJWPBBJXQBBJJSBBJKTBCJFUCBJJUBBJHVBBJMVBBJNWDBJPXBBJOJBBFTOBBFVPBBFHTDBFHUCBFLUBBF", "UIBBAUKBBAMQBBAOSBBAWSBBAMFCBINHDCITHCBIQICBITIBBIMJCCIRJCBIJKBCIPKBBIKLCBIWLDBILMBCIPMBCIVMBCIYMBBITNBBBUNBDIQOBCIMPBBIRPDBINQBCIHRBBBXRBBIPSBCIQTGBIJUBBBLQBBCQEBBGUGBBGKIBBGSIBBGMOBBGTUBBGQFBBHMGBBHTGBBHMIBBHLKBBHMLBBHMNBBHPOBBHRQCBHXQBBHORBBHWRBBHQSBBHSSCBHVSBBHOFCBENGCBEQGDBELHCBEQHBBESHBBEKJCBEKKBBENLCBEMMBBEOMBBEWMBBETOBBEVOBCELPBBENPBBEPPBBEXPBBEQQBBETQCBEUSBBEPGBBDRHBBDLIBBDXMBDDONBEDWNBEDNOBBDPQBCDVQBCDQRDBDRSBBDNMBCJTRCBJ", "QKBBAYMBBAKOBBAGQBBARECBINFBBIVFBBIUHCCIKIBBITIBBIJJBBIRJBBIPLBCITLBBBXLBBIHMBCIVNBCIIOCCIMOBBIHPBBINPBDIPPDBITPBBIKQBBIFRBBILRCBIDTBBIXTBBIVUBBIEVCBITVBBIWVBBIHWCBISIBBGQWBBGQEBBHOFBBHUFBBHQJBBHJKBBHPKBBHILBBHOLBBHWMBBHINBBHONBBHXOBBHUPBBHHQDBHQQCBHTQBBHXQBBHORBCHNSBBHEUBBHUUBBHWUBBHGVBBHSVBBHJWBBHNWDBHQFCBEMGDBEVGBBELHDBETHBBEMIBCEQICBEKJBBEPJBBEMMBCEOMBBEXMBCEJNCBENOBBEXPBBEOQBBESQBBEWQBBEGRBBEKRBBEESBCEMSBCEPSBBENTCBEUTDBETUBBEHVCBEQVCBEKWBBEMWBBEPFBCDSFCCDUGBBDOHBBDRHCBDLIBCDNIBBDPIBBDKKBBDOKBBDJLBBDIMBBDKMCBDLNBBDWNBDDOOBCDVPBBDPQBCDUQBBDHRDBDQRCBDFSBDDLSBBDRSBBDXSBBDGUBBDLUBBDSUBBDJVBBDLWBBDQGCBJPHCBJOIBCJNJBBJLKCCJKLBBJNLBDJJMBBJVQBBJSRCBJWRCBJGSCCJKSBBJQSBBJSSBBJVSCBJITBCJLTBBJPTBBJTTBBJHUBBJJUCBJMUDCJQUCBJKVBBJPVBBJNKBBFURCBFISCBFTSCBFJTCBFQTDBFPUBBFLVBBF", "KQBBARFCBIOGBBIMHCBIRHEBILIBCIRIDBIKJBBIPJBBIJKBBINLCBIMMBBIHNEBIHQDBIVQBBIFRCBILRBBIPRFBIESBBINSBCIDTBBIVTBBIFVEBIRVCBIVVBBBMWBBIOWBBIUQBBCMIBBGQIBBGKKBBGOSBBGEUBBGNWBBGUFBBHPIBBHTQBBHWQBBHKRBBHMSBBHXSBBHSUCBHTFBCEPGCBESGBBEUGCBENIBBEMJBBELKBBEOKBBEJLBBEIMBBELMBBEHRCBEURBBEPSBBESSBBEETBBELTCBEOTBBEWTBBERUBBEJVBBEQVBBEKWCBERGBBDOHDBDOIBCDNKBBDKLBCDMLBBDJMBBDJRBBDVRBCDXRBBDFSDBDLSBBDQSCBDTSBBDWSBBDFTBCDUTBBDGUCBDJUFBDQUBBDOVCBDNJBBJMKBBJLLBBJWRBBJISDBJUSBBJGTDBJKTBBJPTBBJRTDBJIUBBJOUBBJKVBBJMVCBJJTBBFQTBBFPUBBFLVBBF", "WKBBIVLBBIUMBCIZMBBISPBBIMRBBBRRBBIaSBBIPTBDIXUBDIVVCDIQWBBITWCBIRXBBIMQBBCSQBBGSWBBGaYBBGYLBBHVMBBHTOBBHQSBCHWUBBHYUBDHbUBBHUVBBHRWBBHbWBBHYMBBEZNBBEUOBBETPBBEJQBBEZQBCERSBBEXSBCEaTBBEVUBBEbVBBEXXBBEaXBBEVYBBEZYBBEWLCBDWMBBDVNBCDYNBBDXOBBDZOBCDUPBBDTQBBDSRBCDZSBBDRTBBDWTBBDYTBBDQUBCDUUBBDZUCDDSVCBDYXBCDWYBBDXMBCJWNBGJYOBFJVPBFJXPBDJUQBEJTRBEJSTBCJZTBBJRUBCJZXBBJXYBBJ", "OIBBAQWBBAMEBBINFBBIOGBCIJHBBINJBBIHKBCIWKBBIJLBBILLBBIVLBBIKMBBIUMBBIHNBBITNBDIZNBBIMOBBBJPBBBQQBBIZQBCIRRBBIQSBBIPTBDIXTBEIUVCBIYVCBIRWBBITWBBIaYBBIJOBBCMKBBGSQBBGYUBBGYWBBGLEBBHKGBBHNIBBHIJBBHIMCBHVMBBHUNBBHQTBBHaTBBHWUBBHSWBBHZWBBHLFCBENGBCEKHBBEJIBBELJCBELKBBEKLBBEYMBBEVNBBEUOBBEZPBBETQBBESRBBERSBCEXSBBEZSBBEWTBBEQUBBEUUCBEZUCBETVBBEaVCBEXXBBEaXBBEWYBBEYYCBELGCDDKIBDDJJBCDIKBCDWLCCDYNBBDVOBBDXOBBDZOBBDUPBBDXRBBDSSBBDWSBBDYSBCDUTBBDZTBBDTUBBDQVDBDaWBBDYXBBDXYBBDWNCBJWOBEJYOBEJVPBFJXPBCJUQBDJTRBDJSTBCJRUBBJZXBBJ", "MEBBAKMBBAMMBBAUQBBANFBFIOGBBIJHBBIIJBBIMKBBIJLDBIJMBBIXOBBBTPBBBPRBBBJTBBBVTBBBWOBBCKPBBCLEBBHKGBBHJIBBHMJBBHIKBBHLKBBHIMBBHLFCBEMGBBEKHBBEMIBBELJBBEKKBBEILBBEJNBBELGBDDMHBBDKIBCDJJBCD", "UOBBAWSBBAUUBBAUWBBAGYBBAJLBBBWMBBBFPBBIHPBBIPPBBBLQBBINRFBIVRBBBTSBCIYTBBBFVBCIUVCBIGXBBITXBBIHYBBISYBBIPQBBCEQBBGKQBBGFQFBHERBBHMRBBHPSCBHFUBBHGWBBHRYBBHKRCBEOSBBETUBBEHWBCESXBBEQYBBEFRFBDFSCBDMSCBDRSCBDFTBBDPTCBDSUBBDLVBEDTVBCDIWBCDKWBCDMWBDDNXBBDQXCBDHSCBJKSCBJGTCDJOTBBJRTCBJNUBBJPUBBJIVBBJKVBBJMVBBJSVBCJNWBBJRWBBJJXBCJOXCCJIYBBJKYBBJNYBBJJSBFFITBCFKTEBFKUDBFOUBDFQUCCFNVBBFPVBCFQWBBF", "UMBBAGQBBAKQBBAWQBBAKFBFIJGBBIOGBCILHBDIPHBDIJIBCIHJBDIOKBBIJLBBINLBBIJPBBIHQCBILRDBIYRBBBTTBCIZTBBBVUBBBFVBBIGWBBIHXBBILXBBISXCBIRYBBIZUBBCKKBBGMFBBHLGBBHIIBBHOIBCHJKBBHNKBBHKLBBHERBBHOSDBHFUBBHHWCBHMXBBHQYBBHLFBBEMGCBEJHBBEMIBBEIJBDELKBCEMLBBEJQBCEFREBEKRBBEMSCBERSCBETVBBELWDBEIXBCEKXBBENXBBERXBBELYCBEMHCBDNIBCDMJBCDFSCCDHTBBDOTDBDSTBCDGUBCDHVDBDKWBBDOWBCDRWDBDKYBBDNYBBDPYBBDHSFBJJTFBJRTBCJHUDBJLUCCJPUBBJKVBBJNVBBJSVBBJJWBDJPXCBJOYBBJITBBFKUBBFNUCBFQUBDFOVCBFRVBBFPWBBF", "IIBBAKKBBAWSBBALFBCIJGCBIJHBCINHBBILIBCIIJBBIKJBBIJKBCIHRBBBVTBBBZTBBBWPBBCZSBBCNGBBHNIBBHIKBBHNKBBHMLBBHMGBEELKBCEILBBEJOBBEJTBBENJBBDMKBBD", "SEBBAUGBBAWIBBASKBBASWBBARDBBIQEBBIPFBBISFCBINGBBIVHBBILIBCIKJBBIQJCBIJKBBINLBBITLBBIXLBDIKMBBIMMBBIUMBBIVNCBIWOBBIHPBBBVRBBBZRBBBWRBBCZSBBCKKBBGOKBBGTGBBHSJBBHWJBBHTKBBHULBBHLMBBHREBBEOGBBEMHBBERHBCEUHBBEPICBESIBBEOJCBETJBBENKBBEUKBBEKLBBEMLBBEJMBBEVMBBEJRBBEQFCCDPGBBDSGBCDNHBBDQHBBDMIBBDOIBBDTIDBDNJBBDUJBBDLKBBDWKBBDVLBBDWMBBDOHCBJTHBBJNIBBJMJBCJVJBCJLLBBJWLBBJ", "OKBBAWOBBANDBBIRDBBIMEBBIPECBIKFCDISFBBIJGBCIMGBBITGBBILIBBINJFBINKBBISKCBIJLBBITLCBIXLBCIHNBBBWNBBIJPBBBVPBBBZQBBBNTBBBZTBBBITBBCSTBCCOEBBGNEBBHMHBBHUHBBHKIBDHPIBBHWJBBHJKBBHUKBBHMLBBHVMBBHWPBBHREBBEMFDBENGCBEJIBCEOIBBEQIBBEVIBBELJBBESJCBEWKBBEKLBBEPFDBDSGBBDNHBCDPHCBDTHBBDMIBDDRIBBDUJBBDLKBBDVKBCDWLBCDPGDBJOHBBJRHCBJSIDBJVJBBJLLBBJ", "KGBBASGBBAWMBBASSBBANDBBIMEBCIKFCBINFBBIPFBCIOGBBIJHBDIQHBBITHBBIKIBBISJBBIVJBBITNBBBVNBBBZPBBBNQBBBTRBBBZRBBBISBBBKUBCBWNBBCQFBBGUIBBGOFBBHQGBBHSHBBHRIBBHKJBBHSRBBHRGBBESICBETJCBERHBBD", "UIBBAQMBBAIQBBAQHEBIPIBDIVJCBIWKBBIZLBBIRNCBIbNBCISOCBIYOBCITPBBBVPDBIZPBBIJTBBBNTBBBZTBBBSPBBCUOBBGTIBBHUJBBHQLBBHRMBBHaMBBHYNBBHVODBHZOCBHQIBBESIBBETJBBEQKBBEUKCBERLBBEWLBBEYLBBETNBBEXNBBEZNCBEKTBBERIBBDQJBBDULCBDXLBBDSMBBDYMCBDUNDBDSJBBJRKBBJTKBBJSLBBJTMBBJVMDBJRJBBFSKBBFTLBBFUMBBF", "UOBBAKSBBAMSBBASHDBIVIBBINJBBBXJBBIQKBBIYKBBIRLBBIZLBBITNCBIbNBFIVOBBIWPCBINRBBBXTBFIaUBBIYXBBIUYBBIIPBBCNSBBCQIBBGWOBBGaYBBGSICBHWJBBHSMBBHYPBBHaPBBHXQBBHZQBBHaRBBHYVBCHaVBDHWYBBHYYBBHRIBBEUIBDETJBCERKBBEXKBBEYLBBEaMBDEVNBBEXODBEZPBBEYQBBEaQBBEKRBBEQRBBEZRBDEXSBBEaSBCEYUBBEVYBBEXYBBEQJBBDVJBCDWKBCDULBBDXLBBDZMBCDWNDBDXRCBDYSBCDZUBFDRJCBJSKBCJTLBCJVLBCJUMBBJYMBBJWMCBF", "QOBBAWOBBAMQBBAaUBBATJBBIWJBBIUKBBIVLBCIZMBCIaNBDIXOBFIYPCBIbPBDIKQBBBZQBCINRBBBXTBBBaTBBIKUBBBXVBBIXXCBIUIBBGYLBBGYOBBGaRBCGaVBCGUYBBGTIBBHXKBBHYMBBHWNBBHZOBBHNQBBHaQBBHYUBBHaXBCHVYCBHYYBBHUJCBEVKCBEWLCCEXNCBEYQBEEZSBCEZVBEEXYBBEZUBBD", "KKBBAMQBBANJIBILKBBIWKBBIJLBBIXLBBIIMBBIHNBDIZNBBIOPEBITPHBIKRCBIJSBBIHTCBIXTBBBKTBBCMKBBGNKBBHUKCBHKLBBHWLBBHINBBHROEBHWODBHHQBBHLQBBHHSCBHKSCBHOKCBERKBBETKBBELLBBEJMBBEYMBBESNBBEOODBEVOBBELPCBEKQBBEHRBBEJRBBEQKBBDSKBBDMLDBDULCBDKMBBDJNBBDRNBBDTNCBDYNBBDIOBBDLODBDKPBBDNPBBDPLBBJLMBBJSMBBJWMCCJMNDBJQNBBJVNBBJIPBBJJQBBJIRBBJQLEBFMMGBFTMDBFKNCBFPNBBFJOCBFJPBBFIQBBF", "SGBBAIIBBAQIBBAIKBBASOBBAYOBBALFBCIOGEBIJHCBIPHHBIRIHBIHJBEIOJJBIJKFBIUKDBIILEBIWLCBIZLBBIIMBBISNCBIZNBBIHOBCIROBBIUOCBIMPEBIWPBBIXPBBBZPBBBLQBBBJRBBIXRBBBVTBBBISBBGOKBBHRKDBHJMBBHINBBHUNBBHMOBBHOODBHWOCBHHQBBHKQBBHPKCBEMLCBEVLBBEYMBBEHNBBEQNCBEVNBBEIOBBELOBBENOBBEKPBBEHRBBEOLCBDULBBDKMBBDSMBBDWMCBDJNBBDMNCBDPNBBDYNBBDKOBBDLPBBDKRBBDRLBCJTLBCJLMBCJUMCBJONBBJWNCBJIPCCJIRBBJQLBCFSLBBFMMEBFKNBBFJOBBF", "WIBBAIMBBAPGBBIQHFBIHKBEIXPBBBKQBBCWRBBCMUBBCKPBBHNMBBEVRBBE", "OIBBAYMBBASSBBAPHFBILJDBIUJBBIJKBCIVKCBIXLBBIIMBBIXOBCIJPDBINQBEIMRBBITRBBIXRBBBOTDBIKKBBGIOBBGUQBBGPIBBHTIBBHUKBBHINBBHMPBBHWPBBHSRBBHMSBBHQSCBHQICBEOJBBETJBDELKCBEULBBEXMBCEJOBBELODBEWOBBENPCBEUPBBETQBBERRBBESIBBDPJBBDNKCBDSKBEDKLBBDVLCBDJMBBDRMBCDTMBBDONBCDWNBBDKOBBDPOBCDVOBCDTPBBDOQBBDSQBBDOSCBDQJBBJSJBBJPKBBJLLEBJRLBBJUMBBJJNBBJLNBBJNNBBJPNBBJTNBBJRQBBJORBBJQRBBJRJBCFQKBHFPLBCFKMFBFVMCBFKNBBFMNBBFUNCBFROEBFRPCBFPQBCF", "OIBBAUKBBAKQBBAYQBBAWSBBAMUBBAWUBBAWYBBAYYBBAaYBBAPHEBIKKDBITKBBIJLBBIULCBIXLBDIIMBBIHNBDIYNBCIIPCBIMPCBIVPBCILQBCINQBDIWQCCIMRBCITRBBIYRBGIXSBHIZTBGIWVBDIVWBDIaWBCIKXBBBNIBBGIOBBGWOBBGYPBBGUQBBGQSBBGMTBBGNUBBGPIBBHTIBBHOJBBHNKBBHKLBBHINBBHMODBHXOBBHOPBBHWPBBHTQBBHSRBBHQIBBENJBBEPJBBETJBBEOKBCELLDBESLCCEWLBBEJMBBEUMBBEONBBEKOCCEPOBCEVOBBEUPBBEMQBBEOQBBERRBBEOSCBENTBBERTBBERICBDPKBBDSKBBDRLBDDMNBBDPNBBDSNCBDWNBBDJOBBDXPBBDPQBBDRQCBDQJBBJSJBBJKMBCJQMBDJVMCBJJNBBJLNBBJNNBBJUNBBJTPBBJORBBJQRBBJRJBCFQKBCFPLBCFLMEBFVNBBFROEBFQPDBFQQBBFPRBBF", "KKBBAMSBBAYUBBAaWBBANHBBBVLBBBHODBIKPBBIXPBGIKVBBBZVBBIWXBBIaXBBIMOBBCMRBBEJTBBENRBBD"] }, "up.high": { ox: -12.833, oy: -18.667, cw: 0.9808, ch: 1, colors: ["#fef4ad", "#fdf3ac", "#fdf3ad", "#faf2a8", "#fef4ad", "#fff4af", "#fff5b2", "#fdf4ac", "#faee9a", "#fcf4ad", "#fef4ae", "#f9f5bb"], alphas: [0.156, 0.073, 0.055, 0.029, 0.107, 0.379, 0.732, 0.09, 0.066, 0.039, 0.235, 0.046], frames: ["JFBBDQFBBDGIBBDUJBBDGRBBDTRBBDKFGBJIGCBJQGCBJHHBBJSHBBJTIBCJGJBBJFKBGJUKBGJGPBCJTPBCJHRBBJSRBBJIHBBCRHBBCHIBBCSIBBCGKBBCTKBBCGOBBCTOBBCHQBBCSQBBCIRBBCRRBBCKSGBCKGCBBOGCBBGLBDBTLBDBJHBBHQHBBHHJBBHSJBBHHPBBHSPBBHMGCDEKHCCEOHCCEIICDEQICDEKJBBEPJBBEHKBFESKBFEILBGERLBGEJOBEEQOBEEKPBDEPPBDELQECELJEBAKKBBAPKBBAJLBDAQLBDAKOBBAPOBBALPEBALKEBKKLBDKPLBDKLOEBKLLEBFLMBCFOMBCFMNCBFMMCBG", "RFBBDHGBBDSGBBDGHBBDTHBBDEMBBDEQBBDVQBBDMECBJJFBBJQFBBJFJBBJUJBBJVMBBJEPBBJVPBBJFRBBJURBBJGSBBJTSBBJIGBBCRGBBCSHBBCGIBBCTIBBCFKBBCUKBBCENBBCVOBBCHSBBCSSBBCKFGBBHHBBBFLBBBVNBBBEOBBBFQBBBUQBBBISBBBRSBBBGJBBHTJBBHULBBHGRBBHTRBBHJSIBHJGCBEQGBBEIHBBERHBBEHIBBESIBBEGKBBEFOBCEUOBCEGQBBETQBBELGFBAJHBBAQHBBAHJBBASJBBATKBGAFMCCAUMBCAGOBCAHPBDAIQCCAQQDCAKRGBAKHGBKIIFBKPIDBKIJDBKRJBHKHKCFKSKBGKGLBBKJLBFKQNBDKKOBDKOOCDKIPBBKLPDCKNICCFLJCBFPJCDFJKDBFKLBDFLMBDFOMBCFQMBBFPNBBFMOCBFMKDCGLLBBGMMCCGPMBBG", "JFBBDQFBBDGIBBDUJBBDEMBBDEQBBDVQBBDKFGBJIGCBJQGCBJHHBBJSHBCJTIBDJGJBCJFKBIJUKBIJVMBEJENBDJTOBEJGPBDJHQBCJSQBCJKSBBJPSBBJIHBBCRHBBCHIBBCGOBBCIRBBCRRBBCLSEBCKGGBBGLBDBTLBDBJHBBHHJBBHSJBBHHPBBHSPBBHJRBBHQRBBHKHDBEOHDBEIICBEQICBEIJBCERJBBEHKBFESKBFEIOBDEROBDEJPBCEQPBCEKQGCENHBBAKIBBAJJBBAQJBBARKBBAILBCARNBBAJOCBAQOBBAKPGBAMIEBKLJBBKQKBBKJLBCKMLBBKRLBBKKMCCKPMBDKINBBKONBBKQNBBKMOBBKLIBBFKJBDFMJCCFPJBDFJKBBFLKBCFOKBDFNLBEFQLBCFMMBCFRMBBFJNBBFLOBBFOOBBFOJBBG", "JFBBDQFBBDGIBBDUJBBDEMBBDEPBBDVPBBDFRBBDURBBDKFGBJIGDBJMGBBJOGBBJQGCBJHHCBJRHCBJHIBCJSICCJGJBJJFKBHJTKCHJVMBDJENBCJSOBEJHPBDJRPBDJIQCCJQQBCJKRGBJTRBBJPGBBCJHBBCHLBBCIPBBCKQBBCPQBBCNGBBBMHBBBQHBBBIIBBBRIBBBHKBBBSKBBBHMBBBSNBBBHOBBBKHBBHIOBBHROBBHJPBBHQPBBHLQBBHOQBBHLGBBENHBBEKIBCEQIBBENJBBERJBCEIKCBEILBBEPLBDESLBBEJMCBEQMBDEHNBBEKNCCEJOBBEMOBDEKPBBENPCBENQBBEPHBBALIBCANIBBAMKCCAJLDBAOLBBAQLCBALMBBANMBCARMCBAINCBAONBBARNBBAPOBCALHBBKOHBEKJIBCKPIBDKIJBBKMJBBKQJBCKLKBBKIMBBKMMBCKOMBBKNOCBKLPBBKMIBBFKKBBF", "OFBBDJGBBDRHBCDLIBBDSJBCDRKBBDRMBCDGNBBDIOCBDOPBBDMFBCJKGBDJIHBBJNHBBJHIBBJMJDBJIKBBJMKCDJKLCEJOLDBJGMBBJJMBCJQMBDJINBBJNNDBJGOBBJMOCCJLPBBJPGBBLTLBBLQGBBCJHBBCJKBBCLKBBCOKCBCHLBBCIMBBCOMBBCLHBBIIIBCIJJBBIPMBBISMBBILFBCBOHBCBQHBBBPIBCBJLBBBJIBBHKJBBHRJBBHRLCBHHMBCHPOBBHMIBBELJBBEQKBBEMNBBESNBBEHOBBEOOBBEPPBBEOGBBAPHBBAQIBCAKKBBAMHBBF", "KEBBDPGBBDSIBBDRJBBDTNBBDLEBBJQFBCJIHBBJPQBBJRIBBLKJBBLPMBBLPOBBLLGBBCLICBCQJBBCHMBBCOFBBIQIBBHPJBBHGOBBEMGBBAJJBBA", "RJBBDFOBBDPOBBDLFBBJMHBBJJJBBJPJBBJGMBBJPMBBJGOBBLMFBBBJIBBBRHBBH", "LEBBDRIBBDRHBBJPIBBJFOBBJJIBBH", "RGBBDJHBBDPNBBL", "PMBBCNNBBC", "PLBBCNMBBA", "KNBBDPKBBINKBBA", "PJBBJTOBBLNJBBH", "PIBBDINBBDTNBBBNHBBE", "JLBBDIMBBDTMBBI", "ILCBDIMBBDPNBBDTLBBI", "JKBBDIKBCJRQBBJPMBBCTKBBI", "TJBBCRPBBI"] }, "up.max": { ox: -13.333, oy: -19.167, cw: 1.0192, ch: 0.975, colors: ["#ccf3fc", "#d6f5fa", "#c0f0fa", "#a9ecfa", "#b5ecf7", "#c2f0f9", "#d8f6fa", "#b9f1fc", "#cbf3fb", "#ccf4fc", "#bbf0fa", "#b7e7f4"], alphas: [0.199, 0.044, 0.083, 0.032, 0.04, 0.059, 0.032, 0.715, 0.125, 0.32, 0.489, 0.028], frames: ["JFBBGQFBBGIGBBGHHBBGGIBBGTIBBGFKBBGUKBBGFQBBGUQBBGGSBBGTSBBGJTBBEQTBBEKFGBBJGBBBQGCBBIHBBBRHCBBHIBBBSIBBBGJBCBTJBCBFLBFBULBFBGQBCBTQBCBHSBBBSSBBBKGBBFPGBBFHRBBFSRBBFKTGBFLGBBCOGBBCJHBBCQHBBCHJBBCSJBBCGLBFCTLBFCISBBCRSBBCMGCCIKHCBIOHCBIIICBIQICBIIJBCIRJBCIHKBHISKBHIIQBCIRQBCIJRBCIQRBCIKSCBIOSCBIKIGDAJJBIAQJBIAILBFAKLBCAPLBCARLBFAKOBEAPOBEALQECAMSCBALLEBJLMBEJOMBEJKNBBJPNBBJMPCBJMMBBKMOBBKNMBDHMNBBH", "JFBBGQFBBGFKBBGUKBBGVMBBGEQBBGVQBBGUSBBGENBDBVNBBBVPBBBFSBBBIGBBFRGBBFHHBBFSHBBFGIBBFTIBBFVOBBFHTBBFKFCBCOFCBCGJBBCTJBBCFLBDCULBCCFRBBCURBBCGSBBCTSBBCITBBCRTCBCMFCBIJGCBIPGCBIIHBBIRHBBIHIBBISIBBIGKBCITKBCIUNBEIFOBDIGRBBITRBBIHSBBISSBBIJTIBILGEBAJHCBAPHCBAIIBBARIBBAHJBCASJBCAGMBFATMBFAHRBBASRBBAISBBARSBBALHEDJJICDJPICDJIJBJJRJBJJLKBBJHLBGJJLBIJQLBCJSLBGJQOBFJKPCEJOPCEJMQCDJMKDBKKLBEKPLBCKQNBBKLOBBKOOCBKMPCBKLLEDHPNBBHMOCBH", "JFBBGQFBBGIGBBGHHBBGGIBBGTIBBGFKBBGUKBBGVMBBGKFDBBOFCBBJGBBBRGBBBSHBBBGJBBBTJBBBFLBIBULBCBENBFBVNBFBUOBFBGRBCBHSBBBTSBBBNFBBFQGBBFIHBBFRHBBFHIBBFSIBBFGKBBFTKBBFGQBBFTQBCFSSBBFJTIBFKGBBCPGBBCGLBBCTLBBCUNBBCGPBBCTPBBCHRBBCSRBBCLGECIJHCBIPHCBIIICBIQICBIHJCCIRJCCIHLBGISLBGIGMBDITMBDIRPBEIIQBDIJRBCIQRBCIKSGBIKICCANIDBAJJBCAPJCBAQKBCAILBFARLBEAJPCCAPPCCANQCCAKRDBAPRBBAMIBBJOJBBJKKCBJPKBBJJLBDJKMBDJQMBBJLNBEJONCCJQOBBJNPBBJMQBBJMJCGKKLCBKOLCCKQNBBKJOBBKMPBBKOPBBKOKBBHLMBBH", "JFBBGQFBBGIGBBGHHBBGGIBBGTIBBGFKBBGUKBBGVMBBGERBBGMTBBEKFGBBJGCBBPGDBBIHBBBRHCBBHIBCBSIBCBGJBKBTJBEBFLBIBULBCBENBEBVNBFBTOCDBHQBDBSQBDBIRBCBRRBBBURBCBJSBBBTSBBBNTBBBLGBBFJHBBFQHBBFRIBBFSKBBFRSBBFMGDBCIIBBCRJBBCHKBDCSLBBCUNBBCHPBBCSPBBCRQBBCTRBBCKSBBCPSCBCKHBCINHDBIJIBCILIBBIQIBCIIJBEIPJBBIRKBCIJLBCISMBDIHNBCIQNBFITNBBIJOBEIIPBCIKPBDIPPBDIRPBBILRECILHCBANIBCALJBCAOKBBAQKBCAKLBEAMLCCALMBFAOMCDARMBBAINCBANNBCAIOBBAROBBAMPBCAOPBCANQBBAMIBDJOICBJKJBCJOJBBJJKBBJNKBBJPKBCJOLBBJQMBBJMNBCJRNBBJNPBBJLLBBK", "NFBBLQGBBGJHBBGRHBBGSKBBGHLBBGGNBBGIQBBGRQBBGJRBBGQRBBGKSBBGQOBBEMFBCBKGBEBNGBBBPGBBBLHBDBQHBCBRIBCBJJBBBNKBEBILCBBMLBCBRLCBBIMBBBLMBEBOMCBBHNBBBJNCEBPNEBBGOBBBIOBBBOOCBBMPBEBPPEBBHQBBBNQBDBQQBBBKRCBBORCBBLSBBBOSBBBOGBBFNHBCFPIBBFIKCBFMKBBFHMBBFJMCBFQMBBFMNBBFTNBBFNOBBFROBBFIPBBFLQBBFPQBBFQSBBFOIBBCOKBBCRKBBCPLCBCRMBBCONBBCHOBBCMOBBCSOBBCNPCBCOQBBCTRBBCLGBBIMHBDINJDBIKKCCIPKCBIOLBBISMBBIINBBIUNBBIHPBBIOHCBAJIBBAIJBBAQJBBA", "LKBBLNPBBLPRBBLQSBBLJHBBEMICBEONBBESNBCEPOBCEGPBBBOGCBFRJBBFHNBCFPNBBFTNBBFNOBBFLFBBCMGBCCOKBBCQKBBCHPBBCQIBBILJBBIKKBBIUNBBITRBBI", "QHBBLPKBBLIFBBDKHBBDHMBBDSNBBDLOBBDKPBBDJQBBDRRBBDGFBBEFGBBEJGBBEGJBCEQKBBERNBBEQSBBELIBBBONBBBTNBBBSOBDBMGBBFGIBBFKIBBFKKBBFJLBBFPNCBFMOBBFGPBBFQRBBFNSBBFHEBCCGHBBCJHBBCQIBBCHLBBCNLBBCPMBBCHNBBCNOBBCLPBBCKQBBCRQBBCJRBBCIGBBIHJBBIKJBBIJKBBIILBBIOOCBIORCBIJSBBIMSBBIGGCBAHIBBAJIBBAHKBBAUNBBAMPBBALQBBAQQBBANRBBATRBBAHHCBJJJBBJQOCBJRPBBJKRBBJLSBBJIKBBKNPCBKPQBBKMRBBKKSBBKIIBCHPPCBHMQDBHLRBBH", "GPBBLIFBBDKHBBDNIBBDKKBBDRNBBDSNCBGKPBBDSPBBDJQBBDGFBBEGIBDEJLBBEQNBBESOBBEURBBEQSBBEJGBBBPNBBBSQBBBRRBBBNSBBBHFBBFMFBBFNHBBFQHBBFKIBBFPJBBFMNBBFQRBBFHEBBCIGBBCGHBBCJHBBCKJBBCUMBBCMODBCTOBCCLPBBCKQBBCRQBBCJRBBCGGBBIHIBCIJKBBIPKBBIHLCBIPOBBIMPBBINRDBIJSBBILSCBIHGBCAJIBBAHKBBAUNBBAQOCBARPBBALQBBAQQBBAIHBBJJJBBJNPBBJTRBBJIIBDKOPCCKKRBCKMRBBKQPBBHMQCBHLRBBH", "NOBBLQSBBLPHBBEJIBBEQPBBERRBBBURBBBUMBBFPIBBCMMBBCTMBBCPNBBCTNBBIUNBBATRBBJ", "NJBBLUMBBLNDBBGMHBBDOIBBDLMBBDRMBBDTNBBGOOBBDURBBGTJBBELNBBERPBBETQBBEMEBBBHQBBBQDBBFTIBBFMKBBFQMBBFPNBBFMOBBFQOBBFODCBCSFBBCMGBBCNHCBCTHBBCNKBBCSKCBCRLBBCTLBBCONBBCNOBBCROBBCREBBITGBBIPHBCIOJBBISJBBIMLBCIPMBBIPPBBINEBBAMFBBAOGBBAQIBBASIBBAPJBBAOKBBARKBBAQLBBAMNBBAUNBBAOEDBJRFBBJNGBBJPGBBJSGBCJQHBBJNLBBJOMBBJTRBBJOFDBKQGCBKRHBBKQJBBKPKBBKNNBBKNFBBHRIBCHQKBBHOLCBHNMBBH", "NDBBLNJBBLMHBBDOIBBDSLBBDTNBBGUQBBGMJBBETJBBEMLBBEOOBBEROBBEUPBBEMEBBBURBBBQDBBFSFBBFSKBBFHNBBFQNBBFMOCBFTQBBFODCBCREBBCMGBBCTGBDCNHCBCOJBBCRLBBCMMBBCQMBBCHOBBCNEBBIMFBBIPHBDISJBBINKCBINLBBIRMBBIONCBIUOBBIQEBBAOGCBAQHBCASIBBARKBBAQLBBAPMBBAMNBBAUNBBAOECBJRFBBJNGBBJQGBBJSGBCJNNBBJTRBBJNFEBKRGBEKQJBBKPKBCKNMCBKQKBBHOLBBH", "NIBBLPJBBERKBBEQLBBEULBBFTNBBFRJBBCRMBBCTOBBCPKBBIHLBBIUNBBITRBBJ", "NGBBLPFBBDOHBBDTIBBDQMBBDJNBBDPNBBDGOBBDFPBBDODBBETFBBEHIBBEMLBDETLBBEKNCBENIBBBPGBBFTHBBFONBBFHOBBFMQBBFLRBBFKSBBFQFBBCTGBBCNJBBCSJBBCQLBBCPMBBCNNBBCUNBBCMOBCCGPBBCFQBDCITBBCRFCBIOIBBISIBBIRJBCIIOCBILQBBIGTBBIQGBCAPHBBANKBBAQKBBAPLBBAKRBBATRBBAJSBBASGBCJPIBBJOJBBJNLBCJOMBBJKOBBJJPBBJGQBBJHTBBJRGBDKQJBBKLOBBKHPBBKIQBCKKQBBKGRBCKQIBBHPJBCHOKBCHIPBBHKPCBHHQBDHJQBCHISBBH", "OHBBDMMBBDLRBBDJNBBEMNBBEFQBBETIBBBSMBBBUNBBBODBBFQFBBFPGBBFTHBBFNJBBFKNBBFNNCBFMPBBFFRBCFKSBBFITBBFSFBBCTGBBCPHBBCOIBBCSIBCCRKBBCQLBBCPMBBCMOBBCGPBBCLQBBCRFBBINKBBILNBBIHOCBIKRBBIGTBBIQGBCASHBBAPIBBAOJBBARJBBAQKBBANLBBAPLBBAJOBBAHPBBALPBBAGQBBATRBBAJSBBARGCBJRIBBJNMCBJKOCBJJPBBJKQBBJGRBCJHTBBJRHBBKQIBCKOKBBKIPBCKJRBBKPJBCHOLBBHKPBBHHQBDHJQBBHIRBCH", "SKBCLIPBCLJQBBLLLBBEHOCBESPBBEKQBBEHNBBBUNBBBHMBBFODBBCINBBCTRBBCJNBBI", "KOBBLUHBBDWMBBDROBBDHQBBGOGBBERGBBEJNBBEOKBBBWPBBBRQCBBQGBBFTHBBFLJBBFQMBBFINBBFRNBBFVQBBFTRBBFODBBCPGBBCOHBDCSHBBCVIBBCVKBBCJLBBCPLBBCWNBBCRPCBCTQCBCRHBBIVJBBIHLCBIVLBBIWOBBITICBAPKBBARMBBAVMBBASOBBAVPBBAQHBBJSIBBJPJBBJQLBBJSNBBJUPBBJPHBCKRIBBKTJCDKRKCBKSMBBKTNBBKVNBCKTPBBKQIBDHRJCBHRLCBHTMCBHUNBCHTOBBH", "SGBBLLHBBLIIBBLIKBBLKMBBLOEBBGOGBBDRGBBDUHBBDJKBBDOKBBDQNBBDROBBDWPBBDSQBBDJJBBEPPBBETRBBBODBBFQGBBFSHBBFHJBBFILBBFPLBBFQMBBFWNBBFTQBBFVQBBFPGBBCOHBDCRHBBCVIBBCVLBBCHOBBCSPBBCUQBBCTICBIVJBCIPKBBIVMBBIIOBBIPOBBISOBBIWOBBIVPBBIQHBBAPJBBAQLBBARMBCASNBBASIBBJUJBBJULBBJVNBBJPHBCKRIBBKTJBDKQKBBKSKBBKUKBBKSMBBKUMBBKTNBDKVOBBKUPBBKQIBCHRJCBHRKBCHSLBBHTMBBHUNBCH", "IIBBLKKBBLQQBBLIMBBEHRBBESKBBFRLBBFJQCBFODBBCPKBBCILBBIPLBBIHMBBI"] }, "up.medium": { ox: -12.333, oy: -18.667, cw: 1.0208, ch: 1, colors: ["#fdf4b5", "#fdf4b9", "#faf3b3", "#fcf4b6", "#fbf4b4", "#fef4bf", "#fef5bf", "#fdf4b8", "#fff5c8", "#fdf4b8", "#fdf4b7", "#fff5c6"], alphas: [0.095, 0.114, 0.026, 0.058, 0.036, 0.224, 0.314, 0.081, 0.658, 0.14, 0.174, 0.469], frames: ["HGBBCQGBBCRHBBCFJBBCTLBBCFQBBCSQBBCJFGBEIGCBEOGCBEHHBBEQHBBEGIBCERIBCESJBHEFKBGEEMBCETMBCEGPBDERPBDEHRBBEQRBBEKSBBENSBBEKGEBDIHBBDPHBBDHIBBDQIBBDGKBCDRKBCDGNBCDRNBCDHQBBDQQBBDIRBBDPRBBDLSCBDJHBBHOHBBHKHECAIICDAOICDAHJBHAKJBBANJBBAQJBHAILBGAPLBGAGMBBARMBBAJOBEAOOBEAKPBDANPBDALQCCALJCBBKKBBJNKBBJJLBDJOLBDJKOBBJNOBBJLPCBJLKCBKKLBBKNLBBKKNBBKNNBBKLOCBKKMBBFNMBBFLLCBGLNCBGLMCBI", "IFBBCPFBBCFIBBCSIBBCJFCBENFCBEHGBBEQGBBEGHBBERHBBEFJBBESJBBEELBCETLBCEEQBBETQBBEGSBBERSBBELFCBDIGBBDPGBBDHHBBDQHBBDGIBBDRIBBDFKBBDSKBBDENBDDTNBDDFRBBDSRBBDHSCBDPSCBDJGBBHFLBBHFQBBHSQBBHJSGBHOGBBARJBBAFPBBASPBBAGRBBARRBBAIHBBBHIBBBGJBBBSLBBBFOBBBSOBBBGQBBBRQBBBHRBBBQRBBBKGBBJNGBBJPHBBJQIBBJGKBBJFMBCJSMBCJGPBBJRPBBJLGCBKJHBBKHJBBKRKBFKGLBEKHMBFKIOCEKPOCDKKPFDKPRBBKKHFCFIICCFPIBEFKJBBFOJBCFQJBFFHKCCFIMBCFPNBBFKOBBFNOCBFLJDBGJKBEGOLBBGPMBBGKNBBGNNCBGLOCBGKKCBLNKBBLKMDBLLNBBLMKBCIKLCBINLBCIOMBBIMNBBI", "HGBBCQGBBCRHBBCFJBBCTLBBCERBBCTRBBCJFGBEIGCBEOGCBEHHBBEQHBBEGIBCERIBCESJBJEFKBIEEMBFETMBFEGPBDERPBBEHQBCEIRBBEQRCBEKGEBDIHBBDPHBBDHIBBDQIBBDGKBFDRKBBDRNBCDQQCBDJRBBDORCBDJHBBHQJBBHRLBBHHPBBHQPBBHIQBBHKHFBAIICBAPIBBAHJBGAQKBBARMBBAQNBCAIOBCAJPBCAOPCCAKQECAPJBBBQLBBBPOBBBKPBBBNPBBBKIBBJOIBBJIJBBJPKBBJQMBBJJOBBJOOBBJLPBBJILBBKKNBCKONBBKMPBBKNIBBFKJBBFOJBBFIKBBFJLBDFPLBBFIMBBFKMBBFNMCBFNNBBFPNBBFLICBGJJBBGLJBBGKKBBGMKBFGLLBEGNLCBGINBBGNOBBGMJCBLJKBBLLKBBLNKCBLKLBBLPMBBL", "HGBBCQGBBCRHBBCFJBBCSPBBCTQBBCSRBBCJFGBEIGCBEOGCBEHHCBEPHCBEGICBEQICBEGJBJERJCCEFKBIESLBBEEMBEERNDCEHPCDEPPDBETPBBEJQCCEOQBCEQQBCELRDBERRBBEKGEBDQJBBDHKBBDRLBCDSMCBDIOBBDQOBBDJPBBDLQDBDPQBCDSQBBDJHBBHPIBBHHJBBHHOBBHPOBBHMPBBHOPBBHRQBBHKIBBAIKBCAQKBBAHLBBAMLDBAJMCBAOMCBAKNBCAMNBBAONBCAJOBBALOBBAIIBBBKJBBBMKBBBLLBBBHMBBBMMBBBINCBBPNBBBLPBBBKHCBJOHBBJMIBBJPJBCJLKBBJKLBBJIMBBJLMBBJNNBCJKPBBJNHBBKJIBBKMJBBKJKBCKQLBBKNMBBKLNBBKQNBBKNPBBKMHBBFOIBBFIJCBFLJBBFNJBCFPLBBFQMBBFHNBBFLIBBGNIBBGOJBCGKKBBGMOBBG", "NFBBCIGBBCJHCBCPHBBCLKBBCQKBBCHLBBCOMBBCFNBBCLPBBCNQCBCLFCBEJGBBELGBBEMHBHEJICBEQIBBEHJCCEILBEEKLCCENLCBEGMBBEJMBCEPMDBEHNBCEKNBDENNDBELOBBEOOCBEMPBCEPQCBEKGBBDIHBBDLJBBDQJBBDOKCBDGLBBDJLBBDPLCBDSMBBDQNCBDNPCBDSQBBDPRBBDKFBBHMGBBHHICBHLIBBHNIBDHNMBBHTMBBHGNBBHLNBBHNOBBHOGBEAKJBBAGOBBARQBBANGBBBPIBCBJJBCBKKBBBRLBBBHMBBBMOBBBNHBBJLHBBF", "NGBBEPHBBEQIBBERLBCENMBBEFOBBEOOBBEOQDBEKEBBDNFBBDIHBBDKIBBDNJBBDGMBBDSMBBDRNBBDGOBBDPRBBDPJBBATMBBAPIBBJJJBBJSQBBJLGBBKRQBBK", "KDBBCRPBBCQRBBCSRBBCJIBBEPJBBEGMBBESMBBEOOBBEOQBBELFBBDFOBBDQQBBDPRBBDRRBBDPHBBATMBBJSQBBFRQBBG", "LEBBEOIBBETLBBEFOBBEQPBBESPBBETQBCEPRBBESRBBEIIBBDRPBBDQRBBDRRBBAQQBBBTMBBKRQCBG", "SMBBCTPBBCTLBBEQPBBESPBBETQBCEPRCBERPBBDSRBBDRRBBBTMBBKQQBBKRQCBG", "SMBBCQRBBCQPDBETQBCEPRBBERRCBDTMBBJQQBBKRQBBFSQBBG", "SMBBCRPBBCSPBBETQBBEQRBBESRBBERRBBDTMBBBQQBBJRQBBKSQBBG", "SMBBCRPCBCSRBBCTQBBERRBBEQQBBHTMBBARQBBJSQBBF", "TQBBCNDBBEFKBBETMBBDQQBBDRQBBBSQBBF", "NDBBEFKBBETMBBEQQBBERQBBASQBBJ", "TMBBCNDBBEFKBBDRQCBD", "RQBBENDBBDFKBBDSQBBD", "SQBBENDBBDFKBBH", "GQBBENDBBDFKBBB"] }, "up.ultra": { ox: -13.333, oy: -19.667, cw: 1.0192, ch: 1, colors: ["#fb294e", "#fb3657", "#f85b78", "#f799ae", "#f9a4b7", "#fd264b", "#f94664", "#fa3355", "#fb274d", "#f498ad", "#f9647e", "#f695ad"], alphas: [0.118, 0.299, 0.03, 0.096, 0.136, 0.081, 0.428, 0.192, 0.046, 0.042, 0.741, 0.066], frames: ["IGBBCRGBBCHHBBCSHBBCGIBBCTIBBCFKBBCUKBBCFQBBCUQBBCGSBBCTSBBCLFEBIJGCBIPGCBIIHBBIRHBBIHIBBISIBBIGJBCITJBCIFLBFIULBFIGQBCITQBCIHSBBISSBBIJTCBIPTCBILGEBFJHBBFQHBBFIIBBFRIBBFHJBBFSJBBFGLBBFTLBBFGPBBFTPBBFHRBBFSRBBFISBBFRSBBFLTEBFKHGBAJIBBAQIBBAIJBBARJBBAHKBHASKBHAGMBDATMBDAIRBBARRBBAJSBBAQSBBAKIGCHJJBJHQJBJHIKBHHKKBBHPKBBHRKBHHKQBDHPQBDHLRECHLKEBBKLCBBOLCBBKMBEBPMBEBLPBCBOPBCBMQCBBMLCBGLMBDGOMBDGMOBCGNPBBGMMCCKNOBBK", "MECBCJFBBCQFBBCEMBBCEQBBCVQBBCFSBBCUSBBCGTBBCTTBBCKFBBIPFBBIIGBBIRGBBIHHBBISHBBIGIBBITIBBIFKBBIUKBBIVMBCIENBDIVPBBILFEBFJGBBFQGBBFGJBBFTJBBFFLBCFULBCFVOBBFFRBBFURBBFHTBBFSTBBFKGBBAPGBBAIHBBARHBBAHIBBASIBBAGKBBATKBBAFNBEAUNBEAGSBBATSBBAITCBAQTCBALGEBHJHCBHPHCBHIIBBHRIBBHHJBBHSJBCHGLBBHTLBCHGQBCHTQBCHHSBBHSSBBHKTGBHLHEBBJICBBQIBBBIJBBBRJBBBHKBIBSLBHBGMBEBTNBDBIPBEBRPBEBJQDDBOQDDBMRCCBLIFDGJJCHGQJBHGIKBFGRKBFGPLBCGLOBCGOOCCGMPCCGLLEDKPNBBKMOCBK", "MECBCJFBBCQFBBCGIBBCTIBBCEMBBCKFGBIIGCBIQGCBIHHCBIRHCBIHIBBISIBBIGJBBITJBBIFKBCIUKBCIVMBGIENBFIFPBEIUPBEIGRBCITRBCIITKBIKGBBFPGBBFJHBBFHJBBFGKBBFTKBBFFMBDFUMBDFGQBBFTQBBFHSBBFSSBBFLGECAKHBCAPHCBAIICBAQICBAIJBBARJCCAHKBIAGLBFASLCFARQCCAIRBCAJSCBAPSDBALIFBHJJDBHPJCBHIKCBHQKBBHILBGHRLBFHJPBDHQPBDHKQBCHPQBCHLRECHNJCBBLKBBBPKBBBJLBDBQLBCBKNBBBPOBCBKPCBBLQEBBMJBHGKKBDGNKBGGLLBBGOLCDGLNBCGJOCBGOOBCGQOBBGOKBBKLMBBKQNBBK", "MECBCJFBBCQFBBCGIBBCTIBBCEMBBCKTBBCPTBBCKFGBIIGEBIOGEBIHHDBIQHDBIHIBCIRICBIGJBEISJCBIFKBJITKCJIVMBGIENBFIGPBEISRBCIHSCBIRSBBILTEBIMGCBFKHBBFIIBBFHKBBFSKBBFGNBCFHQBCFSQBBFIRBBFRRBBFJSBBFQSBBFMHEBAJICBAQIBCAIJCBARJBDAHLCBASLBFAHMBEAIPCCAQPCCAKQBDAPQBDAJRBBALRECAQRBBALHBBELIFBHKJCBHNJBBHIKBBHLKBBHQKBCHJLBEHMLCBHIMBCHOMCBHRMBBHKNCDHPNCCHOOBBHMPBCHPPBBHLQBBHNQBBHMJBCBPJBBBJKCBBNKCBBKLBCBOLBBBLMDBBQMBBBMNDBBRNBCBIOBBBMOCBBNPCBBOQBBBOJBBGPKBCGLLBBG", "OGCBCJHBBCRIBBCHLBBCGNBCCRPBBCHQBBCJRBBCQRBBCMGCBJKHBDJMHBBJLIBCJNIBBJQIBBJRJBBJNKBBJJLBBJRLBBJHNBBJRNCBJIOBBJILBBIMLCDISLBBILMBHIOMCBIJNCEIPNCCIOOBBIMPBEIIQBBINQBDIQQBBIKRBBIORCBIOSBBILHBBLJIBBLIKCBLMKBBLRKBBLQLBCLHMEBLNOBBLROCBLIPBBLPPBCLOQBBLMOBBFLGBBDNHBBDPHBBDIJCBDMJEBDLKBBDOKCCDRMBBDONBBDHOBBDNPCBDQPBBDOHBCEPIBBEQJBCEKKBCELLBBESMBBEINBBEHPBBEMIBBH", "PGBCCMJBBCRJBBCLKBBCPRBBCLJBBJHMBBJONBBJSOBBJGPBBJPPBBJJIBBLOKBBLHNBBLHPBBLLFBBDOGBBDQKBBDNMBBDQNBBDMHBBEQJBBEKKBBE", "JJBBCKKBBCPKBBCLEBBJOFBBJKJBBJHKBBJHNBBJKNBBJNPBBJQKBBLGPBBLNIBBDQLBBDPPBBDMGBBEQIBBETOBBE", "QHCBCGPBBCMFBBJPJBBJKMBBJNNBBJIOBBJJJBBLQJBBLKLBBLPPBBLQIBBDTLBBDPMBBDPQBBDTNBBETMBBH", "JIBBCNLBBCIQBBCTLBBJPMBBJGOBBJJPBBJPJBBLKKBBLIPBBLTJBCDILBBDPNBBEHOBBE", "NIBBCGNBBCROBCCTHBBJKIBBJJNBBJUPBBJIIBBLTIBBLPJBCLSNBBLINBBDHLBBEGMBBE", "GLBBCONBCCPGBBJILBBJMOBBJJQBBJSKBBLLPBCLRMBBDUNBBDGKBBE", "RJBBJJOBBJGIBBLULBBLTNBBLOLBBDMMBBDLNBBEGPBBE", "JLBCCLLBBJTLBBJOIBCLNPBBLLKCBDGNBBB", "JPBBCJRBBCMIBBJJQBBJOGBBLIQBBLNNBCDRPBBDGLBBE", "LNBCCSNBBCJPBBCIPBBJGJBBLNLBBLROCBLNMBBDRNBBDIOCBE", "JLBBCJNBBCNJBBJRLBBJMOBBJNKBBLLMBBLMPBBLSPBBLSKBCDJMBBDMNBBDIMBBERMBBE", "IQBBCJJBBJIKBBJSMBBJGNBBJNOBBJSHBBLNIBBLMLBBLMNBBLLKBBDRKBBDSNBBDGOBBE", "LJBBCSLBBCLICBJRIBBJMLBBJPPBBJNLBBLGOBBLIOBBLJQBBLSKBBDGLBBDKOBBDQQBBDNMBBE"] }, "up.xhigh": { ox: -12.833, oy: -19.167, cw: 0.9808, ch: 0.975, colors: ["#fcf6c4", "#d6ead7", "#a8def6", "#a6dff5", "#b5e4ed", "#e7efd0", "#faf4b8", "#dcebd4", "#dcebd3", "#a3ddf2", "#fbf4bf", "#bbe3e4"], alphas: [0.043, 0.082, 0.044, 0.06, 0.736, 0.121, 0.032, 0.298, 0.191, 0.033, 0.059, 0.474], frames: ["JFBBGQFBBGFKBBGFRBBGURBBGKFGBAIGCBAQGCBAHHCBARHCBAGIBDATIBCAUKBHAFLBGATQBDAGRBCAHSBBASSBBAJTBBAQTBBAKGBBKPGBBKHIBBKSIBBKTKBBKGQBBKKTGBKLGEBBJHBBBQHBBBHJBBBSJBBBGLBCBTLBBBTOBCBGPBBBHRBBBSRBBBISBBBRSBBBKHGCFIICCFQICCFHKCCFRKCCFHMBFFSMCCFGNBCFRNBFFSOBDFIPBDFJRCCFPRCCFLSEBFKJGCIJKBHIQKBHIKLBBIPLBBIIMBDIRMBBIKPBCIPPBCILQECILLEBHKMBDHOMCBHPNBCHOOBCHLPDBHLMDBLLNBCLONBBLMOCBLMNCBE", "JFBBGHGBBGSGBBGGHBBGTHBBGEMBBGERBBGVRBBGQFBBAFJBBAUJBBAVMBCAENBBAEQBBAVQBBAGTBBATTBBAKFBBKPFBBKIGBBKRGBBKGIBBKTIBBKFKBBKUKBBKEOBBKFSBBKUSBBKLFEBBHHBBBSHBBBFLBBBULBBBVOBCBEPBBBFRBBBURBBBHTCBBRTCBBJGIBFIHBBFRHBBFHIBBFSIBCFGJBCFTJBCFFMBFFUMBCFUPBCFGSBBFTSBBFJTIBFJHCBIQHBBIIIBBIRIBBIHJBCISKBBIGLBCITLBCIUOBBIGPBDITPBDIHRBCISRBCIISBBIRSBBILHFDHJICDHQIBFHIJBJHRJBJHPKBBHHLBGHJLBIHSLBGHGNBCHTNBCHQOBFHKPBEHNPDEHLQCDHLKEBLKLCBLPLBCLKMBDLLNBDLQNBBLOOCBLMPBBLMLDDELMBBEPNBBEMOCBE", "JFBBGFKBBGEMBBGESBBGVSBBGKFHBAIGCBAQGCBAHHBBASHBBAGIBCATIBCAUKBJAFLBIAVMBGAENBFAGRBCATRBCAHSBBASSBBAKGBBKIHBBKRHBBKHIBBKSIBBKGKBBKTKBBKGQBBKTQBBKJTIBKLGFBBGLBBBTLBBBGPBBBTPBBBHRBBBSRBBBISBBBRSBBBJHIBFIIDBFQICBFHJCCFRJCCFHLBGFSLBGFGMBDFTMBDFIQBCFRQBCFJRCCFPRCCFLSEBFMIEBIJJCBIQJBCIJKBBIILBDIRLBCIJMBBIROBCIIPDBIPPCCIJQGBILREBILIBBHMJCBHPJBBHLKBBHNKBBHQLBCHMMCBHJNDCHNNBBHPNBCHRNBBHIOBBHOOBBHQOBBHMPBBHLJBBLOJBBLKKBDLMKBCLPKBDLJLBBLLLBCLNLCBLOMBCLMNBCLQNBBLNOBCLLPBBLOPBBLOKBBE", "JFBBGFKBBGEMBBGKFHBAIGEBAPGDBAHHCBARHCBAGICBASICCAGJBKATKCJAFLBIAVMBGAENBFASQBDAHRCCARRBCAJSBBAQSBBAOGBBKJHBBKHKBBKSKBBKSPBBKHQBBKQRBBKKSBBKPSBBKMGCBBKHBBBMHBBBQHBBBIICBBRIBBBHJCBBHLBBBSLBBBHPBBBIQBBBRQBBBJRBBBLSEBBNHDBFKIBCFNIBBFQJCBFNKBBFRKBCFILBCFHMBDFJNBEFQNBEFSOBBFIPBBFKPBDFRPBBFMQDCFLRBBFPRBBFLIBDIQIBBINJBBIPJBBIKKBBIJLBCIMLCDIPLBGIKMCDIOMBDIQMDBIINBCIRNCBINOBBIROBBILPCBILQBBILHBBHMIBBHPIBBHJJBCHOJBDHIKBBHMKBBHPKCBHKLCBHQLBBHMOBBHNPCBHOIBBLMJBBL", "LFBBGKGBBGQGBBGJHBBGSLBBGROBCGJQCBGOQBBGQQBBGMGEBAKHBDAIIBBANIBBAQICBAJJBBAPJBBAMKDBASKBBAILBBAMLCDARLBBAKMCCAOMDBATMBBAGNBDAJNBDAQNCBAIOBCAKOBCANOEBALPDCAQPBBAMRDBALHBCKOIBBKHJBBKIKCBKJLBBKLLBBKOLCBKINBBKONCBKSNBBKLOBBKPIBBBKKBBBPKBBBRKBBBHMBBBJMBBBRMCBBHOBBBPPBBBLGBBFPHCBFJIBBFIJBBFOJBBFLKBBFQLBBFHNBBFMOBBFSOBBFHPBBFOPBBFPQBBFMHBCIOHBBIQKBBIKLBBIMJBBHQJBBH", "LGBCGIHBBGRKBBGTOBBGKFCBAKKBBAHNBBAPNBBAPPBBAPRBBAOGBBKRIBBKSJBBKQKBBKMGBBBQGBBBMIBBBQIBBBLJBBBPKBBBMHBBFJKBBFGPBBF", "LGBBGRKBBGFPBBGHPBBGFFBBJJGBBJJLBBJSNBBJLOBBJTOBBJIRBBJRRBBJRHBCAPJBCAGECBCGFBBCFHBBCKIBBCGJBBCGLBBCGNBBCRNBBCSQBBCGPBBKHFBBDIGBBDQNBBDKPBBDJQBBDFGBBBMGBBBGHBCBJHBCBGKBBBJKBBBILBBBPNBBBMOCBBSPBBBQRBBBMSCBBOOBBFSOBBFLPBBFKQBBFRQBBFNRDBFGGCBIIHBBIHLBBIPOCBIMPBBIJRBBILSBBIJJBBHIKBBHROBBHQQBBHHHBELIIBCLNPCBLRPBBLLQBBLPQBBLKRBCLMRBBLJSBBLPPCBEMQDBELRBBE", "HEBCJFFBBJFHBBJJHBBJGKBBJJKBBJILBBJSPBBJLFCBARJBBAHOBBAFPBBAGFBBCIGBBCGIBCCPOBBCSOBBCLPBBCNREBCMSBBCPJBBKOOBBDKQBBDLSBBDFGBBBGHBBBRHBBBJIBCBHLBBBQOBBBRQBBBGGCBFIHBBFPNBBFNOBCFMPBBFHIBCIIKBBIOPBBILQBBIJRBBIMRBBIKSBBIHHBBHROBBHQQBBHJSBBHIIBCLHKBBLPPDBLNQDBLKRCBLMQBBE", "PLBBGOMBBGHNBBGJIBBANLBBKPMBBKNMBBB", "HMBBGJOCBGTFBBJTKBBJLLBBJRMBBJLOBBJOOBBJNDBBCSEBBCLFBBCMHBBCMKBBCTPBBKODBBDMEBBDLGBBDSLBBDLMBCDPDCBBMGBBBNHCBBPIBBBTIBCBOJBBBMLBBBQMBBBPNBBBMOCBBPHBBFTHBBFPJBBFNKCBFSKBBFRLBBFONBBFNEBBIREBBISFBBIPGBBITGBBIQHBCINJBBIMMBBIPMBBIOEDBHMFBBHNGCBHQGBBHQJBBHSJBBHPKBBHNLBBHQLBBHMNCBHPFDBLRGCDLRKBBLOMBBLNFCBERJBBEQKBBEOLCBENMBBE", "SEBBJTFBBJLGBBJPNBBJJNBBAOOBBAODCBCLFBBCMHBBCPIBBCTIBCCNLBBCMMBBCQMBBCQDBBDMEBBDOKBBDSKBBDRLBBDONBBDNEBBBMGBBBOHCBBQIBBBSFBBFNHBBFQHBBFTHBBFPJCBFSJBBFPKBBFPMBBFTOBBFOEBBIREBBIMFBBIPGBBITGBBIQLBBIMNBBIPECBHRFBBHNGCBHQGBBHRHBCHSIBBHRKBBHOLBBHNNBBHNFBBLPFCBLRGCBLSHBBLQKBBLPLBBLNMCBLOFBBERJBBE", "ONBBAJMBBKTMBCB", "PRBBGLRBBJKSBBJITBBJQFBBCNIBBCTJBBCMKBHCJNDBCPNBBCGOBBCRQBBKTFBBDPHBBDTIBBDSKBBDRLBBDQMBBDFPBBDRFBBBQGBBBOIBBBNNCBBHOBBBLQBBBSFBBFQHBBFTHBBFNJCBFSJBBFNKBBFRKBBFQLBBFTLBBFPMBBFIOBBFFQBBFKRBBFJSBBFTGBBIPIBBISIBBINMBBIJOBBIGPBBIKQBBIFRBCIHTBBIRGCBHRHBBHRJBBHNLBBHLOBCHJRBBHGTBBHSHBBLQIBBLPJBBLOKBBLQKBBLPLBBLKOBBLIPBCLGQBBLHRBBLISBBLRIBBEQJBBEPKBBEOLBCEHPBCEJPCBEJQBBEGRBCEIRBBEHSBBE", "QMBBGROBBGQPBBGQFBBJTFBBJOIBBJONBBJLQBBJKRBBJTKBBATIBBCNJCBCSJBBCNKBBCMLBBCIOBBCITBBCJKBBKPPBBKRPBBKRFBBDQGBCDPIBBDRKBBDQLBBDGPBBDFQBBDJSBBDTHBBBTJBBBPMBBBLPBBBKQBBBFRBCBSFBBFSIBBFNLBCFJOBBFHTBBFRGBBITGBBIPJBBIRJBBIPLBBILOBBIJRBBISGBCHRHBBHQIBBHOKBBHQKBBHKOBCHHPCBHISBBHGTBBHRIBBLOMBBLJPBCLGQBCLIQBBLHRBBLQJBBEPKBBEOLBBEHQBBEIRBBEGSCBE", "THBBGPLBBGJJBBAPNCBKHPBBKIQBBKRNBBB", "UHBBJRNBBJPMBBARGBBCOHBBCSPBBCPGBBDTHBBDOIBBDUQCBDQGBBBSHBBBPLBBBQMBBBWMBBBHNBBBSOBBBIPBBBWPBBBUICBFPJBCFRMBBFSNBBFRHBBIPIBBITIBBIVKBCIQLBBIWNBBIVPBBIPHBBHVJBBHQKBBHSMBBHVMBBHTNBBHWOBBHTPBBHQHBBLSIBBLQJBBLTJCDLSKBBLRLBBLVNBBLTOBBLUPBBLQICBERJCBERKBBESLBBETMCBEUNBCEVOBBE", "PGBBJRGBBJOHBBJSPBBJSHBBCWMBBCQLBBDRMBBDSOBBDWPBBDUQBBDQGBBBTIDBBPKBBBHLBBBSNBBBIOBBBTQBBBVQBBBRHBBFPIBCFVLBBFWNBBFPHBBIVJBCIQKBBISMBBIVMBBITPBBIVPBBISIBBHUJBBHSKBBHRLBBHTNBCHWOBBHQHBBLRIBBLQJBBLSJCBLTKCCLTMBBLVNBBLUPBBLQIBBERJBCESLBBEUMBDEVOBBE", "HJBBKINBBKULBBBTOBBB"] } };

  // ../../hooks/sprite.ts
  var TICK = 80;
  var DT = TICK / 1000;
  var HALF = TICK / 2;
  var MAX_BOXES = 680;
  var UC = 0.336;
  var UL = UC / 2;
  var FADE2 = 9;
  var CELL2 = 0.5;
  var recs = new WeakMap;
  function hash2(a, b = 0) {
    let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  var fract = (v) => v - Math.floor(v);
  var clamp3 = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var smooth3 = (u) => u * u * (3 - 2 * u);
  var r2 = (v) => Math.round(v * 100) / 100;
  function mix3(a, b, k) {
    let out = "#";
    for (let i = 1;i < 7; i += 2) {
      const va = parseInt(a.slice(i, i + 2), 16);
      const vb = parseInt(b.slice(i, i + 2), 16);
      const v = Math.round(va + (vb - va) * k);
      out += (v < 16 ? "0" : "") + v.toString(16);
    }
    return out;
  }
  var half2 = (a) => 1 - Math.sqrt(1 - clamp3(a, 0, 0.999));
  function alpha2(hex, a) {
    const v = Math.round(clamp3(a, 0, 1) * 255);
    return hex + (v < 16 ? "0" : "") + v.toString(16);
  }
  var GOLD = { main: "#ffcf1f", shade: "#d98f00", light: "#fff6b8" };
  var FORMS = {
    low: { eye: "#1b1b1a", twinkles: 0, twinkle: "", sparks: 0, spark: "", bolts: 0, bolt: "", shake: 0 },
    medium: {
      halo: { color: "#ffd84d", strength: 0.085 },
      eye: "#1b1b1a",
      rim: "#ffe9a3",
      twinkles: 7,
      twinkle: "#fff3b0",
      sparks: 5,
      spark: "#ffe98a",
      bolts: 0,
      bolt: "",
      shake: 0
    },
    high: {
      flame: { outer: "#ff9a00", mid: "#ffc81a", core: "#fff3ad", glow: "#ffcb3d", height: 21, reach: 10, speed: 1 },
      hair: { ...GOLD, scale: 1 },
      eye: "#0b4f4a",
      rim: "#fff2a6",
      twinkles: 0,
      twinkle: "",
      sparks: 12,
      spark: "#fff6c2",
      bolts: 0,
      bolt: "",
      shake: 0
    },
    xhigh: {
      flame: { outer: "#ff9200", mid: "#ffc81a", core: "#fff7c4", glow: "#ffcb3d", height: 24, reach: 10.5, speed: 1.25 },
      hair: { ...GOLD, scale: 1.22 },
      eye: "#0b4f4a",
      rim: "#fff6c0",
      twinkles: 0,
      twinkle: "",
      sparks: 16,
      spark: "#fff6c2",
      bolts: 3,
      bolt: "#58b8ff",
      shake: 0.1
    },
    max: {
      flame: { outer: "#1a55e8", mid: "#25b4ff", core: "#d9f7ff", glow: "#3d9dff", height: 28, reach: 11, speed: 1.6 },
      hair: { main: "#31bcff", shade: "#0b6fd8", light: "#c9f3ff", scale: 1.15 },
      eye: "#0a3f73",
      rim: "#bff1ff",
      twinkles: 5,
      twinkle: "#e8fbff",
      sparks: 24,
      spark: "#d6f6ff",
      bolts: 3,
      bolt: "#7fe0ff",
      shake: 0.18
    },
    ultra: {
      flame: { outer: "#c8102e", mid: "#ff3b66", core: "#ffc9da", glow: "#ff2448", height: 30, reach: 11, speed: 1.9, sharp: true },
      hair: { main: "#2b0c12", shade: "#160509", light: "#ff6a88", scale: 1.05 },
      eye: "#5c0a14",
      rim: "#ff9fb4",
      twinkles: 0,
      twinkle: "",
      sparks: 30,
      spark: "#ffc2d2",
      bolts: 0,
      bolt: "",
      shake: 0.22,
      tint: "#e5263a",
      beam: "#ff5c8a",
      quake: "#ff6a3d",
      pulse: 0.85
    }
  };
  var CLAWD_INK = ["", "#d97757", "#be694d", "#141413", "#8b8b8b", "#d97757"];
  var STILL2 = ANIMS.Laptop[0] ?? 0;
  var PLAYLIST = [];
  for (const name of ["Laptop", "Stretching", "CrabWalking", "Snooze"]) {
    for (let i = 0;i < 90; i++)
      PLAYLIST.push(STILL2);
    PLAYLIST.push(...ANIMS[name]);
  }
  var frameAt = (n) => PLAYLIST[n % PLAYLIST.length] ?? STILL2;
  var decoded2 = new Map;
  function rectsOf2(frame) {
    let list = decoded2.get(frame);
    if (!list) {
      list = [];
      const text = FRAMES[frame] ?? "";
      for (let i = 0;i + 4 < text.length; i += 5) {
        const v = (k) => parseInt(text.charAt(i + k), 36);
        list.push([v(0), v(1), v(2), v(3), v(4)]);
      }
      decoded2.set(frame, list);
    }
    return list;
  }
  var SPIKES = [
    [0.22, 3.6, 5.4, -1.2, 0],
    [0.78, 3.6, 5.4, 1.2, 0],
    [0.08, 3, 3.8, -1.5, 1],
    [0.5, 3.8, 6.6, 0.25, 1],
    [0.92, 3, 3.8, 1.5, 1],
    [0.3, 2.6, 2.4, -0.8, 2],
    [0.68, 2.8, 3.1, 0.6, 2]
  ];
  var heads = new Map;
  function headOf(frame) {
    const known = heads.get(frame);
    if (known)
      return known;
    const head = HEADS[frame];
    if (!head)
      return;
    const body = rectsOf2(frame).filter((r) => r[4] === 1 || r[4] === 2 || r[4] === 5);
    const span = (y) => {
      const on = body.filter((r) => r[1] <= y && r[1] + r[3] > y);
      return on.length ? [Math.min(...on.map((r) => r[0])), Math.max(...on.map((r) => r[0] + r[2]))] : [head[0], head[1]];
    };
    let x0 = head[0];
    let x1 = head[1];
    const [b0 = x0, b1 = x1] = span(head[2] + 1);
    let need = 16 - (x1 - x0);
    const left = Math.max(0, Math.min(need, x0 - b0));
    x0 -= left;
    need -= left;
    x1 += Math.max(0, Math.min(need, b1 - x1));
    const out = [x0, x1, x0 < head[0] || x1 > head[1] ? head[2] + 1 : head[2]];
    heads.set(frame, out);
    return out;
  }
  function drawAura(put, fl, cx, ground, t, n, boost, k, col = 0.5) {
    const cy = ground - 4.6;
    const up = (fl.height - 4.6) * boost;
    const Ru = up * 0.55;
    const Rs = fl.reach * 0.66;
    const Rd = 5.6;
    const K = fl.sharp ? 13 : 9;
    const spikes = [];
    for (let i = 0;i < K; i++) {
      const u = -1 + 2 * i / (K - 1);
      const a0 = u * 1.5 + (hash2(i, 7) - 0.5) * 0.12;
      const saw = fract(t * fl.speed * (0.9 + hash2(i, 3) * 1.1) + hash2(i, 5));
      const flick = 0.55 + 0.45 * (saw < 0.8 ? saw / 0.8 : 1 - (saw - 0.8) / 0.2);
      const jitter = 0.95 + 0.1 * hash2(n, i + 40);
      const e = (up - Ru) * (0.15 + 0.85 * Math.pow(Math.max(0, Math.cos(a0)), 1.5)) * (0.75 + 0.25 * hash2(i, 9)) * flick * jitter * (fl.sharp ? 1.3 : 1);
      const w = fl.sharp ? 0.11 + 0.06 * hash2(i, 11) : 0.17 + 0.08 * hash2(i, 11);
      spikes.push({ a: a0 + 0.07 * Math.sin(t * 4 + i * 1.9), w, e });
    }
    const radius = (a) => {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rv = ca >= 0 ? Ru : Rd;
      let r = 1 / Math.sqrt(ca * ca / (rv * rv) + sa * sa / (Rs * Rs));
      let extra = 0;
      for (const sp of spikes) {
        const d = Math.abs(a - sp.a) / sp.w;
        if (d < 1)
          extra = Math.max(extra, sp.e * Math.pow(1 - d, 1.3));
      }
      r += extra;
      return r;
    };
    drawEllipse(put, cx, cy - 2.5, Rs * 1.5, Ru * 1.45, ground, fl.glow, 0.1 * k, 1);
    drawEllipse(put, cx, cy - 2, Rs * 1.2, Ru * 1.2, ground, fl.glow, 0.12 * k, 1);
    const row = 0.25;
    const half = Math.ceil(Rs + 3);
    const top = Math.max(0, ground - up - 4.5);
    const bands = [
      [1, alpha2(fl.outer, half2(0.56 * k))],
      [0.76, alpha2(fl.mid, half2(0.7 * k))],
      [0.5, alpha2(fl.core, half2(0.78 * k))]
    ];
    for (let x = -half;x < half; x += col) {
      const dx = x + col;
      const from = [-1, -1, -1];
      for (let y = top;y <= ground + row / 2; y += row) {
        const dy = y + row / 2 - cy;
        const ended = y >= ground;
        const wx = dx * (1 + 0.05 * Math.max(0, -dy));
        const ratio = ended ? 9 : Math.hypot(wx, dy) / radius(Math.atan2(wx, -dy));
        for (let k = 0;k < 3; k++) {
          const band = bands[k];
          if (!band)
            continue;
          const start = from[k] ?? -1;
          if (ratio < band[0]) {
            if (start < 0)
              from[k] = y;
          } else if (start >= 0) {
            put(cx + x, start, col * 2, y - start, band[1]);
            from[k] = -1;
          }
        }
      }
    }
  }
  function drawEllipse(put, cx, cy, rx, ry, ground, hex, a, col = 0.5) {
    const color = alpha2(hex, half2(a));
    for (let x = -rx - col;x < rx; x += col) {
      const u = (x + col) / rx;
      if (u * u >= 1)
        continue;
      const half = ry * Math.sqrt(1 - u * u);
      const top = cy - half;
      const bottom = Math.min(ground, cy + half);
      if (bottom - top > 0.2)
        put(cx + x, top, col * 2, bottom - top, color);
    }
  }
  function drawTwinkles(put, count, color, cx, cy, t, k) {
    for (let i = 0;i < count; i++) {
      const period = 1.5 + hash2(i, 21) * 1.6;
      const cycle = Math.floor(t / period + hash2(i, 22));
      const ph = fract(t / period + hash2(i, 22));
      const b = Math.pow(Math.sin(Math.PI * ph), 2);
      if (b < 0.08)
        continue;
      const ang = hash2(i, cycle + 23) * Math.PI * 2;
      const d = 6.2 + hash2(i, cycle + 24) * 4.2;
      const x = cx + Math.cos(ang) * d;
      const y = cy - 2.5 + Math.sin(ang) * d * 0.85;
      const arm = 0.3 + 1.1 * b;
      const c = alpha2(color, (0.35 + 0.65 * b) * k);
      put(x - arm, y - 0.11, arm * 2, 0.22, c);
      put(x - 0.11, y - arm, 0.22, arm * 2, c);
      put(x - 0.25, y - 0.25, 0.5, 0.5, alpha2("#ffffff", b * k));
    }
  }
  function drawSparks(put, count, color, cx, ground, reach, rise, t, speed, k) {
    for (let i = 0;i < count; i++) {
      const period = (0.7 + hash2(i, 31) * 0.9) / speed;
      const cycle = Math.floor(t / period + hash2(i, 32));
      const ph = fract(t / period + hash2(i, 32));
      const x = cx + (hash2(i, cycle + 33) * 2 - 1) * reach;
      const y = ground - 1 - ph * rise * (0.55 + 0.45 * hash2(i, 34));
      const len = 0.5 + hash2(i, 35) * 1.4;
      put(x, y, 0.24, len, alpha2(color, Math.sin(Math.PI * ph) * 0.95 * k));
    }
  }
  function drawBolts(put, count, color, cx, cy, n) {
    const G = 0.5;
    const lit = new Map;
    const mark = (gx, gy) => {
      let row = lit.get(gy);
      if (!row)
        lit.set(gy, row = new Set);
      row.add(gx);
    };
    const line = (x0, y0, x1, y1) => {
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / G));
      for (let s = 0;s <= steps; s++) {
        mark(Math.round((x0 + (x1 - x0) * s / steps) / G), Math.round((y0 + (y1 - y0) * s / steps) / G));
      }
    };
    const era = Math.floor(n / 3);
    for (let b = 0;b < count; b++) {
      const seed = era * 31 + b * 977;
      if (hash2(seed, 1) > 0.6 || n % 3 === 2)
        continue;
      let k = 2;
      const rnd = () => hash2(seed, k++);
      const ang = rnd() * Math.PI * 2;
      let x = Math.cos(ang) * (4.5 + rnd() * 2.5);
      let y = Math.sin(ang) * (3 + rnd() * 3.5) - 1.5;
      let dir = ang + Math.PI / 2 + (rnd() - 0.5) * 1.2;
      const segs = 5 + Math.floor(rnd() * 3);
      for (let s = 0;s < segs; s++) {
        dir += (rnd() - 0.5) * 1.9;
        const len = 1.3 + rnd() * 1.5;
        let nx = x + Math.cos(dir) * len;
        let ny = y + Math.sin(dir) * len * 0.9;
        if (Math.hypot(nx, ny) > 10) {
          dir += Math.PI * 0.6;
          nx = x + Math.cos(dir) * len;
          ny = y + Math.sin(dir) * len * 0.9;
        }
        line(x, y, nx, ny);
        if (s === 2 && rnd() > 0.5) {
          const bd = dir + (rnd() > 0.5 ? 1 : -1) * 0.9;
          line(nx, ny, nx + Math.cos(bd) * 1.6, ny + Math.sin(bd) * 1.6);
        }
        x = nx;
        y = ny;
      }
    }
    const glow = alpha2(color, 0.42);
    const runs = [];
    for (const [gy, row] of lit) {
      const xs = [...row].sort((a, b) => a - b);
      let from = xs[0] ?? 0;
      let prev = from;
      for (const gx of xs.slice(1)) {
        if (gx > prev + 1) {
          runs.push([gy, from, prev]);
          from = gx;
        }
        prev = gx;
      }
      runs.push([gy, from, prev]);
    }
    for (const [gy, from, to] of runs)
      put(cx + (from - 0.6) * G, cy + (gy - 0.6) * G, (to - from + 2.2) * G, G * 2.2, glow);
    for (const [gy, from, to] of runs)
      put(cx + from * G, cy + gy * G, (to - from + 1) * G + 0.06, G + 0.06, "#ffffff");
  }
  function drawClawd(put0, frame, eye, rim, hair, left, ground, t, tint, tintK = 0, sx = 1, sy = 1) {
    const ox = left + 15 * CELL2;
    const put = sx === 1 && sy === 1 ? put0 : (x, y, w, h, c) => put0(ox + (x - ox) * sx, ground - (ground - y) * sy, w * sx, h * sy, c);
    const top = ground - BOX.height * CELL2;
    const ink = [...CLAWD_INK];
    ink[3] = eye;
    if (rim)
      ink[5] = mix3("#d97757", rim, 0.6);
    if (tint && tintK > 0)
      for (const i of [1, 2, 5])
        ink[i] = mix3(ink[i] ?? "", i === 2 ? mix3(tint, "#5a0a10", 0.45) : tint, tintK);
    for (const [x, y, w, h, c] of rectsOf2(frame)) {
      put(left + x * CELL2, top + y * CELL2, w * CELL2 + 0.08, h * CELL2 + 0.08, ink[c] ?? "");
    }
    const head = headOf(frame);
    if (!hair || !head || hair.scale < 0.05)
      return;
    const G = 0.25;
    const x0 = left + head[0] * CELL2;
    const width = (head[1] - head[0]) * CELL2;
    const foot = top + head[2] * CELL2;
    const tall = 7.4 * hair.scale + 1;
    const GW = Math.ceil((width + 6) / G);
    const GH = Math.ceil(tall / G);
    const gx0 = x0 - 3;
    const gy0 = foot - tall;
    const grid = new Uint8Array(GW * GH);
    const palette = ["", hair.main, hair.shade, hair.light, mix3(hair.shade, "#2a1400", 0.3)];
    for (let gx = Math.round(3 / G);gx < Math.round((3 + width) / G); gx++) {
      for (let gy = GH - 2;gy < GH; gy++)
        grid[gy * GW + gx] = 2;
    }
    SPIKES.forEach((spike, i) => {
      const [at, w, h0, lean0, row] = spike;
      const base = 3 + at * width;
      const a = w / 2;
      const h = h0 * hair.scale * (0.96 + 0.06 * Math.sin(t * 9 + i * 1.7));
      const tip = base + clamp3(lean0 + Math.sin(t * 7 + i * 2.3) * 0.16, -a * 0.85, a * 0.85);
      const g0 = Math.max(0, Math.floor((base - a) / G));
      const g1 = Math.min(GW - 1, Math.ceil((base + a) / G));
      for (let gx = g0;gx <= g1; gx++) {
        const m = (gx + 0.5) * G;
        const k = m <= tip ? (m - (base - a)) / (tip - (base - a)) : (base + a - m) / (base + a - tip);
        if (k <= 0)
          continue;
        const hh = h * Math.pow(Math.min(1, k), 0.85);
        const shaded = m > tip + a * 0.16;
        const streak = row > 0 && !shaded && m > tip - a * 0.5 && m < tip - a * 0.08;
        const y0 = Math.max(0, Math.round((tall - hh) / G));
        for (let gy = y0;gy < GH; gy++) {
          const rise = (tall - (gy + 0.5) * G) / hh;
          let color = row === 0 ? shaded ? 4 : 2 : shaded ? 2 : 1;
          if (streak && rise > 0.12 && rise < 0.66)
            color = 3;
          grid[gy * GW + gx] = color;
        }
      }
    });
    let open = new Map;
    const flush = (key, o) => {
      const [a, b, color] = key.split(":");
      const from = Number(a);
      const to = Number(b);
      put(gx0 + o.x * G, gy0 + from * G, o.w * G + 0.08, (to - from) * G + 0.08, palette[Number(color)] ?? "");
    };
    for (let gx = 0;gx <= GW; gx++) {
      const next = new Map;
      if (gx < GW) {
        let start = 0;
        let cur = grid[gx] ?? 0;
        for (let gy = 1;gy <= GH; gy++) {
          const v = gy < GH ? grid[gy * GW + gx] ?? 0 : 0;
          if (v === cur && gy < GH)
            continue;
          if (cur) {
            const key = `${start}:${gy}:${cur}`;
            const was = open.get(key);
            if (was) {
              was.w += 1;
              next.set(key, was);
              open.delete(key);
            } else
              next.set(key, { x: gx, w: 1 });
          }
          start = gy;
          cur = v;
        }
      }
      for (const [key, o] of open)
        flush(key, o);
      open = next;
    }
  }
  var surgeOf = (form, t) => form.pulse ? Math.exp(-fract(t / form.pulse) * 5) : 0;
  function drawKiokenBehind(put, form, k, cx, ground, t, col = 0.5) {
    const glow = form.flame?.glow ?? "#ff2448";
    const surge = surgeOf(form, t);
    for (const [rx, ry] of [[14, 17], [11, 14], [8, 11]]) {
      drawEllipse(put, cx, ground - 7, rx, ry, ground, glow, (0.03 + 0.02 * surge) * k, col * 2);
    }
    if (form.quake)
      drawEllipse(put, cx, ground, 15 * (1 + 0.15 * surge), 1.4, ground, form.quake, (0.15 + 0.25 * surge) * k, col);
    if (!form.beam)
      return;
    const half = 3 * (1 + 0.6 * surge) * (0.92 + 0.08 * Math.sin(t * 31));
    const foot = ground - 6;
    const top = foot - 20;
    for (let x = -half - col;x < half; x += col) {
      const d = Math.abs(x + col) / half;
      if (d >= 1)
        continue;
      const a = Math.pow(1 - d, 2.4) * (0.45 + 0.4 * surge) * k;
      for (let j = 0;j < 4; j++) {
        const y0 = top + (foot - top) * j / 4;
        const y1 = top + (foot - top) * (j + 1) / 4;
        put(cx + x, y0, col * 2, y1 - y0, alpha2(form.beam, half2(a * (0.3 + 0.7 * ((j + 1) / 4)))));
      }
    }
  }
  function drawKiokenDebris(put, form, k, cx, ground, t) {
    if (!form.pulse || !form.quake || k < 0.5)
      return;
    const per = form.pulse;
    const cycle = Math.floor(t / per);
    const ph = fract(t / per);
    const tau = ph * per;
    for (let i = 0;i < 10; i++) {
      const side = hash2(cycle, i * 3) < 0.5 ? -1 : 1;
      const x = cx + side * (2 + hash2(cycle, i * 3 + 1) * 4 + tau * (10 + 16 * hash2(cycle, i * 3 + 2)) * (1 - ph * 0.5));
      const size = 0.6 + hash2(i, cycle + 5) * 0.7;
      const y = ground - size - hash2(i, cycle + 6) * 0.8 - tau * 1.5;
      put(x - size / 2, y, size, size, alpha2(mix3(form.quake, "#5a0a10", ph), Math.pow(1 - ph, 1.5) * 0.65 * k));
    }
    for (let i = 0;i < 6; i++) {
      const x = cx + (hash2(cycle, i + 40) * 2 - 1) * 9 + (hash2(cycle, i + 50) - 0.5) * 8 * tau;
      const y = ground - 0.2 - (10 + hash2(cycle, i + 60) * 14) * tau + 19 * tau * tau;
      if (y >= ground - 0.3)
        continue;
      const size = 0.4 + hash2(cycle, i + 70) * 0.4;
      put(x, y, size, size, alpha2("#3a1210", k));
      put(x, y, size, size * 0.4, alpha2("#ff7a5a", 0.8 * k));
    }
  }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var B64_AT = new Map([...B64].map((c, i) => [c, i]));
  var sheetRects = new Map;
  var UP_FRAMES = 18;
  function rects(key, sheet, i) {
    const id = `${key}/${i}`;
    let r = sheetRects.get(id);
    if (!r) {
      const s = sheet.frames[i] ?? "";
      r = new Uint8Array(s.length);
      for (let j = 0;j < s.length; j++)
        r[j] = B64_AT.get(s[j] ?? "A") ?? 0;
      sheetRects.set(id, r);
    }
    return r;
  }
  function drawSheet(put, layer, level, i, k, cx, ground) {
    const key = `${layer}.${level}`;
    const sheet = PIXI_BOXES[key];
    if (!sheet)
      return false;
    if (k <= 0.01)
      return true;
    const r = rects(key, sheet, (i % sheet.frames.length + sheet.frames.length) % sheet.frames.length);
    const x0 = cx + sheet.ox;
    const y0 = ground + sheet.oy;
    for (let j = 0;j + 4 < r.length; j += 5) {
      const c = r[j + 4] ?? 0;
      const a = (sheet.alphas[c] ?? 0) * k;
      if (a < 0.02)
        continue;
      put(x0 + (r[j] ?? 0) * sheet.cw, y0 + (r[j + 1] ?? 0) * sheet.ch, (r[j + 2] ?? 0) * sheet.cw, (r[j + 3] ?? 0) * sheet.ch, alpha2(sheet.colors[c] ?? "#ffffff", a));
    }
    return true;
  }
  function needsFrame(rec) {
    return rec.level !== "low" || rec.n - rec.changedAt <= Math.max(FADE2, UP_FRAMES) + 1 || frameAt(rec.n) !== frameAt(rec.n - 1);
  }
  function drawBehind(put, form, k, cx, ground, t, n, rec) {
    const work = rec.isWorking ? 1.12 : 1;
    if (form.halo) {
      const pulse = 1 + 0.07 * Math.sin(t * 2.2);
      for (let j = 0;j < 4; j++) {
        const f = (1 - j * 0.2) * pulse * work;
        drawEllipse(put, cx, ground - 5.5, 10 * f, 10.5 * f, ground, form.halo.color, form.halo.strength * (1 + j * 0.25) * k);
      }
    }
    if (form.pulse)
      drawKiokenBehind(put, form, k, cx, ground, t, rec.strip);
    if (form.flame)
      drawAura(put, form.flame, cx, ground, t * work, n, (0.55 + 0.45 * k) * (rec.isWorking ? 1.05 : 1) * (1 + 0.14 * surgeOf(form, t)), k, rec.strip);
    if (form.pulse)
      drawKiokenDebris(put, form, k, cx, ground, t);
    if (form.sparks) {
      drawSparks(put, form.sparks, form.spark, cx, ground, form.flame ? form.flame.reach * 0.7 : 6.5, form.flame ? form.flame.height * 0.9 : 10, t, form.flame?.speed ?? 0.45, k);
    }
  }
  function drawInFront(put, form, k, cx, ground, t, n) {
    if (form.twinkles)
      drawTwinkles(put, form.twinkles, form.twinkle, cx, ground - 4.5, t, k);
    if (form.bolts && k > 0.5)
      drawBolts(put, form.bolts, form.bolt, cx, ground - 6.5, n);
  }
  var Sprite = (props, surface) => {
    let rec = recs.get(surface);
    if (!rec) {
      const sub = typeof surface.state === "number" ? surface.state : 0;
      rec = { from: props.level, level: props.level, isWorking: props.isWorking, changedAt: -100, n: sub >> 1, sub, buds: makeBuds(), strip: 0.5 };
      rec.buds.t = sub * (HALF / 1000);
      recs.set(surface, rec);
      if (surface.state === undefined) {
        const live = rec;
        surface.every(HALF, () => {
          if (!surface.isWindowFocused || surface.isMotionReduced)
            return;
          live.sub += 1;
          live.n = live.sub >> 1;
          const whole = (live.sub & 1) === 0;
          if (whole && needsFrame(live) || isBusy(live.buds))
            surface.setState(live.sub);
        });
      }
    }
    if (rec.level !== props.level) {
      rec.from = rec.level;
      rec.level = props.level;
      rec.changedAt = rec.n;
    }
    rec.isWorking = props.isWorking;
    const { Box, Text } = surface.elements;
    const cols = props.cols;
    const rows = surface.rows > 0 ? surface.rows : props.rows;
    const W = cols / UC;
    const H = rows / UL;
    let out = [];
    const put = (x, y, w, h, color) => {
      const x0 = Math.max(0, x);
      const y0 = Math.max(0, y);
      const x1 = Math.min(W, x + w);
      const y1 = Math.min(H, y + h);
      if (x1 - x0 < 0.02 || y1 - y0 < 0.02 || !color)
        return;
      out.push(Box({
        position: "absolute",
        left: r2(x0 * UC),
        top: r2(y0 * UL),
        width: r2((x1 - x0) * UC),
        height: r2((y1 - y0) * UL),
        backgroundColor: color
      }));
    };
    const still = surface.isMotionReduced;
    const n = rec.n;
    const t = rec.sub * (HALF / 1000);
    const cx = props.center / UC;
    const ground = H;
    const since = n - rec.changedAt;
    const k = still || since >= FADE2 ? 1 : smooth3(clamp3(since / FADE2, 0, 1));
    const now = FORMS[rec.level];
    const was = FORMS[rec.from];
    const geo = { cx, ground };
    const look = { tone: now.flame?.glow ?? now.halo?.color ?? "#ffcf8a", lit: now.flame ? 1 : now.halo ? 0.6 : 0 };
    const buds = rec.buds;
    syncAgents(buds, props.agents ?? [], still, geo);
    if (!still)
      stepBuds(buds, t, geo, look);
    const pose = still ? { dx: 0, sx: 1, sy: 1, flash: 0 } : poseOf(buds);
    rec.strip = buds.list.length > 0 ? 0.75 : 0.5;
    const loop = still ? 0 : n;
    if (k < 1 && !drawSheet(put, "behind", rec.from, loop, 1 - k, cx, ground))
      drawBehind(put, was, 1 - k, cx, ground, t, n, rec);
    if (!drawSheet(put, "behind", rec.level, loop, k, cx, ground))
      drawBehind(put, now, k, cx, ground, t, n, rec);
    const back = out;
    out = [];
    drawBuds(put, buds, geo, look, still, "back");
    const hairA = was.hair;
    const hairB = now.hair;
    const hair = hairA || hairB ? {
      main: mix3((hairA ?? hairB)?.main ?? "", (hairB ?? hairA)?.main ?? "", k),
      shade: mix3((hairA ?? hairB)?.shade ?? "", (hairB ?? hairA)?.shade ?? "", k),
      light: mix3((hairA ?? hairB)?.light ?? "", (hairB ?? hairA)?.light ?? "", k),
      scale: (hairA?.scale ?? 0) * (1 - k) + (hairB?.scale ?? 0) * k
    } : undefined;
    const rim = now.rim ?? was.rim;
    const shake = still ? 0 : was.shake * (1 - k) + now.shake * k;
    const dx = shake ? (hash2(n, 91) - 0.5) * 2 * shake : 0;
    const lift = shake ? hash2(n, 92) * shake : 0;
    const left = cx + dx + pose.dx - 15 * CELL2;
    const red = now.tint ? now : was.tint ? was : undefined;
    const redK = red ? (red === now ? k : 1 - k) * (0.48 + 0.34 * (still ? 0 : surgeOf(red, t))) : 0;
    const flashK = pose.flash * 0.6;
    const tint = flashK > redK ? mix3(look.tone, "#ffffff", 0.45) : red?.tint;
    drawClawd(put, still ? STILL2 : frameAt(n), mix3(was.eye, now.eye, k), rim, hair, left, ground - lift, t, tint, Math.max(redK, flashK), pose.sx, pose.sy);
    drawBuds(put, buds, geo, look, still, "front");
    const mid = out;
    out = [];
    if (!still) {
      if (k < 1 && !drawSheet(put, "front", rec.from, n, 1 - k, cx, ground))
        drawInFront(put, was, 1 - k, cx, ground, t, n);
      if (!drawSheet(put, "front", rec.level, n, k, cx, ground))
        drawInFront(put, now, k, cx, ground, t, n);
      if (rec.changedAt >= 0 && since < UP_FRAMES)
        drawSheet(put, "up", rec.level, since, 1, cx, ground);
    }
    const front = out;
    const room = Math.max(0, MAX_BOXES - mid.length);
    const keepBack = Math.min(back.length, Math.max(room - front.length, Math.round(room * 0.66)));
    const keepFront = Math.min(front.length, room - keepBack);
    out = [...back.slice(back.length - keepBack), ...mid, ...front.slice(front.length - keepFront)];
    return Box({ width: cols, height: rows, children: out });
  };
  var sprite_default = Sprite;

  // page.ts
  var elements = { Box: (p) => ({ k: "box", p }), Text: (p) => ({ k: "text", p }) };
  var LABEL = { low: "LOW", medium: "MEDIUM", high: "HIGH", xhigh: "EXTRA", max: "MAX", ultra: "ULTRA" };
  var INK4 = { low: "#8c8c8c", medium: "#e9cf7a", high: "#ffc81a", xhigh: "#ffc81a", max: "#39beff", ultra: "#ff3355" };
  var ROWS = 8;
  var COLS = 14;
  var CENTER = 7;
  var WIDE = 25;
  window.sprite = (cv, cw, maxCols) => {
    let tick;
    const surface = {
      state: undefined,
      rows: ROWS,
      columns: maxCols,
      isWindowFocused: true,
      isMotionReduced: false,
      beneath: [],
      elements,
      every: (_ms, f) => {
        tick = f;
        return () => {};
      },
      setState: (v) => {
        surface.state = v;
      }
    };
    const rh = cw * 2;
    cv.width = maxCols * cw;
    cv.height = ROWS * rh;
    const ctx = cv.getContext("2d");
    return (level, agents, wide) => {
      tick?.();
      const cols = wide ? Math.min(WIDE, maxCols) : COLS;
      const center = CENTER + (cols - COLS);
      surface.columns = cols;
      const root = sprite_default({ level, label: LABEL[level], ink: INK4[level], rows: ROWS, cols, center, isWorking: true, agents }, surface);
      ctx.clearRect(0, 0, cv.width, cv.height);
      const ox = (maxCols - cols) * cw;
      for (const c of root.p.children) {
        const p = c.p;
        if (!p.backgroundColor)
          continue;
        ctx.fillStyle = p.backgroundColor;
        ctx.fillRect(ox + p.left * cw, p.top * rh, p.width * cw, p.height * rh);
      }
    };
  };
})();
