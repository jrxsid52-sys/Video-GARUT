/**
 * NAMA FILE : Malangbong.tsx
 *
 * PASANG (sekali saja, Node.js 18+)
 *   npx create-video@latest --blank malangbong-video
 *   cd malangbong-video && npm install
 *   npx remotion add @remotion/media @remotion/google-fonts mediabunny
 *   Salin file ini ke  src/Malangbong.tsx
 *   Salin video lama   public/malangbong.mp4   (dipakai untuk suara dan 2 foto)
 *
 * RENDER
 *   npx remotion render src/Malangbong.tsx Malangbong out/malangbong-baru.mp4
 *
 * File ini sudah memanggil registerRoot(). SFX whoosh dari remotion.media (SFX=false untuk mematikan).
 */
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Composition, Freeze, Img, OffthreadVideo, Sequence, getStaticFiles, interpolate, registerRoot,
  spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import {ALL_FORMATS, Input, UrlSource} from 'mediabunny';

const {fontFamily: SANS} = loadInter('normal', {weights: ['500', '600', '700', '800', '900'], subsets: ['latin']});
const {fontFamily: MONO} = loadMono('normal', {weights: ['500', '700'], subsets: ['latin']});

const AUDIO = 'malangbong.mp4';
const SFX = true;
const FPS = 30;
const BG = '#07090f', ACC = '#4be8ff', CYAN = '#4be8ff', RED = '#ff4d5e', T1 = '#f2f4fa',
  T2 = '#aab2c4', T3 = '#6e768a', SURF = 'rgba(18,22,34,0.92)', YEL = '#ffd60a';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const MAP: Record<string, number[][]> = {"Limbangan":[[511,112],[509,121],[518,134],[516,157],[521,176],[540,178],[546,183],[547,188],[569,193],[588,191],[626,193],[642,187],[649,180],[648,176],[631,160],[624,160],[612,168],[606,167],[604,146],[582,112],[578,101],[569,102],[556,93],[530,86],[527,102]],"Selawi":[[577,100],[582,114],[604,148],[606,169],[612,170],[624,161],[630,161],[641,173],[648,176],[656,172],[661,160],[671,158],[672,146],[677,140],[675,136],[658,136],[628,121],[619,125],[604,123],[582,97]],"Malangbong":[[693,126],[688,126],[676,137],[671,147],[670,157],[660,159],[656,164],[656,170],[647,175],[651,181],[654,203],[659,209],[660,228],[663,229],[662,271],[680,287],[689,287],[689,282],[698,270],[717,256],[737,257],[738,262],[744,264],[743,222],[759,207],[755,188],[748,182],[740,180],[724,163],[717,135],[705,135]],"Cibatu":[[651,179],[630,192],[596,192],[596,237],[594,242],[590,242],[587,255],[580,261],[578,270],[587,268],[589,278],[595,276],[597,271],[608,264],[619,262],[635,270],[649,268],[663,270],[664,234],[663,227],[660,226],[660,209],[656,206],[656,195],[651,190]],"Cibiuk":[[550,194],[543,207],[553,223],[552,232],[555,232],[563,241],[583,239],[595,243],[596,223],[589,213],[588,199],[583,195],[556,197]],"Kadungora":[[441,216],[445,220],[449,215],[454,215],[457,227],[471,231],[471,244],[474,250],[487,249],[490,252],[500,251],[501,254],[509,253],[517,256],[526,255],[530,246],[552,232],[554,228],[553,221],[539,198],[524,199],[517,196],[496,195],[454,205]],"Leles":[[414,246],[414,281],[435,297],[435,311],[441,300],[453,298],[455,294],[469,292],[478,297],[490,297],[505,290],[516,290],[539,304],[546,293],[548,280],[551,277],[549,269],[543,263],[544,248],[528,246],[522,255],[503,253],[499,249],[476,250],[472,245],[471,229],[459,227],[456,224],[455,214],[448,214],[441,218],[433,237],[429,241]],"Leuwigoong":[[531,245],[531,247],[543,249],[543,265],[549,271],[550,276],[557,277],[561,273],[569,275],[572,270],[579,269],[580,263],[589,254],[591,240],[564,240],[557,232],[551,231]],"Sukawening":[[591,276],[595,285],[591,297],[597,297],[605,303],[607,308],[616,309],[619,312],[622,339],[628,343],[635,344],[638,336],[643,336],[644,339],[665,339],[666,344],[670,345],[686,344],[691,341],[694,329],[701,322],[699,300],[692,289],[682,287],[673,281],[661,268],[637,270],[624,261],[609,262]],"Wanaraja":[[590,297],[585,309],[585,318],[575,333],[586,349],[587,376],[597,385],[599,402],[605,405],[620,406],[640,390],[654,385],[677,385],[681,382],[686,360],[690,356],[684,343],[669,343],[668,339],[659,338],[646,339],[643,334],[638,334],[636,341],[630,343],[622,337],[619,310],[609,308],[598,296]],"Karangpawitan":[[573,331],[561,338],[544,341],[526,349],[528,355],[527,389],[535,402],[543,406],[550,415],[564,418],[578,430],[590,413],[605,403],[598,399],[597,383],[587,374],[586,347]],"Banyuresmi":[[595,283],[589,276],[588,266],[583,266],[581,269],[571,269],[570,272],[562,271],[557,276],[550,276],[546,291],[540,300],[535,300],[518,290],[503,290],[488,297],[480,297],[471,292],[453,294],[456,306],[459,306],[463,313],[471,319],[475,331],[487,343],[498,343],[502,339],[506,322],[510,318],[521,319],[523,325],[515,337],[516,350],[520,353],[534,345],[563,338],[576,331],[585,320],[585,311],[591,295],[595,292]],"Tarogong":[[440,299],[435,311],[435,367],[448,376],[467,376],[476,381],[476,385],[471,390],[457,393],[457,398],[468,406],[484,409],[500,403],[501,390],[508,381],[510,368],[519,354],[516,348],[516,337],[523,327],[523,319],[510,316],[506,320],[502,337],[496,343],[489,343],[475,329],[473,320],[461,306],[456,304],[454,297]],"Samarang":[[477,380],[469,376],[450,376],[435,365],[435,295],[419,282],[414,281],[412,290],[397,307],[391,310],[381,307],[368,308],[362,311],[359,322],[340,324],[322,350],[322,369],[307,386],[307,397],[310,404],[329,396],[350,394],[368,400],[426,402],[431,405],[441,399],[459,400],[460,394],[476,387]],"Garut":[[519,352],[510,366],[510,375],[505,380],[499,402],[495,405],[513,408],[535,445],[550,444],[561,437],[578,432],[566,418],[552,415],[545,409],[545,406],[532,397],[527,384],[528,353],[526,349]],"Cisurupan":[[315,399],[311,403],[313,411],[331,422],[336,429],[329,445],[322,452],[326,459],[322,479],[338,497],[355,533],[367,535],[381,524],[391,521],[409,526],[409,519],[414,517],[419,510],[416,506],[406,502],[407,453],[414,446],[414,439],[429,415],[430,404],[425,401],[367,399],[352,394],[327,394],[326,398]],"Bayongbong":[[460,399],[439,399],[430,404],[429,413],[418,428],[418,433],[413,438],[413,445],[407,451],[405,502],[415,508],[414,515],[408,518],[409,527],[428,531],[435,528],[451,513],[458,511],[462,495],[470,493],[471,482],[466,481],[466,473],[469,470],[468,446],[474,442],[474,432],[477,430],[475,422],[481,408],[470,406]],"Cilawu":[[493,403],[480,409],[477,419],[474,420],[473,441],[468,444],[468,469],[466,471],[466,484],[470,485],[470,491],[464,492],[464,495],[473,497],[477,503],[487,506],[507,506],[509,510],[519,511],[524,519],[528,519],[532,507],[539,499],[544,498],[544,488],[531,476],[528,452],[535,446],[535,442],[522,424],[515,408]],"Cikajang":[[312,472],[312,500],[320,515],[320,527],[326,546],[322,567],[342,585],[357,584],[367,578],[387,578],[394,588],[394,606],[390,624],[396,639],[409,646],[415,646],[430,657],[459,654],[460,646],[456,635],[456,625],[451,617],[433,601],[417,594],[422,584],[448,578],[456,570],[456,513],[449,513],[428,530],[415,529],[394,520],[381,523],[366,534],[359,534],[355,531],[338,495],[322,477]],"Banjarwangi":[[462,493],[458,509],[454,511],[456,515],[456,568],[446,578],[420,584],[415,595],[431,601],[451,619],[456,627],[459,657],[466,658],[468,655],[482,655],[489,646],[495,645],[495,640],[506,630],[525,629],[540,618],[549,594],[543,583],[541,572],[531,563],[526,548],[520,542],[506,540],[501,536],[501,531],[513,522],[524,521],[524,514],[519,510],[510,509],[509,506],[478,502],[474,496]],"Pamulihan":[[257,442],[239,461],[231,463],[233,473],[242,479],[241,500],[237,505],[229,530],[232,576],[236,579],[236,585],[242,587],[248,594],[264,590],[271,599],[271,608],[275,610],[284,598],[293,597],[323,566],[326,544],[320,525],[320,513],[312,495],[313,470],[295,459],[281,461],[276,455],[270,455],[261,442]],"Talegong":[[194,449],[177,440],[167,425],[151,413],[144,412],[136,415],[128,408],[99,409],[81,416],[65,412],[58,429],[42,450],[43,471],[49,478],[53,493],[67,511],[73,514],[78,506],[79,485],[88,476],[99,475],[114,487],[133,495],[147,494],[148,491],[176,483],[196,473],[197,458]],"Cisewu":[[209,477],[189,474],[174,483],[146,491],[145,494],[133,494],[116,487],[100,474],[92,474],[81,480],[76,509],[70,514],[72,525],[65,531],[59,550],[58,571],[32,581],[23,587],[14,599],[10,625],[4,638],[6,648],[4,666],[10,683],[28,684],[59,697],[67,705],[70,718],[78,718],[81,700],[86,696],[88,687],[94,684],[101,673],[111,668],[111,661],[117,654],[119,642],[128,630],[128,623],[135,621],[141,612],[145,612],[150,600],[158,590],[172,578],[180,576],[188,566],[189,551],[192,550],[196,540],[198,527],[203,523],[204,485],[210,484]],"Bungbulang":[[231,464],[222,464],[213,473],[201,471],[192,473],[192,475],[207,477],[208,482],[203,483],[202,522],[198,525],[192,548],[189,549],[187,565],[179,575],[170,578],[157,589],[144,611],[140,611],[134,620],[127,622],[127,629],[123,631],[118,648],[115,649],[111,666],[103,673],[99,673],[93,683],[88,685],[85,695],[80,699],[77,717],[92,718],[100,723],[114,723],[120,732],[144,737],[148,741],[157,741],[158,745],[166,745],[167,749],[174,750],[174,742],[187,732],[192,724],[195,724],[201,678],[205,672],[214,669],[218,662],[215,658],[215,648],[220,647],[221,633],[229,631],[233,624],[233,602],[242,588],[233,576],[230,546],[232,524],[237,507],[241,502],[242,477],[233,471]],"Pakenjeng":[[389,578],[365,578],[355,584],[342,584],[321,566],[292,595],[282,598],[277,606],[272,605],[272,598],[266,590],[258,589],[254,593],[249,593],[241,587],[232,601],[231,625],[228,629],[221,631],[219,645],[215,646],[215,666],[203,672],[197,687],[197,707],[193,721],[188,729],[173,741],[174,751],[187,751],[201,765],[210,764],[217,748],[229,736],[233,726],[239,723],[245,713],[252,712],[253,701],[262,696],[262,689],[271,682],[287,676],[289,671],[294,671],[302,657],[330,656],[333,659],[332,674],[340,674],[346,668],[359,668],[360,677],[365,674],[366,648],[370,647],[372,642],[384,632],[385,627],[391,621],[394,608],[394,586]],"Singajaya":[[548,601],[538,618],[523,629],[510,629],[499,633],[493,640],[493,644],[488,645],[481,654],[461,657],[458,653],[452,653],[444,657],[432,657],[417,646],[401,643],[406,656],[406,678],[412,684],[413,690],[418,695],[427,696],[429,703],[437,704],[451,723],[466,727],[471,726],[471,714],[474,710],[482,712],[483,690],[488,685],[502,688],[521,702],[542,707],[543,685],[548,670],[552,666],[550,655],[552,629]],"Peundeuy":[[488,684],[482,690],[481,724],[476,734],[479,760],[483,767],[494,775],[517,781],[518,785],[521,785],[541,766],[536,743],[546,727],[542,707],[523,702],[504,688]],"Cisompet":[[386,624],[384,630],[364,650],[365,672],[362,673],[355,691],[354,701],[348,702],[346,708],[346,731],[341,739],[341,745],[337,746],[334,751],[335,764],[346,765],[353,779],[368,789],[402,783],[410,797],[430,805],[441,805],[451,808],[456,813],[470,815],[480,813],[483,809],[492,809],[499,813],[504,808],[505,779],[488,770],[480,761],[477,732],[483,724],[481,711],[472,710],[469,726],[453,723],[438,703],[430,702],[429,696],[419,694],[406,676],[406,654],[402,642],[393,633],[391,623]],"Cikelet":[[331,655],[300,657],[293,670],[288,670],[285,676],[260,688],[260,696],[253,699],[250,704],[251,711],[244,712],[238,722],[233,724],[221,744],[216,745],[215,754],[210,762],[203,764],[215,776],[217,786],[234,788],[245,793],[251,802],[269,817],[275,827],[275,837],[281,857],[295,846],[302,830],[306,828],[306,810],[303,807],[302,793],[318,788],[332,770],[332,764],[336,763],[334,753],[338,747],[341,747],[346,733],[346,710],[349,704],[355,703],[356,692],[362,680],[360,667],[344,668],[338,674],[334,674]],"Cibalong":[[348,765],[332,762],[331,769],[317,787],[302,791],[305,827],[302,828],[295,844],[287,850],[281,860],[292,862],[297,859],[326,859],[327,863],[335,863],[341,856],[370,794],[370,789],[362,782],[358,782],[349,772]],"Pameungpeuk":[[519,780],[504,778],[505,799],[500,811],[493,808],[482,808],[478,813],[457,812],[453,808],[415,799],[409,794],[406,785],[399,781],[369,788],[354,829],[335,863],[400,879],[420,891],[430,903],[431,922],[441,936],[476,939],[500,938],[507,933],[517,918],[519,909],[526,901],[532,886],[529,873],[530,854],[525,831],[528,817],[526,808],[520,800]]};

// ───────── subtitle: [detik, teks] dibaca dari video asli
const SUB: [number, string][] = [
  [0.08, 'DESA TERBANYAK'],
  [1.00, 'DI GARUT,'],
  [1.83, 'SEJARAHNYA'],
  [2.67, 'PALING BERAT.'],
  [4.17, 'INI MALANGBONG.'],
  [5.17, 'LUASNYA'],
  [5.58, '92,38'],
  [7.67, 'KILOMETER PERSEGI.'],
  [9.00, 'PENDUDUKNYA'],
  [9.58, 'SEKITAR'],
  [10.08, '135.000'],
  [11.50, 'JIWA.'],
  [12.33, 'ISINYA'],
  [12.92, '24'],
  [13.67, 'DESA,'],
  [14.42, '70'],
  [15.00, 'DUSUN.'],
  [15.75, 'TERBANYAK'],
  [16.50, 'SE-KABUPATEN'],
  [17.17, 'GARUT.'],
  [18.00, 'LETAKNYA'],
  [18.33, 'DI UJUNG'],
  [19.00, 'TIMUR LAUT.'],
  [19.92, 'UTARA'],
  [20.42, 'BERBATASAN DENGAN'],
  [21.25, 'SUMEDANG,'],
  [22.08, 'TIMUR DAN'],
  [22.67, 'SEBAGIAN SELATAN'],
  [23.58, 'DENGAN TASIKMALAYA.'],
  [25.17, 'INILAH GERBANG'],
  [25.83, 'GARUT MENUJU'],
  [26.58, 'TASIK DAN'],
  [27.25, 'SUMEDANG,'],
  [28.00, 'LEWAT JALUR'],
  [28.75, 'MALANGBONG WADO.'],
  [30.50, 'MALANGBONG'],
  [30.75, 'ITU TUA.'],
  [31.92, 'TAHUN 1811'],
  [33.33, 'IA SUDAH'],
  [33.75, 'MENJADI DISTRIK.'],
  [34.92, 'BAHKAN SEBELUM'],
  [35.67, 'GARUT RESMI'],
  [36.33, 'JADI KABUPATEN'],
  [37.17, 'DI TAHUN'],
  [37.58, '1813.'],
  [39.33, 'DAN DI SINILAH'],
  [40.17, 'SALAH SATU'],
  [40.75, 'BABAK PALING'],
  [41.58, 'KRUSIAL'],
  [42.17, 'SEJARAH INDONESIA'],
  [43.08, 'BERMULA.'],
  [44.17, 'SEJAK TAHUN'],
  [44.67, '1929,'],
  [46.33, 'S.M.'],
  [46.75, 'KARTOSUWIRYO'],
  [47.58, 'MENETAP DI'],
  [48.17, 'MALANGBONG'],
  [48.75, 'SETELAH MENIKAHI'],
  [49.75, 'SITI DEWI'],
  [50.42, 'KALSUM,'],
  [51.25, 'PUTRI TOKOH'],
  [51.92, 'SAREKAT ISLAM,'],
  [53.08, 'AJENGAN'],
  [53.58, 'ARDIWISASTRA'],
  [54.42, 'DI CISITU.'],
  [55.58, 'DI TAHUN'],
  [55.83, '1940,'],
  [57.33, 'IA MEMBANGUN'],
  [58.17, 'INSTITUT SUFAH,'],
  [59.50, 'TEMPAT LAHIRNYA'],
  [60.50, 'KADER-KADER MUDA'],
  [61.42, 'PERGERAKAN.'],
  [62.50, 'HINGGA AKHIRNYA,'],
  [63.50, 'TEPAT 7'],
  [64.25, 'AGUSTUS'],
  [64.75, '1949,'],
  [66.33, 'DI TANAH'],
  [66.75, 'MALANGBONG INILAH'],
  [67.83, 'IA MEMPROKLAMASIKAN'],
  [69.08, 'NEGARA ISLAM'],
  [69.92, 'INDONESIA.'],
  [71.00, 'TAPI...'],
  [72.00, 'MALANGBONG'],
  [72.58, 'BUKAN CUMA'],
  [73.00, 'SOAL ITU.'],
  [74.25, 'DI SANDING,'],
  [74.83, 'ADA ANGKLUNG'],
  [75.67, 'BADENG YANG'],
  [76.25, 'BERUMUR'],
  [76.75, '400'],
  [77.42, 'TAHUN.'],
  [78.08, 'BERAWAL DARI'],
  [78.83, 'RITUAL PADI,'],
  [79.83, 'BERUBAH MENJADI'],
  [80.75, 'MEDIA DAKWAH'],
  [81.67, 'ISLAM.'],
  [82.58, 'DI SUKAJAYA,'],
  [83.42, 'LAHIR ENDOG'],
  [84.25, 'LEWO DAN'],
  [84.83, 'COMRING YANG'],
  [85.58, 'IKONIK.'],
  [86.42, 'DI BARUDUA,'],
  [87.25, 'ADA SENTRA'],
  [88.00, 'STROBERI'],
  [88.50, 'GARUT UTARA.'],
  [89.92, 'LEWO BARU,'],
  [90.83, 'ADA SITU'],
  [91.50, 'CIBUYUT,'],
  [92.25, 'YANG AIRNYA'],
  [92.92, 'TAK PERNAH'],
  [93.67, 'SURUT.'],
  [94.33, 'PUNYA 9'],
  [95.17, 'DESA WISATA,'],
  [96.08, 'TERBANYAK DI'],
  [96.92, 'GARUT UTARA.'],
  [97.60, 'TAPI DI'],
  [98.25, 'BALIK ITU,'],
  [99.17, 'IA JUGA MASUK'],
  [100.00, '5'],
  [100.33, 'KECAMATAN'],
  [101.00, 'PALING RAWAN'],
  [101.75, 'LONGSOR DI'],
  [102.25, 'GARUT.'],
  [103.17, 'MALANGBONG.'],
  [104.08, 'TUA,'],
  [104.75, 'BESAR,'],
  [105.50, 'DAN SAKSI'],
  [106.25, 'SEJARAH'],
  [106.67, 'INDONESIA.'],
  [107.92, 'NEXT,'],
  [108.33, 'KECAMATAN'],
  [108.75, 'MANA LAGI?'],
  [109.58, 'TULIS DI'],
  [110.00, 'KOMENTAR.'],
  [110.75, 'KLIK FOLLOW'],
  [111.42, 'DAN LIKE'],
  [112.00, 'UNTUK MENEMUKAN'],
  [112.75, 'BERBAGAI HAL'],
  [113.42, 'LAINNYA'],
  [113.92, 'YANG BELUM'],
  [114.58, 'KAMU KETAHUI.'],
];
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

const Peta: React.FC<{t0: number; y: number}> = ({t0, y}) => {
  const t = useT();
  if (t < t0) return null;
  const X = (v: number) => 540 + (v - (MX0 + MX1) / 2) * K;
  const Y = (v: number) => y + (v - (MY0 + MY1) / 2) * K;
  const path = (pts: number[][]) => 'M' + pts.map((p) => `${X(p[0])} ${Y(p[1])}`).join('L') + 'Z';
  const [lx, ly] = centre('Malangbong');
  const cx = X(lx), cy = Y(ly), ping = (t * 1.2) % 1;
  return (
    <>
      <AbsoluteFill style={{opacity: interpolate(t, [t0, t0 + 0.4], [0, 1], clamp)}}>
        <Svg>
          {Object.entries(MAP).map(([n, pts]) => (
            <path key={n} d={path(pts)} fill={n === 'Malangbong' ? ACC : SURF} stroke="#4f7a8c" strokeWidth={2.5} />
          ))}
          <Neon d={path(MAP.Malangbong)} p={(t - t0 - 0.4) / 0.8} c={CYAN} w={5} />
          <circle cx={cx} cy={cy} r={20 + 40 * ping} fill="none" stroke={CYAN} strokeWidth={4} opacity={1 - ping} />
          <Neon d={`M${cx} ${cy}L${cx - 230} ${cy - 40}`} p={(t - t0 - 0.6) / 0.3} c={CYAN} w={3} />
        </Svg>
      </AbsoluteFill>
      <Pill t0={t0 + 0.9} x={cx - 360} y={cy - 40} c={CYAN} size={28}>MALANGBONG</Pill>
    </>
  );
};


/** potongan gambar diam dari video lama: (sx, sy, sw, sh) = area sumber 1080x1920 */
const Potongan: React.FC<{detik: number; sx: number; sy: number; sw: number; sh: number; w: number}> = ({detik, sx, sy, sw, sh, w}) => {
  const {fps} = useVideoConfig();
  const k = w / sw;
  return (
    <div style={{width: w, height: sh * k, overflow: 'hidden', position: 'relative', borderRadius: 28,
      border: `3px solid ${ACC}`, boxShadow: `0 0 30px ${ACC}55`}}>
      <Freeze frame={0}>
        <OffthreadVideo muted src={staticFile(AUDIO)} trimBefore={Math.round(detik * fps)}
          style={{position: 'absolute', left: -sx * k, top: -sy * k, width: 1080 * k, height: 1920 * k, maxWidth: 'none'}} />
      </Freeze>
    </div>
  );
};

const Hook = () => (
  <>
    <Num val="24" t0={-0.1} y={560} size={440} />
    <Title t0={-0.1} y={900} size={84}>DESA TERBANYAK</Title>
    <Title t0={1} y={1010} size={72}>DI GARUT</Title>
    <Pill t0={2} y={1180}>SEJARAH PALING BERAT</Pill>
    <Title t0={4.2} y={1320} size={120} glow={ACC}>MALANGBONG</Title>
  </>
);

const DataScene = () => (
  <>
    <Pill t0={4.95} y={280}>DATA KECAMATAN</Pill>
    {([['92,38', 'km² luas wilayah', 5.55, 500], ['135.000', 'jiwa (sekitar)', 10, 800]] as const).map(([v, u, t0, y]) => (
      <React.Fragment key={u}>
        <Pop t0={t0} y={y}><div style={{width: 900, height: 260, borderRadius: 32, border: `2px solid ${ACC}`, background: SURF}} /></Pop>
        <Num val={v} t0={t0} y={y - 35} size={150} color={T1} />
        <Pop t0={t0} y={y + 75}><Txt size={36} color={T2}>{u}</Txt></Pop>
      </React.Fragment>
    ))}
    <Card t0={12.9} x={300} y={1100} title="24 desa" w={450} h={150} />
    <Card t0={14.4} x={780} y={1100} title="70 dusun" w={450} h={150} />
    <Title t0={15.7} y={1300} size={52} color={ACC}>Terbanyak se-Kabupaten Garut</Title>
  </>
);

const Letak = () => (
  <>
    <Pill t0={17.6} y={290}>UJUNG TIMUR LAUT</Pill>
    <Peta t0={17.6} y={730} />
    <Card t0={20.4} y={1120} title="Utara: Sumedang" w={900} h={120} />
    <Card t0={22.1} y={1260} title="Timur & sebagian selatan: Tasikmalaya" w={900} h={120} />
  </>
);

const Gerbang = () => {
  const t = useT();
  return (
    <>
      <Title t0={24.8} y={350} size={84} glow={ACC}>GERBANG GARUT</Title>
      <Title t0={25.9} y={470} size={50} color={T2}>menuju Tasik & Sumedang</Title>
      <Svg><Neon d="M250 700C850 760 230 1050 830 1180" p={(t - 28) / 1.6} w={10} /></Svg>
      <Pill t0={28.6} x={250} y={700} size={44}>MALANGBONG</Pill>
      <Pill t0={29.4} x={830} y={1180} size={44}>WADO</Pill>
      <Pop t0={28.2} x={780} y={820}><Icon name="mobil" size={170} /></Pop>
    </>
  );
};

const Tua = () => {
  const t = useT();
  return (
    <>
      <Title t0={30.2} y={300} size={70}>MALANGBONG ITU TUA</Title>
      <Svg><Neon d="M110 450L110 1000" p={(t - 31) / 6} /></Svg>
      <Card t0={32.3} x={590} y={560} dx={200} title="1811" sub="sudah menjadi distrik" icon="gedung" w={860} h={220} />
      <Card t0={36.3} x={590} y={880} dx={200} title="1813" sub="Garut resmi jadi kabupaten" icon="gedung" w={860} h={220} />
      <Title t0={40.7} y={1170} size={62} color={YEL}>BABAK PALING KRUSIAL</Title>
      <Title t0={42.1} y={1260} size={62}>SEJARAH INDONESIA</Title>
    </>
  );
};

const Tokoh = () => {
  const t = useT();
  return (
    <>
      <Pill t0={44} y={270}>SEJAK 1929</Pill>
      {t < 49.7 ? (
        <>
          <Pop t0={44.2} y={750}><Potongan detik={46} sx={214} sy={332} sw={652} sh={858} w={580} /></Pop>
          <Card t0={46.4} y={1200} title="S.M. Kartosuwiryo" sub="menetap di Malangbong" w={860} h={150} />
          <Pop t0={46.4} y={1310}><Txt size={22} color={T3}>Foto: Mimapira House</Txt></Pop>
        </>
      ) : (
        <>
          <Card t0={49.8} y={560} title="Siti Dewi Kalsum" sub="dinikahi Kartosuwiryo" icon="orang" w={920} h={220} />
          <Card t0={51.3} y={830} title="Putri tokoh Sarekat Islam" icon="buku" w={920} h={170} />
          <Card t0={53.2} y={1070} title="Ajengan Ardiwisastra" sub="Cisitu, Malangbong" icon="orang" w={920} h={220} />
        </>
      )}
    </>
  );
};

const Sufah = () => (
  <>
    <Num val="1940" t0={55.5} y={480} size={300} />
    <Pop t0={57.4} y={820}><Icon name="gedung" size={340} /></Pop>
    <Title t0={58.2} y={1100} size={90} glow={ACC}>INSTITUT SUFAH</Title>
    <Title t0={59.6} y={1230} size={40} color={T2}>tempat lahirnya kader muda pergerakan</Title>
  </>
);

// Tanpa bendera: kartu tanggal + koreksi lokasi
const Proklamasi = () => (
  <>
    <Title t0={62.7} y={450} size={110} color={T2}>7 AGUSTUS</Title>
    <Num val="1949" t0={64.7} y={650} size={300} color={RED} />
    <Card t0={67.8} y={920} title="Proklamasi NII" sub="oleh S.M. Kartosuwiryo" icon="buku" c={RED} w={920} h={200} />
    <Card t0={68.2} y={1180} title="Catatan sejarah" sub="dibacakan di Cisampah, Tasikmalaya" icon="gedung" c={YEL} w={920} h={200} />
  </>
);

const Tapi = () => (
  <>
    <Title t0={70.8} y={800} size={210}>TAPI...</Title>
    <Title t0={72} y={1020} size={52} color={T2}>Malangbong bukan cuma soal itu</Title>
  </>
);

const Angklung = () => (
  <>
    <Pill t0={74} y={290}>DESA SANDING</Pill>
    <Pop t0={74.8} y={580}><Potongan detik={79} sx={68} sy={320} sw={946} sh={630} w={880} /></Pop>
    <Title t0={75.3} y={970} size={76}>ANGKLUNG BADENG</Title>
    <Num val="400" t0={76.7} x={380} y={1120} size={170} />
    <Pop t0={77.4} x={720} y={1130}><Txt size={90} weight={900} color={ACC}>TAHUN</Txt></Pop>
    <Pill t0={78.8} x={290} y={1310} c={T1}>RITUAL PADI</Pill>
    <Pill t0={80.7} x={790} y={1310}>DAKWAH ISLAM</Pill>
  </>
);

const Potensi: React.FC<{t0: number; desa: string; judul: string; sub: string; icon: string}> = ({t0, desa, judul, sub, icon}) => (
  <>
    <Pill t0={t0} y={310} size={36}>{desa}</Pill>
    <Pop t0={t0 + 0.2} y={680}><Icon name={icon} size={440} /></Pop>
    <Title t0={t0 + 0.6} y={1080} size={76} glow={ACC}>{judul}</Title>
    <Title t0={t0 + 1.2} y={1210} size={44} color={T2}>{sub}</Title>
  </>
);
const Endog = () => <Potensi t0={82.4} desa="DESA SUKAJAYA" judul="ENDOG LEWO & COMRING" sub="kuliner ikonik" icon="opak" />;
const Stroberi = () => <Potensi t0={86.3} desa="DESA BARUDUA" judul="SENTRA STROBERI" sub="Garut Utara" icon="hati" />;
const Situ = () => <Potensi t0={89.8} desa="LEWO BARU" judul="SITU CIBUYUT" sub="airnya tak pernah surut" icon="wedang" />;

const Wisata = () => (
  <>
    <Num val="9" t0={94.2} y={520} size={420} />
    <Title t0={95.1} y={830} size={100}>DESA WISATA</Title>
    <Title t0={96.1} y={950} size={48} color={ACC}>terbanyak di Garut Utara</Title>
    {Array.from({length: 9}, (_, i) => (
      <Pop key={i} t0={95.2 + i * 0.12} x={330 + (i % 3) * 210} y={1080 + Math.floor(i / 3) * 130}>
        <Icon name="gunung" size={110} />
      </Pop>
    ))}
  </>
);

const Longsor = () => {
  const t = useT();
  return (
    <>
      <Pill t0={97.5} y={330} c={RED}>SISI LAIN</Pill>
      <Pop t0={98.3} y={660}><Icon name="gunung" size={460} c={RED} /></Pop>
      <Svg><Neon d="M300 620L470 760L420 830L640 940" p={(t - 101) / 1} c={RED} w={12} /></Svg>
      <Title t0={99.9} y={1040} size={80}>5 KECAMATAN</Title>
      <Title t0={101} y={1170} size={70} color={RED} glow={RED}>PALING RAWAN LONGSOR</Title>
    </>
  );
};

const Saksi = () => (
  <>
    <Title t0={102.9} y={290} size={120} glow={ACC}>MALANGBONG</Title>
    <Peta t0={102.9} y={730} />
    {([['TUA', 104.1], ['BESAR', 104.8], ['SAKSI SEJARAH', 105.6]] as const).map(([s, t0], i) => (
      <Pill key={s} t0={t0} y={1110 + i * 110} size={40} c={T1}>{s}</Pill>
    ))}
  </>
);

const Cta = () => {
  const t = useT();
  return (
    <>
      <Title t0={107.5} y={380} size={240} glow={ACC}>NEXT,</Title>
      <Title t0={108.3} y={590} size={60}>KECAMATAN MANA LAGI?</Title>
      <Card t0={109.6} y={820} title="Tulis di komentar" icon="buku" w={860} h={170} />
      {([['+ FOLLOW', 1040, 110.8], ['LIKE', 1240, 111.5]] as const).map(([s, y, t0]) => (
        <Pop key={s} t0={t0} y={y}>
          <div style={{width: 860, height: 160, borderRadius: 80, background: ACC, display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 30, scale: String(1 + 0.025 * Math.sin(t * 7))}}>
            {s === 'LIKE' ? <Icon name="hati" size={90} c={BG} /> : null}
            <Txt size={70} weight={900} color={BG}>{s}</Txt>
          </div>
        </Pop>
      ))}
    </>
  );
};

const SCENES: [number, React.FC, string][] = [
  [0, Hook, 'hook'], [4.95, DataScene, 'data'], [17.7, Letak, 'peta'], [24.8, Gerbang, 'jalur'], [30.2, Tua, 'sejarah'],
  [44, Tokoh, 'tokoh'], [55.4, Sufah, 'sufah'], [62.5, Proklamasi, 'proklamasi'], [70.8, Tapi, 'tapi'], [74, Angklung, 'angklung'],
  [82.4, Endog, 'kuliner'], [86.3, Stroberi, 'stroberi'], [89.8, Situ, 'situ'], [94.1, Wisata, 'wisata'], [97.5, Longsor, 'longsor'],
  [102.9, Saksi, 'peta'], [107.5, Cta, 'cta'],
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
        radial-gradient(circle at 86% 16%, rgba(75,232,255,0.12), transparent 30%),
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


const suku = (w: string) => Math.max(1, (w.toLowerCase().match(/[aeiou]|\d/g) ?? []).length);
const Subtitle = () => {
  const t = useT();
  const i = SUB.findIndex(([s], n) => t >= s && t < Math.min(SUB[n + 1]?.[0] ?? s + 1.1, s + 1.8));
  if (i < 0) return null;
  const [s, teks] = SUB[i];
  const words = teks.split(' ');
  const dur = Math.min((SUB[i + 1]?.[0] ?? s + 1.1) - s, 1.8);
  const total = words.reduce((a, w) => a + suku(w), 0);
  let acc = 0;
  const starts = words.map((w) => { const at = s + (dur * acc) / total; acc += suku(w); return at; });
  return (
    <Pop key={i} t0={s} y={1605} dy={14}>
      <div style={{display: 'flex', gap: 18, padding: '18px 32px', borderRadius: 60, background: SURF, border: '2px solid rgba(255,255,255,0.14)'}}>
        {words.map((w, n) => (
          <Txt key={n} size={w.length > 14 ? 50 : 58} weight={800} color={t >= starts[n] && (n === words.length - 1 || t < starts[n + 1]) ? YEL : T1}>{w}</Txt>
        ))}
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

export const Malangbong: React.FC = () => {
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
    id="Malangbong" component={Malangbong} width={1080} height={1920} fps={FPS} durationInFrames={123 * FPS}
    calculateMetadata={async () => {
      const input = new Input({formats: ALL_FORMATS, source: new UrlSource(staticFile(AUDIO))});
      return {durationInFrames: Math.ceil((await input.computeDuration()) * FPS)};
    }}
  />
);

registerRoot(Root);
