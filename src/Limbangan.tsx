/**
 * NAMA FILE : Limbangan.tsx
 *
 * PASANG (sekali saja, Node.js 18+)
 *   npx create-video@latest --blank limbangan-video
 *   cd limbangan-video && npm install
 *   npx remotion add @remotion/media @remotion/google-fonts mediabunny
 *   Salin file ini ke  src/Limbangan.tsx
 *   Salin audio ke     public/kimbangn.mp3
 *   (opsional) foto stock/AI: public/stok/<nama>.jpg, nama: hook, sejarah, peta, jalur,
 *   ikon, kuliner, agama, sawah, bukit, cta. Logo resmi: public/stok/logo.png
 *
 * RENDER
 *   npx remotion render src/Limbangan.tsx Limbangan out/limbangan.mp4
 *
 * File ini sudah memanggil registerRoot(), jadi tidak perlu mengubah Root.tsx.
 * SFX whoosh diambil dari remotion.media (perlu internet). Set SFX=false untuk mematikan.
 */
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Composition, Img, Sequence, getStaticFiles, interpolate, registerRoot,
  spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {ALL_FORMATS, Input, UrlSource} from 'mediabunny';

const {fontFamily: SANS} = loadInter('normal', {weights: ['500', '600', '700', '800', '900'], subsets: ['latin']});
const {fontFamily: MONO} = loadMono('normal', {weights: ['500', '700'], subsets: ['latin']});

const AUDIO = 'kimbangn.mp3';
const SFX = true;
const FPS = 30;
const BG = '#07090f', ACC = '#8b7cff', CYAN = '#50e1ff', RED = '#ff4d5e', T1 = '#f2f4fa',
  T2 = '#aab2c4', T3 = '#6e768a', SURF = 'rgba(18,22,34,0.92)', YEL = '#ffd60a';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ───────── narasi: [mulai, selesai, teks]. "kata~n" = n suku kata saat diucapkan
const P: [number, number, string][] = [
  [0.0, 2.13, "Garut itu lahir dari Limbangan."],
  [2.74, 5.92, "Dan ini fakta yang banyak orang Garut sendiri belum tahu."],
  [6.58, 8.65, "Dulu, sebelum ada Kabupaten Garut,"],
  [9.04, 11.82, "yang ada adalah Kabupaten Balubur Limbangan."],
  [12.43, 13.47, "Wilayahnya luas,"],
  [13.73, 14.96, "meliputi Malangbong,"],
  [15.21, 17.15, "Wanaraja, sampai Papandak."],
  [17.74, 19.52, "Tahun 1811~8,"],
  [19.76, 22.05, "kabupaten ini dibubarkan oleh Daendels."],
  [22.58, 23.27, "Alasannya,"],
  [23.51, 24.67, "produksi kopi menurun,"],
  [25.0, 25.89, "dan bupatinya,"],
  [26.17, 27.88, "Tumenggung Wangsakusumah ke-2~3,"],
  [28.18, 29.84, "menolak perintah menanam nila."],
  [30.52, 32.05, "Tapi cuma 2~2 tahun kemudian,"],
  [32.32, 35.08, "16~4 Februari 1813~10,"],
  [35.38, 37.78, "Raffles mendirikan lagi Kabupaten Limbangan."],
  [38.35, 41.84, "Bupati pertamanya Raden Adipati Aria Adiwijaya."],
  [42.51, 45.68, "Inilah kabupaten yang kemudian berubah menjadi Kabupaten Garut."],
  [46.28, 47.84, "Ibu kotanya sempat di Suci,"],
  [48.21, 51.9, "lalu pindah ke Garut sekitar tahun 1821~9."],
  [52.56, 53.33, "Sejak itu,"],
  [53.61, 57.16, "Limbangan yang dulu pusat pemerintahan, berubah jadi kecamatan."],
  [57.71, 59.29, "Ditinggal ibu kotanya sendiri."],
  [59.84, 62.59, "Sekarang namanya Kecamatan Blubur Limbangan."],
  [63.23, 66.68, "Luasnya 73,59~11 kilometer persegi,"],
  [67.05, 68.31, "ada 14~4 desa,"],
  [68.62, 71.08, "penduduknya lebih dari 80.000~5 jiwa,"],
  [71.4, 74.64, "dan jaraknya 34~5 kilometer dari ibu kota Garut."],
  [75.3, 76.58, "Nama desanya juga unik."],
  [77.06, 78.22, "Ada Limbangan Timur,"],
  [78.47, 79.28, "Limbangan Barat,"],
  [79.66, 80.39, "Ciwangi,"],
  [80.66, 81.44, "Pangeureunan,"],
  [81.7, 82.67, "Simpen Kidul,"],
  [82.93, 83.83, "Simpen Kaler."],
  [84.16, 85.7, "Bahkan ada desa Surabaya"],
  [85.99, 86.84, "di tengah Garut."],
  [87.45, 89.7, "Limbangan juga jalur hidup Garut Utara."],
  [90.24, 92.65, "Semua kendaraan dari Bandung lewat Nagreg,"],
  [92.94, 93.95, "turun ke Limbangan,"],
  [94.21, 96.27, "lanjut ke Malangbong dan Tasikmalaya."],
  [96.85, 99.46, "Makanya ikonnya Alun-alun Limbangan,"],
  [99.7, 100.65, "Pasar Limbangan,"],
  [100.9, 105.28, "dan rumah makan besar seperti Cibiuk dan Ampera berjejer di pinggir jalan."],
  [105.94, 108.36, "Kuliner khasnya opak dari Desa Ciwangi,"],
  [108.76, 111.22, "noga dan kicimpring dari Desa Surabaya,"],
  [111.52, 113.43, "dan wedang jahe dari Pasirwaru."],
  [114.11, 115.01, "Soal agama,"],
  [115.25, 116.53, "Limbangan tua sekali."],
  [117.1, 119.61, "Syekh Ja'far Sidiq menyebarkan Islam di sini,"],
  [119.95, 125.12, "dan Pesantren Keresek pernah jadi tempat belajar Kiai Haji Ahmad Sanusi selama 7~3 bulan."],
  [125.87, 127.68, "Tapi Limbangan juga punya sisi lain."],
  [128.25, 131.71, "Desa Pasirwaru di perbukitan sering kekeringan saat kemarau,"],
  [132.07, 134.52, "padahal Limbangan bawah sawahnya subur."],
  [135.04, 137.65, "Sekarang anak mudanya nongkrong di Bedeng Hills,"],
  [137.9, 139.3, "lihat city light dari bukit."],
  [139.87, 142.58, "Jadi kalau kamu lewat Limbangan, jangan cuma lewat."],
  [143.07, 145.02, "Kamu sedang lewat tempat lahirnya Garut."],
  [145.74, 147.84, "Next kecamatan mana lagi yang mau dibahas?"],
  [148.23, 149.05, "Tulis di komentar."],
  [149.54, 152.69, "Klik follow dan like biar gak ketinggalan info selanjutnya."],
];
const MAP: Record<string, number[][]> = {"Limbangan":[[511,112],[509,121],[518,134],[516,157],[521,176],[540,178],[546,183],[547,188],[569,193],[588,191],[626,193],[642,187],[649,180],[648,176],[631,160],[624,160],[612,168],[606,167],[604,146],[582,112],[578,101],[569,102],[556,93],[530,86],[527,102]],"Selawi":[[577,100],[582,114],[604,148],[606,169],[612,170],[624,161],[630,161],[641,173],[648,176],[656,172],[661,160],[671,158],[672,146],[677,140],[675,136],[658,136],[628,121],[619,125],[604,123],[582,97]],"Malangbong":[[693,126],[688,126],[676,137],[671,147],[670,157],[660,159],[656,164],[656,170],[647,175],[651,181],[654,203],[659,209],[660,228],[663,229],[662,271],[680,287],[689,287],[689,282],[698,270],[717,256],[737,257],[738,262],[744,264],[743,222],[759,207],[755,188],[748,182],[740,180],[724,163],[717,135],[705,135]],"Cibatu":[[651,179],[630,192],[596,192],[596,237],[594,242],[590,242],[587,255],[580,261],[578,270],[587,268],[589,278],[595,276],[597,271],[608,264],[619,262],[635,270],[649,268],[663,270],[664,234],[663,227],[660,226],[660,209],[656,206],[656,195],[651,190]],"Cibiuk":[[550,194],[543,207],[553,223],[552,232],[555,232],[563,241],[583,239],[595,243],[596,223],[589,213],[588,199],[583,195],[556,197]],"Kadungora":[[441,216],[445,220],[449,215],[454,215],[457,227],[471,231],[471,244],[474,250],[487,249],[490,252],[500,251],[501,254],[509,253],[517,256],[526,255],[530,246],[552,232],[554,228],[553,221],[539,198],[524,199],[517,196],[496,195],[454,205]],"Leles":[[414,246],[414,281],[435,297],[435,311],[441,300],[453,298],[455,294],[469,292],[478,297],[490,297],[505,290],[516,290],[539,304],[546,293],[548,280],[551,277],[549,269],[543,263],[544,248],[528,246],[522,255],[503,253],[499,249],[476,250],[472,245],[471,229],[459,227],[456,224],[455,214],[448,214],[441,218],[433,237],[429,241]],"Leuwigoong":[[531,245],[531,247],[543,249],[543,265],[549,271],[550,276],[557,277],[561,273],[569,275],[572,270],[579,269],[580,263],[589,254],[591,240],[564,240],[557,232],[551,231]],"Sukawening":[[591,276],[595,285],[591,297],[597,297],[605,303],[607,308],[616,309],[619,312],[622,339],[628,343],[635,344],[638,336],[643,336],[644,339],[665,339],[666,344],[670,345],[686,344],[691,341],[694,329],[701,322],[699,300],[692,289],[682,287],[673,281],[661,268],[637,270],[624,261],[609,262]],"Wanaraja":[[590,297],[585,309],[585,318],[575,333],[586,349],[587,376],[597,385],[599,402],[605,405],[620,406],[640,390],[654,385],[677,385],[681,382],[686,360],[690,356],[684,343],[669,343],[668,339],[659,338],[646,339],[643,334],[638,334],[636,341],[630,343],[622,337],[619,310],[609,308],[598,296]],"Karangpawitan":[[573,331],[561,338],[544,341],[526,349],[528,355],[527,389],[535,402],[543,406],[550,415],[564,418],[578,430],[590,413],[605,403],[598,399],[597,383],[587,374],[586,347]],"Banyuresmi":[[595,283],[589,276],[588,266],[583,266],[581,269],[571,269],[570,272],[562,271],[557,276],[550,276],[546,291],[540,300],[535,300],[518,290],[503,290],[488,297],[480,297],[471,292],[453,294],[456,306],[459,306],[463,313],[471,319],[475,331],[487,343],[498,343],[502,339],[506,322],[510,318],[521,319],[523,325],[515,337],[516,350],[520,353],[534,345],[563,338],[576,331],[585,320],[585,311],[591,295],[595,292]],"Tarogong":[[440,299],[435,311],[435,367],[448,376],[467,376],[476,381],[476,385],[471,390],[457,393],[457,398],[468,406],[484,409],[500,403],[501,390],[508,381],[510,368],[519,354],[516,348],[516,337],[523,327],[523,319],[510,316],[506,320],[502,337],[496,343],[489,343],[475,329],[473,320],[461,306],[456,304],[454,297]],"Samarang":[[477,380],[469,376],[450,376],[435,365],[435,295],[419,282],[414,281],[412,290],[397,307],[391,310],[381,307],[368,308],[362,311],[359,322],[340,324],[322,350],[322,369],[307,386],[307,397],[310,404],[329,396],[350,394],[368,400],[426,402],[431,405],[441,399],[459,400],[460,394],[476,387]],"Garut":[[519,352],[510,366],[510,375],[505,380],[499,402],[495,405],[513,408],[535,445],[550,444],[561,437],[578,432],[566,418],[552,415],[545,409],[545,406],[532,397],[527,384],[528,353],[526,349]],"Cisurupan":[[315,399],[311,403],[313,411],[331,422],[336,429],[329,445],[322,452],[326,459],[322,479],[338,497],[355,533],[367,535],[381,524],[391,521],[409,526],[409,519],[414,517],[419,510],[416,506],[406,502],[407,453],[414,446],[414,439],[429,415],[430,404],[425,401],[367,399],[352,394],[327,394],[326,398]],"Bayongbong":[[460,399],[439,399],[430,404],[429,413],[418,428],[418,433],[413,438],[413,445],[407,451],[405,502],[415,508],[414,515],[408,518],[409,527],[428,531],[435,528],[451,513],[458,511],[462,495],[470,493],[471,482],[466,481],[466,473],[469,470],[468,446],[474,442],[474,432],[477,430],[475,422],[481,408],[470,406]],"Cilawu":[[493,403],[480,409],[477,419],[474,420],[473,441],[468,444],[468,469],[466,471],[466,484],[470,485],[470,491],[464,492],[464,495],[473,497],[477,503],[487,506],[507,506],[509,510],[519,511],[524,519],[528,519],[532,507],[539,499],[544,498],[544,488],[531,476],[528,452],[535,446],[535,442],[522,424],[515,408]],"Cikajang":[[312,472],[312,500],[320,515],[320,527],[326,546],[322,567],[342,585],[357,584],[367,578],[387,578],[394,588],[394,606],[390,624],[396,639],[409,646],[415,646],[430,657],[459,654],[460,646],[456,635],[456,625],[451,617],[433,601],[417,594],[422,584],[448,578],[456,570],[456,513],[449,513],[428,530],[415,529],[394,520],[381,523],[366,534],[359,534],[355,531],[338,495],[322,477]],"Banjarwangi":[[462,493],[458,509],[454,511],[456,515],[456,568],[446,578],[420,584],[415,595],[431,601],[451,619],[456,627],[459,657],[466,658],[468,655],[482,655],[489,646],[495,645],[495,640],[506,630],[525,629],[540,618],[549,594],[543,583],[541,572],[531,563],[526,548],[520,542],[506,540],[501,536],[501,531],[513,522],[524,521],[524,514],[519,510],[510,509],[509,506],[478,502],[474,496]],"Pamulihan":[[257,442],[239,461],[231,463],[233,473],[242,479],[241,500],[237,505],[229,530],[232,576],[236,579],[236,585],[242,587],[248,594],[264,590],[271,599],[271,608],[275,610],[284,598],[293,597],[323,566],[326,544],[320,525],[320,513],[312,495],[313,470],[295,459],[281,461],[276,455],[270,455],[261,442]],"Talegong":[[194,449],[177,440],[167,425],[151,413],[144,412],[136,415],[128,408],[99,409],[81,416],[65,412],[58,429],[42,450],[43,471],[49,478],[53,493],[67,511],[73,514],[78,506],[79,485],[88,476],[99,475],[114,487],[133,495],[147,494],[148,491],[176,483],[196,473],[197,458]],"Cisewu":[[209,477],[189,474],[174,483],[146,491],[145,494],[133,494],[116,487],[100,474],[92,474],[81,480],[76,509],[70,514],[72,525],[65,531],[59,550],[58,571],[32,581],[23,587],[14,599],[10,625],[4,638],[6,648],[4,666],[10,683],[28,684],[59,697],[67,705],[70,718],[78,718],[81,700],[86,696],[88,687],[94,684],[101,673],[111,668],[111,661],[117,654],[119,642],[128,630],[128,623],[135,621],[141,612],[145,612],[150,600],[158,590],[172,578],[180,576],[188,566],[189,551],[192,550],[196,540],[198,527],[203,523],[204,485],[210,484]],"Bungbulang":[[231,464],[222,464],[213,473],[201,471],[192,473],[192,475],[207,477],[208,482],[203,483],[202,522],[198,525],[192,548],[189,549],[187,565],[179,575],[170,578],[157,589],[144,611],[140,611],[134,620],[127,622],[127,629],[123,631],[118,648],[115,649],[111,666],[103,673],[99,673],[93,683],[88,685],[85,695],[80,699],[77,717],[92,718],[100,723],[114,723],[120,732],[144,737],[148,741],[157,741],[158,745],[166,745],[167,749],[174,750],[174,742],[187,732],[192,724],[195,724],[201,678],[205,672],[214,669],[218,662],[215,658],[215,648],[220,647],[221,633],[229,631],[233,624],[233,602],[242,588],[233,576],[230,546],[232,524],[237,507],[241,502],[242,477],[233,471]],"Pakenjeng":[[389,578],[365,578],[355,584],[342,584],[321,566],[292,595],[282,598],[277,606],[272,605],[272,598],[266,590],[258,589],[254,593],[249,593],[241,587],[232,601],[231,625],[228,629],[221,631],[219,645],[215,646],[215,666],[203,672],[197,687],[197,707],[193,721],[188,729],[173,741],[174,751],[187,751],[201,765],[210,764],[217,748],[229,736],[233,726],[239,723],[245,713],[252,712],[253,701],[262,696],[262,689],[271,682],[287,676],[289,671],[294,671],[302,657],[330,656],[333,659],[332,674],[340,674],[346,668],[359,668],[360,677],[365,674],[366,648],[370,647],[372,642],[384,632],[385,627],[391,621],[394,608],[394,586]],"Singajaya":[[548,601],[538,618],[523,629],[510,629],[499,633],[493,640],[493,644],[488,645],[481,654],[461,657],[458,653],[452,653],[444,657],[432,657],[417,646],[401,643],[406,656],[406,678],[412,684],[413,690],[418,695],[427,696],[429,703],[437,704],[451,723],[466,727],[471,726],[471,714],[474,710],[482,712],[483,690],[488,685],[502,688],[521,702],[542,707],[543,685],[548,670],[552,666],[550,655],[552,629]],"Peundeuy":[[488,684],[482,690],[481,724],[476,734],[479,760],[483,767],[494,775],[517,781],[518,785],[521,785],[541,766],[536,743],[546,727],[542,707],[523,702],[504,688]],"Cisompet":[[386,624],[384,630],[364,650],[365,672],[362,673],[355,691],[354,701],[348,702],[346,708],[346,731],[341,739],[341,745],[337,746],[334,751],[335,764],[346,765],[353,779],[368,789],[402,783],[410,797],[430,805],[441,805],[451,808],[456,813],[470,815],[480,813],[483,809],[492,809],[499,813],[504,808],[505,779],[488,770],[480,761],[477,732],[483,724],[481,711],[472,710],[469,726],[453,723],[438,703],[430,702],[429,696],[419,694],[406,676],[406,654],[402,642],[393,633],[391,623]],"Cikelet":[[331,655],[300,657],[293,670],[288,670],[285,676],[260,688],[260,696],[253,699],[250,704],[251,711],[244,712],[238,722],[233,724],[221,744],[216,745],[215,754],[210,762],[203,764],[215,776],[217,786],[234,788],[245,793],[251,802],[269,817],[275,827],[275,837],[281,857],[295,846],[302,830],[306,828],[306,810],[303,807],[302,793],[318,788],[332,770],[332,764],[336,763],[334,753],[338,747],[341,747],[346,733],[346,710],[349,704],[355,703],[356,692],[362,680],[360,667],[344,668],[338,674],[334,674]],"Cibalong":[[348,765],[332,762],[331,769],[317,787],[302,791],[305,827],[302,828],[295,844],[287,850],[281,860],[292,862],[297,859],[326,859],[327,863],[335,863],[341,856],[370,794],[370,789],[362,782],[358,782],[349,772]],"Pameungpeuk":[[519,780],[504,778],[505,799],[500,811],[493,808],[482,808],[478,813],[457,812],[453,808],[415,799],[409,794],[406,785],[399,781],[369,788],[354,829],[335,863],[400,879],[420,891],[430,903],[431,922],[441,936],[476,939],[500,938],[507,933],[517,918],[519,909],[526,901],[532,886],[529,873],[530,854],[525,831],[528,817],[526,808],[520,800]]};

type Word = {w: string; s: number; e: number; p: number};
const WORDS: Word[] = P.flatMap(([s, e, txt], p) => {
  const items = txt.split(' ').map((tok) => {
    const m = tok.match(/^(.*?)~(\d+)(.*)$/);
    const w = m ? m[1] + m[3] : tok;
    return {w, n: m ? Number(m[2]) : Math.max(1, (tok.toLowerCase().match(/[aeiou]/g) ?? []).length)};
  });
  const total = items.reduce((a, b) => a + b.n, 0);
  let t = s;
  return items.map(({w, n}) => {
    const d = ((e - s) * n) / total;
    const word = {w, s: t, e: t + d, p};
    t += d;
    return word;
  });
});
// Kelompok 1-2 kata
const CHUNKS: Word[][] = [];
for (let i = 0; i < WORDS.length; ) {
  const a = WORDS[i], b = WORDS[i + 1];
  const two = b && b.p === a.p && !/[,.?]$/.test(a.w) && (a.w + b.w).length <= 15;
  CHUNKS.push(two ? [a, b] : [a]);
  i += two ? 2 : 1;
}

// ───────── waktu & primitif animasi
const SceneStart = createContext(0);
/** detik audio absolut, juga di dalam <Sequence> */
const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return useContext(SceneStart) + frame / fps;
};

const Pop: React.FC<{t0: number; x?: number; y: number; dx?: number; dy?: number; children: React.ReactNode}> = ({
  t0, x = 540, y, dx = 0, dy = 40, children,
}) => {
  const t = useT();
  const {fps} = useVideoConfig();
  if (t < t0) return null;
  const s = spring({frame: (t - t0) * fps, fps, config: {damping: 13, stiffness: 180, mass: 0.6}});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 'max-content',
      opacity: interpolate(t - t0, [0, 0.12], [0, 1], clamp),
      translate: `calc(-50% + ${dx * (1 - s)}px) calc(-50% + ${dy * (1 - s)}px)`,
      scale: String(0.82 + 0.18 * s)}}>
      {children}
    </div>
  );
};

const Txt: React.FC<{children: React.ReactNode; size: number; color?: string; weight?: number; glow?: string; mono?: boolean}> = ({
  children, size, color = T1, weight = 700, glow, mono,
}) => (
  <div style={{fontFamily: mono ? MONO : SANS, fontSize: size, fontWeight: weight, color, whiteSpace: 'nowrap',
    lineHeight: 1.2, textShadow: glow ? `0 0 28px ${glow}` : undefined, fontVariantNumeric: 'tabular-nums'}}>
    {children}
  </div>
);

const Title: React.FC<{t0: number; y: number; size: number; color?: string; glow?: string; children: React.ReactNode}> = ({
  t0, y, size, color, glow, children,
}) => (
  <Pop t0={t0} y={y}><Txt size={size} weight={900} color={color} glow={glow}>{children}</Txt></Pop>
);

const Pill: React.FC<{t0: number; x?: number; y: number; c?: string; size?: number; children: React.ReactNode}> = ({
  t0, x, y, c = ACC, size = 30, children,
}) => (
  <Pop t0={t0} x={x} y={y}>
    <div style={{padding: '12px 28px', borderRadius: 60, border: `2px solid ${c}`, background: SURF}}>
      <Txt size={size} color={c} mono>{children}</Txt>
    </div>
  </Pop>
);

const PATHS: Record<string, string> = {
  masjid: 'M110 180H290M200 180C140 180 110 140 110 180V340H310V180C290 80 110 80 110 180M200 40V100M50 110V340M350 110V340',
  pasar: 'M40 150L90 60H310L360 150ZM70 150V340H330V150M160 340V230H240V340',
  makan: 'M40 200H360C340 350 60 350 40 200M130 60q50 40 0 90M200 60q50 40 0 90M270 60q50 40 0 90',
  opak: 'M200 60a140 140 0 1 0 1 0M150 140h2M250 160h2M190 230h2M260 260h2M130 250h2',
  noga: 'M60 130H250V280H60ZM60 130L150 70H340V220L250 280M250 130L340 70',
  wedang: 'M90 160H270V340H90ZM270 190C370 180 370 310 270 300M130 40q40 40 0 85M210 40q40 40 0 85',
  buku: 'M200 100L40 60V300L200 340L360 300V60L200 100V340',
  orang: 'M200 40a60 60 0 1 0 1 0M70 330C80 150 320 150 330 330',
  daun: 'M60 340C60 140 160 60 360 60C360 260 260 340 60 340ZM60 340L280 120',
  air: 'M200 40L90 220C90 390 310 390 310 220ZM60 60L340 340',
  padi: 'M100 340V100M55 150L100 200L145 150M200 340V60M155 120L200 170L245 120M300 340V100M255 150L300 200L345 150',
  gunung: 'M20 330L150 110L220 230L270 160L380 330ZM305 40a35 35 0 1 0 1 0',
  gedung: 'M50 140L200 50L350 140ZM90 170V300M165 170V300M235 170V300M310 170V300M40 340H360',
  mobil: 'M40 170H360V290H40ZM90 170L130 90H270L310 170M115 295a20 20 0 1 0 1 0M285 295a20 20 0 1 0 1 0',
  hati: 'M200 340C20 220 40 80 130 80C170 80 195 110 200 130C205 110 230 80 270 80C360 80 380 220 200 340Z',
};
const Icon: React.FC<{name: string; size?: number; c?: string}> = ({name, size = 110, c = ACC}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{filter: `drop-shadow(0 0 10px ${c})`, flexShrink: 0}}>
    <path d={PATHS[name]} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Card: React.FC<{t0: number; x?: number; y: number; dx?: number; title: string; sub?: string; icon?: string; w?: number; h?: number; c?: string}> = ({
  t0, x, y, dx, title, sub, icon, w = 900, h = 170, c = ACC,
}) => (
  <Pop t0={t0} x={x} y={y} dx={dx}>
    <div style={{width: w, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28,
      padding: '0 32px', borderRadius: 28, border: `2px solid ${c}`, background: SURF,
      boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)'}}>
      {icon ? <Icon name={icon} size={Math.round(h * 0.55)} c={c} /> : null}
      <div style={{minWidth: 0, fontFamily: SANS, lineHeight: 1.2}}>
        <div style={{fontSize: w < 500 ? 38 : title.length > 22 ? 44 : 50, fontWeight: 700, color: T1}}>{title}</div>
        {sub ? <div style={{fontSize: 31, fontWeight: 500, color: T2}}>{sub}</div> : null}
      </div>
    </div>
  </Pop>
);

/** angka dengan digit acak lalu mengunci (tahun tidak diacak) */
const Num: React.FC<{val: string; t0: number; x?: number; y: number; size: number; color?: string; dur?: number}> = ({
  val, t0, x, y, size, color = ACC, dur = 0.8,
}) => {
  const t = useT();
  const digits = val.replace(/\D/g, '').length;
  const lock = digits > 2 && !/^18\d\d$/.test(val) ? Math.floor(((t - t0) / dur) * val.length) : val.length;
  const shown = [...val].map((ch, i) => (i < lock || !/\d/.test(ch) ? ch : String((Math.floor(t * 30) * 7 + i * 3) % 10))).join('');
  return (
    <Pop t0={t0} x={x} y={y}>
      <Txt size={size} weight={size > 100 ? 900 : 700} color={color} glow={color === T1 ? undefined : color}>{shown}</Txt>
    </Pop>
  );
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>
);
/** garis neon yang tergambar; p = 0..1 */
const Neon: React.FC<{d: string; p: number; c?: string; w?: number}> = ({d, p, c = ACC, w = 7}) =>
  p <= 0 ? null : (
    <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
      {[[w * 3, 0.22], [w, 1]].map(([sw, o]) => (
        <path key={sw} d={d} strokeWidth={sw} opacity={o} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, p)} />
      ))}
    </g>
  );

// ───────── peta
const ALL = Object.values(MAP).flat();
const MX0 = Math.min(...ALL.map((p) => p[0])), MX1 = Math.max(...ALL.map((p) => p[0]));
const MY0 = Math.min(...ALL.map((p) => p[1])), MY1 = Math.max(...ALL.map((p) => p[1]));
const K = Math.min(920 / (MX1 - MX0), 600 / (MY1 - MY0));
const centre = (n: string) => [0, 1].map((i) => MAP[n].reduce((a, p) => a + p[i], 0) / MAP[n].length);

const Peta: React.FC<{t0: number; y: number; labelGarut?: boolean}> = ({t0, y, labelGarut}) => {
  const t = useT();
  if (t < t0) return null;
  const X = (v: number) => 540 + (v - (MX0 + MX1) / 2) * K;
  const Y = (v: number) => y + (v - (MY0 + MY1) / 2) * K;
  const path = (pts: number[][]) => 'M' + pts.map((p) => `${X(p[0])} ${Y(p[1])}`).join('L') + 'Z';
  const [lx, ly] = centre('Limbangan'), [gx, gy] = centre('Garut');
  const cx = X(lx), cy = Y(ly), ping = (t * 1.2) % 1;
  return (
    <>
      <AbsoluteFill style={{opacity: interpolate(t, [t0, t0 + 0.4], [0, 1], clamp)}}>
        <Svg>
          {Object.entries(MAP).map(([n, pts]) => (
            <path key={n} d={path(pts)} fill={n === 'Limbangan' ? ACC : SURF} stroke="#5c688c" strokeWidth={2.5} />
          ))}
          <Neon d={path(MAP.Limbangan)} p={(t - t0 - 0.4) / 0.8} c={CYAN} w={5} />
          <circle cx={cx} cy={cy} r={20 + 40 * ping} fill="none" stroke={CYAN} strokeWidth={4} opacity={1 - ping} />
          <Neon d={`M${cx} ${cy}L${cx - 190} ${cy - 20}`} p={(t - t0 - 0.6) / 0.3} c={CYAN} w={3} />
        </Svg>
      </AbsoluteFill>
      <Pill t0={t0 + 0.9} x={cx - 370} y={cy - 20} c={CYAN} size={28}>BLUBUR LIMBANGAN</Pill>
      {labelGarut ? <Pop t0={t0 + 0.5} x={X(gx)} y={Y(gy)}><Txt size={27}>Garut</Txt></Pop> : null}
    </>
  );
};

// ───────── adegan (semua waktu = detik audio)
const Hook = () => (
  <>
    <Pill t0={-1} y={300}>KAB. GARUT • FAKTA SEJARAH</Pill>
    <Num val="1813" t0={-0.1} y={640} size={330} />
    <Title t0={-0.1} y={900} size={66}>GARUT LAHIR DARI</Title>
    <Title t0={1.45} y={1040} size={150} glow={ACC}>LIMBANGAN</Title>
    <Pill t0={2.9} y={1220} c={YEL} size={28}>BANYAK ORANG GARUT BELUM TAHU</Pill>
  </>
);

const Balubur = () => (
  <>
    <Pill t0={6.15} y={280}>SEBELUM ADA KABUPATEN GARUT</Pill>
    <Title t0={9.1} y={400} size={64} color={T2}>KABUPATEN</Title>
    <Title t0={10.2} y={500} size={86} glow={ACC}>BALUBUR LIMBANGAN</Title>
    <Title t0={12.5} y={660} size={36} color={T2}>Wilayahnya meliputi</Title>
    {([['Malangbong', 14], ['Wanaraja', 15.2], ['Wanakerta', 15.7], ['Cibeureum', 16.1], ['Papandak', 16.5]] as const).map(([n, t0], i) => (
      <Card key={n} t0={t0} y={790 + i * 142} dx={i % 2 ? -200 : 200} title={n} icon="gedung" w={800} h={128} />
    ))}
  </>
);

const Bubar = () => {
  const t = useT();
  return (
    <>
      <Num val="1811" t0={17.3} y={420} size={270} color={RED} />
      <Pill t0={20.4} y={620} c={RED}>2 MARET 1811 • DIBUBARKAN</Pill>
      <Card t0={21.2} y={770} title="Daendels" sub="membubarkan Kabupaten Limbangan" icon="orang" c={RED} />
      <Card t0={23.6} y={960} title="Produksi kopi menurun" icon="daun" c={RED} />
      <Card t0={26.2} y={1150} title="Perintah tanam nila" sub="ditolak Tumenggung Wangsakusumah II" icon="daun" c={RED} />
      <Svg><Neon d="M150 1300L330 1300L480 1340L640 1325L790 1385L930 1400" p={(t - 23.8) / 1.4} c={RED} w={8} /></Svg>
    </>
  );
};

const Lahir = () => {
  const t = useT();
  return (
    <>
      <Pill t0={30.05} y={290}>CUMA 2 TAHUN KEMUDIAN</Pill>
      <Num val="1813" t0={32.4} y={500} size={290} />
      <Title t0={32.4} y={700} size={70}>16 FEBRUARI</Title>
      <Card t0={35.4} y={870} title="Raffles" sub="mendirikan lagi Kabupaten Limbangan" icon="gedung" />
      <Card t0={38.4} y={1060} title="R.A.A. Adiwijaya" sub="Bupati pertama" icon="orang" />
      <Svg><Neon d="M540 1150L540 1225" p={(t - 43) / 0.4} /></Svg>
      <Title t0={44.4} y={1300} size={88} glow={ACC}>KABUPATEN GARUT</Title>
    </>
  );
};

const Pindah = () => {
  const t = useT();
  return (
    <>
      <Pill t0={45.8} y={290}>PERPINDAHAN IBU KOTA</Pill>
      <Svg><Neon d="M140 430L140 1270" p={(t - 46.5) / 8} /></Svg>
      {([[480, 'Suci', 'ibu kota sempat di sini', 'gedung', 46.9], [780, 'Garut', 'pindah sekitar 1821', 'gedung', 48.3],
        [1080, 'Limbangan', 'berubah jadi kecamatan', 'masjid', 54]] as const).map(([y, a, b, ic, t0]) => (
        <React.Fragment key={a}>
          <Pill t0={t0} x={140} y={y} size={26}>●</Pill>
          <Card t0={t0} x={610} y={y} dx={200} title={a} sub={b} icon={ic} w={760} h={200} />
        </React.Fragment>
      ))}
      <Title t0={57.8} y={1320} size={50} color={RED}>Ditinggal ibu kotanya sendiri.</Title>
    </>
  );
};

const Data = () => (
  <>
    <Title t0={59.4} y={270} size={78} glow={ACC}>BLUBUR LIMBANGAN</Title>
    <Pill t0={61.2} y={370} size={26}>Ibu kota kec: Limbangan Timur • Pos 44186</Pill>
    <Peta t0={59.4} y={730} />
    {([['73,59', 'km² luas', 63.4], ['14', 'desa', 67.1], ['>80.000', 'jiwa', 69.4], ['34', 'km ke ibu kota', 72]] as const).map(([v, u, t0], i) => {
      const x = 300 + 480 * (i % 2), y = 1155 + 210 * Math.floor(i / 2);
      return (
        <React.Fragment key={u}>
          <Pop t0={t0} x={x} y={y}><div style={{width: 450, height: 190, borderRadius: 28, border: `2px solid ${ACC}`, background: SURF}} /></Pop>
          <Num val={v} t0={t0} x={x} y={y - 28} size={84} color={T1} />
          <Pop t0={t0} x={x} y={y + 55}><Txt size={30} weight={500} color={T2}>{u}</Txt></Pop>
        </React.Fragment>
      );
    })}
  </>
);

const DESA: [string, number][] = [['Limbangan Timur', 77.1], ['Limbangan Barat', 78.5], ['Ciwangi', 79.7], ['Pangeureunan', 80.7],
  ['Simpen Kidul', 81.7], ['Simpen Kaler', 82.9], ['Surabaya', 84.9], ['Cijolang', 85.3], ['Cigagade', 85.5],
  ['Pasirwaru', 85.7], ['Dunguswiru', 85.9], ['Galihpakuwon', 86.1], ['Neglasari', 86.3]];
const Desa = () => (
  <>
    <Pill t0={74.85} y={300}>NAMA DESA YANG UNIK</Pill>
    {DESA.map(([n, t0], i) => (
      <Card key={n} t0={t0} x={300 + 480 * (i % 2)} y={440 + 135 * Math.floor(i / 2)} title={n} w={450} h={115} c={n === 'Surabaya' ? CYAN : ACC} />
    ))}
    <Title t0={85.8} y={1340} size={48} color={CYAN} glow={CYAN}>Ada Surabaya di Garut!</Title>
  </>
);

const Jalur = () => {
  const t = useT();
  const pts = [[220, 480], [800, 640], [320, 880], [780, 1070], [330, 1270]];
  const ts = [90.3, 91.9, 93, 94.5, 95.3];
  const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const cum = len.reduce((a, l) => [...a, a[a.length - 1] + l], [0]);
  const p = interpolate(t, ts, cum.map((c) => c / cum[cum.length - 1]), clamp);
  return (
    <>
      <Title t0={87} y={290} size={66} glow={ACC}>JALUR HIDUP GARUT UTARA</Title>
      <Svg><Neon d={'M' + pts.map((q) => q.join(' ')).join('L')} p={t > ts[0] ? p : 0} w={10} /></Svg>
      {['Bandung', 'Nagreg', 'LIMBANGAN', 'Malangbong', 'Tasikmalaya'].map((n, i) => (
        <Pill key={n} t0={ts[i]} x={pts[i][0]} y={pts[i][1]} c={n === 'LIMBANGAN' ? CYAN : T1} size={42}>{n}</Pill>
      ))}
      <Pop t0={92} x={880} y={860}><Icon name="mobil" size={130} c={CYAN} /></Pop>
    </>
  );
};

const Ikon = () => (
  <>
    <Pill t0={96.4} y={300}>IKON LIMBANGAN</Pill>
    {([['Alun-alun Limbangan', 'ikon kecamatan', 'masjid', 97.9], ['Pasar Limbangan', '& Pasar Gotong Royong', 'pasar', 99.7],
      ['RM Cibiuk', 'rumah makan di pinggir jalan', 'makan', 102.6], ['Wn Ampera', 'rumah makan di pinggir jalan', 'makan', 103.3]] as const).map(([a, b, ic, t0], i) => (
      <Card key={a} t0={t0} y={490 + i * 250} dx={i % 2 ? -250 : 250} title={a} sub={b} icon={ic} w={940} h={220} />
    ))}
  </>
);

const Kuliner = () => (
  <>
    <Title t0={105.5} y={300} size={90} glow={ACC}>KULINER KHAS</Title>
    {([['Opak', 'Desa Ciwangi', 'opak', 106.9], ['Noga & Kicimpring', 'Desa Surabaya', 'noga', 108.8],
      ['Wedang Jahe Jawaru', 'Pasirwaru', 'wedang', 111.6]] as const).map(([a, b, ic, t0], i) => (
      <Card key={a} t0={t0} y={560 + i * 320} dx={i % 2 ? -250 : 250} title={a} sub={b} icon={ic} w={940} h={280} />
    ))}
  </>
);

const Agama = () => {
  const t = useT();
  return (
    <>
      <Pill t0={113.65} y={290}>SEJARAH ISLAM</Pill>
      <Pop t0={114.4} y={510}><Icon name="masjid" size={330} /></Pop>
      <Card t0={117.1} y={840} title="Syekh Ja'far Sidiq" sub="menyebarkan Islam di Limbangan" icon="orang" w={940} h={220} />
      <Card t0={120} y={1090} title="Pesantren Keresek" sub="tempat belajar K.H. Ahmad Sanusi" icon="buku" w={940} h={220} />
      {t < 124.6 ? (<><Num val="7" t0={123.6} x={430} y={1300} size={130} /><Pop t0={123.8} x={620} y={1305}><Txt size={70}>bulan</Txt></Pop></>) : null}
      <Card t0={124.6} y={1300} title="Tradisi Bubur Suro" sub="bubur merah & putih dibawa ke masjid saat Muharram" icon="makan" w={940} h={170} c={CYAN} />
    </>
  );
};

const Sisi = () => {
  const t = useT();
  return (
    <>
      <Title t0={125.4} y={300} size={100}>SISI LAIN</Title>
      <Card t0={128.3} y={560} title="Desa Pasirwaru" sub="perbukitan, sering kekeringan saat kemarau" icon="air" w={940} h={260} c={RED} />
      <Card t0={132.1} y={860} title="Limbangan bawah" sub="sawahnya subur" icon="padi" w={940} h={260} c={CYAN} />
      {([['Perbukitan', 0.22, RED, 129.5], ['Bawah', 0.92, CYAN, 133]] as const).map(([n, v, c, t0], i) => (
        <React.Fragment key={n}>
          <Pop t0={t0} x={230} y={1120 + i * 130}><Txt size={34} color={T2}>Air: {n}</Txt></Pop>
          <Svg><Neon d={`M430 ${1120 + i * 130}L${430 + 520 * v} ${1120 + i * 130}`} p={(t - t0) / 0.8} c={c} w={22} /></Svg>
        </React.Fragment>
      ))}
      <Pop t0={129.5} y={1345}><Txt size={24} weight={500} color={T3}>ilustrasi, bukan data ukur</Txt></Pop>
    </>
  );
};

const Bukit = () => {
  const t = useT();
  const n = Math.floor(interpolate(t, [137, 138.2], [0, 380], clamp));
  const rnd = (i: number) => { const v = Math.sin(i * 91.7) * 43758.5453; return v - Math.floor(v); };
  return (
    <>
      <Title t0={134.6} y={320} size={100} glow={CYAN}>BEDENG HILLS</Title>
      <Pop t0={135.3} y={650}><Icon name="gunung" size={420} c={CYAN} /></Pop>
      <Svg>
        {Array.from({length: n}, (_, i) => (
          <circle key={i} cx={60 + rnd(i + 1) * 960} cy={930 + rnd(i + 500) ** 1.6 * 420} r={2 + rnd(i + 900) * 4}
            fill={[ACC, CYAN, YEL, T1][i % 4]} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} />
        ))}
      </Svg>
    </>
  );
};

const Lahirnya = () => (
  <>
    <Title t0={139.45} y={290} size={82}>JANGAN CUMA LEWAT</Title>
    <Peta t0={139.45} y={810} labelGarut />
    <Title t0={143.3} y={1330} size={66} glow={ACC}>TEMPAT LAHIRNYA GARUT</Title>
  </>
);

const Cta = () => {
  const t = useT();
  const pulse = 1 + 0.025 * Math.sin(t * 7);
  return (
    <>
      <Pop t0={145.25} y={800}><div style={{width: 960, height: 1060, borderRadius: 48, border: `2px solid ${ACC}`, background: SURF}} /></Pop>
      <Title t0={145.3} y={400} size={82}>NEXT KECAMATAN</Title>
      <Title t0={146.6} y={530} size={120} glow={ACC}>MANA LAGI?</Title>
      <Card t0={148.3} y={750} title="Tulis di komentar" icon="buku" w={820} h={160} />
      {([['+ FOLLOW', 970, 149.8], ['LIKE', 1170, 150.5]] as const).map(([s, y, t0]) => (
        <Pop key={s} t0={t0} y={y}>
          <div style={{width: 820, height: 160, borderRadius: 80, background: ACC, scale: String(pulse), display: 'flex',
            gap: 30, alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${ACC}`}}>
            {s === 'LIKE' ? <Icon name="hati" size={90} c={BG} /> : null}
            <Txt size={70} weight={900} color={BG}>{s}</Txt>
          </div>
        </Pop>
      ))}
    </>
  );
};

const SCENES: [number, React.FC, string][] = [
  [0, Hook, 'hook'], [6.45, Balubur, 'sejarah'], [17.6, Bubar, 'sejarah'], [30.35, Lahir, 'sejarah'], [46.1, Pindah, 'sejarah'],
  [59.7, Data, 'peta'], [75.15, Desa, 'peta'], [87.3, Jalur, 'jalur'], [96.7, Ikon, 'ikon'], [105.8, Kuliner, 'kuliner'],
  [113.95, Agama, 'agama'], [125.7, Sisi, 'sawah'], [134.9, Bukit, 'bukit'], [139.75, Lahirnya, 'peta'], [145.55, Cta, 'cta'],
];

// ───────── latar, transisi, overlay
const stok = (name: string) => getStaticFiles().find((f) => f.name.match(new RegExp(`^stok/${name}\\.(jpg|jpeg|png)$`)));

const Latar: React.FC<{k: string}> = ({k}) => {
  const foto = stok(k);
  const line = (a: number) => `rgba(255,255,255,${a}) 0 1px, transparent 1px`;
  return (
    <AbsoluteFill style={{background: BG}}>
      {foto ? <Img src={foto.src} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3}} /> : null}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 27%, rgba(30,36,62,0.85), transparent 45%),
        radial-gradient(circle at 86% 16%, rgba(139,124,255,0.14), transparent 30%),
        radial-gradient(circle at 9% 76%, rgba(80,225,255,0.08), transparent 32%)`}} />
      <AbsoluteFill style={{backgroundImage: `linear-gradient(90deg, ${line(0.06)}), linear-gradient(${line(0.06)}),
        linear-gradient(90deg, ${line(0.028)}), linear-gradient(${line(0.028)})`,
        backgroundSize: '192px 192px, 192px 192px, 48px 48px, 48px 48px'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55))'}} />
    </AbsoluteFill>
  );
};

/** transisi: layar baru mengembang dari tengah */
const Expand: React.FC<{on: boolean; children: React.ReactNode}> = ({on, children}) => {
  const frame = useCurrentFrame();
  const p = on ? interpolate(frame, [0, 9], [0, 1], clamp) : 1;
  const inset = (1 - (1 - (1 - p) ** 3)) * 44;
  return <AbsoluteFill style={{clipPath: p < 1 ? `inset(${inset}% ${inset}% round ${inset * 2}px)` : undefined}}>{children}</AbsoluteFill>;
};

const Subtitle = () => {
  const t = useT();
  const i = CHUNKS.findIndex((g, n) => {
    const next = CHUNKS[n + 1]?.[0].s ?? Infinity;
    return t >= g[0].s && t < Math.min(next, g[g.length - 1].e + 0.25);
  });
  if (i < 0) return null;
  const g = CHUNKS[i];
  return (
    <Pop key={i} t0={g[0].s} y={1605} dy={16}>
      <div style={{display: 'flex', gap: 18, padding: '18px 32px', borderRadius: 60, background: SURF, border: '2px solid rgba(255,255,255,0.14)'}}>
        {g.map((w, n) => {
          const active = t >= w.s && (n === g.length - 1 || t < g[n + 1].s);
          return <Txt key={n} size={58} weight={800} color={active ? YEL : T1}>{w.w.replace(/[,.]$/, '')}</Txt>;
        })}
      </div>
    </Pop>
  );
};

const Overlay = () => {
  const logo = stok('logo');
  return (
    <>
      <div style={{position: 'absolute', left: 40, top: 80}}><Txt size={25} weight={500} color={T2} mono>Sumber: BPS Garut • Pemkab Garut</Txt></div>
      {logo ? <Img src={logo.src} style={{position: 'absolute', right: 40, top: 60, width: 110, height: 110, objectFit: 'contain'}} /> : null}
      <div style={{position: 'absolute', top: 1470, width: '100%', display: 'flex', justifyContent: 'center', opacity: 0.55}}>
        <Txt size={34} weight={600}>@sebrangjalan1</Txt>
      </div>
    </>
  );
};

export const Limbangan: React.FC = () => {
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: BG}}>
      <Audio src={staticFile(AUDIO)} />
      {SCENES.map(([start, Scene, key], i) => {
        const from = Math.round(start * fps);
        const to = i + 1 < SCENES.length ? Math.round(SCENES[i + 1][0] * fps) + 9 : durationInFrames;
        return (
          <Sequence key={start} from={from} durationInFrames={Math.max(1, to - from)} name={key}>
            <SceneStart.Provider value={from / fps}>
              <Expand on={i > 0}><Latar k={key} /><Scene /></Expand>
            </SceneStart.Provider>
          </Sequence>
        );
      })}
      {SFX ? SCENES.slice(1).map(([start]) => (
        <Sequence key={start} from={Math.round((start - 0.1) * fps)} durationInFrames={fps}>
          <Audio src="https://remotion.media/whoosh.wav" volume={0.12} />
        </Sequence>
      )) : null}
      <Overlay />
      <Subtitle />
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <Composition
    id="Limbangan" component={Limbangan} width={1080} height={1920} fps={FPS} durationInFrames={153 * FPS}
    calculateMetadata={async () => {
      const input = new Input({formats: ALL_FORMATS, source: new UrlSource(staticFile(AUDIO))});
      return {durationInFrames: Math.ceil((await input.computeDuration()) * FPS)};
    }}
  />
);

registerRoot(Root);
