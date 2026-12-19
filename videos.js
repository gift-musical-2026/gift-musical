// ============================================================
// 工作人員影片倒數（ops.html）用的影片長度表
// 左邊是投影片的固定編號（SlideID），ms 是影片長度（毫秒，已扣掉剪輯掉的部分）。
// main: true = 劇情影片（大字倒數、會出現在「下一支」提示）；沒有寫的是背景影片。
// 長度是直接從 2026 禮物 當愛來敲門.pptx 裡的影片檔讀出來的。
// 換了影片或新增影片頁，要更新這裡（編號可在大螢幕 screen.html 下方看到）。
// 這些影片都是「翻到這一頁就自動播放」，所以倒數從翻頁那一刻開始。
// ============================================================
export const VIDEOS = {
  256: { name: "Welcome", ms: 58720 },  // 第 1 頁（media1.mp4）
  258: { name: "星空景", ms: 114011 },  // 第 3 頁（media2.mp4）
  293: { name: "序幕 天父的孩子", ms: 65249, main: true },  // 第 4 頁（media3.mp4）
  259: { name: "純真的盼望", ms: 60001 },  // 第 5 頁（media4.mp4）
  294: { name: "純真的盼望", ms: 54010, main: true },  // 第 6 頁（media5.mp4）
  295: { name: "星際大戰", ms: 28840, main: true },  // 第 8 頁（media6.mp4）
  260: { name: "星際大戰", ms: 5016 },  // 第 9 頁（media7.mp4）
  261: { name: "我的心聲(2)", ms: 13445 },  // 第 10 頁（media8.mp4）
  263: { name: "純真的盼望", ms: 60001 },  // 第 11 頁（media4.mp4）
  297: { name: "感恩的心", ms: 41518, main: true },  // 第 12 頁（media9.mp4）
  262: { name: "For the Beauty of the earth", ms: 27005 },  // 第 13 頁（media10.mp4）
  265: { name: "For the Beauty of the earth", ms: 27005 },  // 第 14 頁（media10.mp4）
  298: { name: "For the Beauty of the earth", ms: 27005 },  // 第 15 頁（media10.mp4）
  264: { name: "天父的心聲", ms: 16905 },  // 第 16 頁（media11.mp4）
  266: { name: "喧囂的青春年代", ms: 30140 },  // 第 17 頁（media12.mp4）
  299: { name: "喧囂的青春時代", ms: 53871, main: true },  // 第 18 頁（media13.mp4）
  267: { name: "天父的感嘆", ms: 30047 },  // 第 20 頁（media14.mp4）
  268: { name: "ll I Want for Christmas Is You", ms: 10867 },  // 第 21 頁（media16.mp4）
  269: { name: "ll I Want for Christmas Is You", ms: 10867 },  // 第 22 頁（media16.mp4）
  271: { name: "天父的筆記", ms: 15001 },  // 第 23 頁（media17.mp4）
  270: { name: "心的失落", ms: 10055 },  // 第 24 頁（media19.mp4）
  301: { name: "心的失落", ms: 50736, main: true },  // 第 25 頁（media20.mp4）
  272: { name: "無言歌", ms: 10055 },  // 第 26 頁（media21.mp4）
  302: { name: "天父的筆記", ms: 15001 },  // 第 27 頁（media17.mp4）
  274: { name: "愛的港灣", ms: 34567 },  // 第 28 頁（media23.mp4）
  304: { name: "愛的港灣", ms: 64018, main: true },  // 第 29 頁（media24.mp4）
  275: { name: "Dance of the woods", ms: 9985 },  // 第 30 頁（media25.mp4）
  276: { name: "找到你的禮物", ms: 30117 },  // 第 31 頁（media26.mp4）
  278: { name: "天父的心", ms: 30094 },  // 第 32 頁（media28.mp4）
  277: { name: "你就是禮物", ms: 9985 },  // 第 33 頁（media30.mp4）
  303: { name: "你就是禮物", ms: 47857, main: true },  // 第 34 頁（media31.mp4）
  279: { name: "禮物", ms: 30117 },  // 第 35 頁（media32.mp4）
  280: { name: "禮物", ms: 30117 },  // 第 36 頁（media32.mp4）
  305: { name: "禮物", ms: 30117 },  // 第 37 頁（media32.mp4）
  306: { name: "禮物", ms: 30117 },  // 第 38 頁（media32.mp4）
  307: { name: "禮物", ms: 30117 },  // 第 39 頁（media32.mp4）
  308: { name: "禮物", ms: 30117 },  // 第 40 頁（media32.mp4）
  309: { name: "禮物", ms: 30117 },  // 第 41 頁（media32.mp4）
  310: { name: "禮物", ms: 30117 },  // 第 42 頁（media32.mp4）
  311: { name: "禮物", ms: 30117 },  // 第 43 頁（media32.mp4）
  312: { name: "禮物", ms: 30117 },  // 第 44 頁（media32.mp4）
  313: { name: "禮物", ms: 30117 },  // 第 45 頁（media32.mp4）
  314: { name: "禮物", ms: 30117 },  // 第 46 頁（media32.mp4）
  315: { name: "禮物", ms: 30117 },  // 第 47 頁（media32.mp4）
  316: { name: "純真的盼望", ms: 60001 },  // 第 48 頁（media4.mp4）
  317: { name: "請你簽收", ms: 86449, main: true },  // 第 49 頁（media33.mp4）
  281: { name: "萬有光明真美好", ms: 9985 },  // 第 50 頁（media34.mp4）
  282: { name: "萬有光明真美好", ms: 9985 },  // 第 51 頁（media34.mp4）
  337: { name: "萬有光明真美好", ms: 9985 },  // 第 53 頁 副歌（media34.mp4）
  338: { name: "萬有光明真美好", ms: 9985 },  // 第 56 頁 副歌（media34.mp4）
  339: { name: "萬有光明真美好", ms: 9985 },  // 第 58 頁 副歌（media34.mp4）
  336: { name: "萬有光明真美好", ms: 9985 },  // 第 52 頁（media34.mp4）
  318: { name: "萬有光明真美好", ms: 9985 },  // 第 54 頁（media34.mp4）
  319: { name: "萬有光明真美好", ms: 9985 },  // 第 55 頁（media34.mp4）
  320: { name: "萬有光明真美好", ms: 9985 },  // 第 57 頁（media34.mp4）
  321: { name: "天父的心", ms: 30094 },  // 第 59 頁（media28.mp4）
  284: { name: "安睡中的主", ms: 30094 },  // 第 60 頁（media36.mp4）
  285: { name: "安睡中的主", ms: 30094 },  // 第 61 頁（media36.mp4）
  322: { name: "安睡中的主", ms: 30094 },  // 第 62 頁（media36.mp4）
  323: { name: "安睡中的主", ms: 30094 },  // 第 63 頁（media36.mp4）
  324: { name: "安睡中的主", ms: 30094 },  // 第 64 頁（media36.mp4）
  325: { name: "安睡中的主", ms: 30094 },  // 第 65 頁（media36.mp4）
  326: { name: "安睡中的主", ms: 30094 },  // 第 66 頁（media36.mp4）
  327: { name: "安睡中的主", ms: 30094 },  // 第 67 頁（media36.mp4）
  329: { name: "安睡中的主", ms: 30094 },  // 第 68 頁（media36.mp4）
  328: { name: "安睡中的主", ms: 30094 },  // 第 69 頁（media36.mp4）
  286: { name: "降生的恩典", ms: 30117 },  // 第 70 頁（media37.mp4）
  287: { name: "平安夜", ms: 30094 },  // 第 71 頁（media39.mp4）
  288: { name: "平安夜", ms: 30094 },  // 第 72 頁（media39.mp4）
  333: { name: "天父的珍珠", ms: 9985 },  // 第 73 頁（media40.mp4）
  289: { name: "天父的珍珠", ms: 9985 },  // 第 75 頁（media40.mp4）
  331: { name: "回家吧 天父的珍珠", ms: 29722, main: true },  // 第 76 頁（media41.mp4）
  332: { name: "Welcome", ms: 59289 },  // 第 77 頁（media1.mp4）
  291: { name: "你是最珍貴的禮物", ms: 30094 },  // 第 78 頁（media42.mp4）
  334: { name: "你是最珍貴的禮物", ms: 30094 },  // 第 79 頁（media42.mp4）
  335: { name: "背景動畫", ms: 30117 },  // 第 80 頁（media43.mp4）
  340: { name: "Welcome", ms: 58720 },  // 第 81 頁（media1.mp4）
};
