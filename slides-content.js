// ============================================================
// 每一張投影片對應的手機畫面（可以直接修改）
//
// 左邊的數字是 PowerPoint 給每張投影片的「固定編號」(SlideID)，
// 調換順序、在中間插入新投影片都不會改變，所以不用跟著改。
// 後面的「// 第 N 頁」只是方便人找投影片的備註，程式完全不會用到，之後跑掉也沒關係。
// 簡報裡沒有列在這裡的投影片（例如新加的），手機會沿用前一頁的畫面。
// 不知道某張投影片的編號？放映到那一頁時，大螢幕 screen.html 下方會顯示「編號 #xxx」。
//
// type 說明：
//   welcome     歡迎頁
//   chapter     章節標題（大字）
//   info        演出資訊：title = 曲名，lines = 演出者
//   lyrics      歌詞
//   note        旁白卡片：title = 卡片標題，lines = 內文
//   text        一般文字
//   interactive 互動題（scene 對應 index.html 裡的題目）
//   same        沿用上一頁的手機畫面（影片頁、空白頁）
// ============================================================
export const SLIDES = {
  256: { type: "welcome" },  // 第 1 頁
  257: { type: "info", title: "天父的孩子", lines: ["弦樂四重奏：賴彥蒼、張祐豪、林修竹、趙沐恩","獨唱：邱瑞隆"] },  // 第 2 頁
  258: { type: "lyrics", lines: ["永遠你是我的孩子","永遠不變我愛你","我差聖靈翩然降臨","如馴鴿平安落在你心"] },  // 第 3 頁
  293: { type: "text", lines: ["當你發出世界上的第一聲啼哭...","在創世之前，我就已經深深愛你。","你什麼都不用帶來，你的存在，就是我最期待的禮物。"] },  // 第 4 頁（內容來自備註）
  259: { type: "chapter", title: "純真的盼望" },  // 第 5 頁
  294: { type: "text", lines: ["你還記得，你人生中收到的第一份禮物嗎？"] },  // 第 6 頁（內容來自備註）
  296: { type: "interactive", scene: "interactive1" },  // 第 7 頁
  295: { type: "text", lines: ["小時候的我們，每次拆禮物時，心裡都有那種「緊張和期待」的心情，打開禮物的那一刻就如同一場冒險之旅，當雙手撕開包裝，就彷彿開啟了通往銀河的冒險大門…"] },  // 第 8 頁（內容來自備註）
  260: { type: "info", title: "星際大戰組曲", lines: ["管樂重奏：高豐生 葉庭聿 黃冠育 徐筱筑 傅麗珠 何玉文 陳人維 張家敖"] },  // 第 9 頁
  261: { type: "text", lines: ["小時候，快樂好簡單一個盒子就是全世界","那是我們期待的起點也是愛最初的模樣"] },  // 第 10 頁
  263: { type: "chapter", title: "感恩的心" },  // 第 11 頁
  297: { type: "text", lines: ["黑夜來臨，躺在溫暖的床榻上。","身邊圍繞著滿滿的禮物，安然進入夢鄉，夢鄉裡，是神所造美好的世界"] },  // 第 12 頁（內容來自備註）
  262: { type: "info", title: "For the Beauty of the Earth", lines: ["大提琴：賴彥蒼 黃家達 黃柔蓁 湯孟霏 盧義宸","鋼琴：蘇慧雯"] },  // 第 13 頁
  265: { type: "lyrics", lines: ["For the beauty of the earth","只為世間的美景","For the beauty of the skies","只為亮麗的天空","For the love which from our birth","只為我們生在慈愛中","Over and around us lies","上下四周無盡環繞","Lord of all, to Thee, we raise","萬物的主，我們頌揚祢","This, our grateful hymn of praise","獻上這首讚美詩篇","For the beauty of each hour","只為燦爛的光陰","Of the day and of the night","無論白晝與黑夜","Hill and vale and tree and flower","山谷丘陵、林木花草","Sun and moon and stars of light","和日月星辰的光芒","Lord of all, to Thee, we raise","萬物的主，我們頌揚祢","This, our grateful hymn of praise","獻上這首讚美詩篇"] },  // 第 14 頁
  298: { type: "info", title: "For the Beauty of the Earth", lines: ["大提琴：賴彥蒼 黃家達 黃柔蓁 湯孟霏 盧義宸","鋼琴：蘇慧雯"] },  // 第 15 頁
  264: { type: "note", title: "天父的筆記", lines: ["你看見我為你預備的這一切了嗎？","當你閉上眼睛、","抱著感恩的心對我微笑，","這世界最美麗的風景，","就在你的心裡。"] },  // 第 16 頁
  266: { type: "chapter", title: "喧囂的青春年代" },  // 第 17 頁
  299: { type: "text", lines: ["年輕時的你，在追逐什麼呢?"] },  // 第 18 頁（內容來自備註）
  300: { type: "interactive", scene: "interactive2" },  // 第 19 頁
  267: { type: "note", title: "天父的感嘆", lines: ["你走進了熱鬧又喧囂的青春時代。","你的期待變大了，","開始追逐掌聲、認同與瘋狂。"] },  // 第 20 頁
  268: { type: "text", lines: ["忙忙忙，聖誕樹下的禮物已經滿足不了我，","我還想要更多，還想要更多的掌聲，","還想要更多的成功，這就是我追求的…."] },  // 第 21 頁
  269: { type: "info", title: "All I Want for Christmas Is You", lines: ["管樂重奏：高豐生 葉庭聿 黃冠育 徐筱筑 傅麗珠 何玉文 陳人維 張家敖"] },  // 第 22 頁
  271: { type: "note", title: "天父的筆記", lines: ["為了一張搖滾演唱會的門票，","你徹夜排隊","為了一份能證明自己的精美履歷，","你燃燒到黑夜","你在尖叫中尋找自己的名字，","想知道自己到底屬於誰…","你累了嗎?"] },  // 第 23 頁
  270: { type: "chapter", title: "心的失落" },  // 第 24 頁
  301: { type: "text", lines: ["我以為抓得夠多，就能填滿心裡的空洞。","為什麼拿到了禮物，我卻忘了怎麼笑？"] },  // 第 25 頁（內容來自備註）
  272: { type: "info", title: "Vocalise 無言歌", lines: ["Rachmaninov","大提琴：賴彥蒼","鋼琴：蘇慧雯"] },  // 第 26 頁
  302: { type: "note", title: "天父的筆記", lines: ["我看到你心裡那份","揮之不去的空虛","我好想給你一份","填滿寂寞的禮物…"] },  // 第 27 頁
  274: { type: "chapter", title: "愛的港灣" },  // 第 28 頁
  304: { type: "text", lines: ["停下來吧，奔跑了半生、疲憊不堪的孩子。","累了，回頭看，那盞為你留的燈，從未熄滅。"] },  // 第 29 頁（內容來自備註）
  275: { type: "info", title: "Dance of the Woods", lines: ["長笛二重奏：李凱金 林佩穎","鋼琴：郭銘茜"] },  // 第 30 頁
  276: { type: "text", lines: ["請找到藏在椅子下","屬於你的禮物"] },  // 第 31 頁
  278: { type: "note", title: "天父的筆記", lines: ["在你還沒向世界證明自己之前，","你早就是被愛的奇蹟。","你是父母懷中揉碎星辰的寶貝，","是別人生命裡不期而遇的貴客。","你不用費力去抓禮物","因為，你本身就是最珍貴的禮物。"] },  // 第 32 頁
  277: { type: "chapter", title: "你就是禮物" },  // 第 33 頁
  303: { type: "text", lines: ["在爸媽眼裡，你是無可取代的寶貝，在別人的生命裡，你是最珍貴的貴客。","你的存在，就是這個世界的祝福。"] },  // 第 34 頁（內容來自備註）
  279: { type: "info", title: "禮物", lines: ["詞曲：林奇恩","曲世璿 王國陞 張咏懷"] },  // 第 35 頁
  280: { type: "lyrics", lines: ["記得嗎 小時候","曾夢想 去太空","好多的期待 不怕受傷害","想要快樂 很簡單"] },  // 第 36 頁
  305: { type: "lyrics", lines: ["記得嗎 小時候","玩具輕輕 在手中","微笑的燦爛 開心的片段 無憂無慮的自在"] },  // 第 37 頁
  306: { type: "lyrics", lines: ["時間不停的走","掌聲與追求","換不來真摯的笑容"] },  // 第 38 頁
  307: { type: "lyrics", lines: ["世界規則的流","只順應其中","你呢 期待什麼"] },  // 第 39 頁
  308: { type: "lyrics", lines: ["送給你這一份美好禮物 擁有的 比誰都幸福","停下來看一看 最珍貴的 是那獨一無二的自己"] },  // 第 40 頁
  309: { type: "lyrics", lines: ["送給你這一份美好禮物 擁有的 比誰都幸福","停下來看一看 最珍貴的 是那獨一無二的自己"] },  // 第 41 頁
  310: { type: "lyrics", lines: ["記得嗎 小時候","玩具輕輕 在手中","微笑的燦爛 開心的片段 無憂無慮的自在"] },  // 第 42 頁
  311: { type: "lyrics", lines: ["時間不停的走","掌聲與追求","換不來真摯的笑容"] },  // 第 43 頁
  312: { type: "lyrics", lines: ["世界規則的流","只順應其中","你呢 期待什麼"] },  // 第 44 頁
  313: { type: "lyrics", lines: ["送給你這一份美好禮物 擁有的 比誰都幸福","停下來看一看 最珍貴的 是那獨一無二的自己"] },  // 第 45 頁
  314: { type: "lyrics", lines: ["暴雨後總會迎來天晴","請記得 你是如此美麗","不要忘記 還有人深愛著你至始至終都沒遺棄"] },  // 第 46 頁
  315: { type: "lyrics", lines: ["其實祢是那最美好的","在我的生命裡從不缺席","祢的存在 不是應該","而是無可取代"] },  // 第 47 頁
  316: { type: "chapter", title: "永恆的禮物" },  // 第 48 頁
  317: { type: "text", lines: ["孩子，你在媽媽肚子裡的時候，我就已經深深愛著你了。","我在你的生命裡，預備了好多好多的禮物，就像你小時候一樣，拿到每個禮物，都會開心地大笑。","但漸漸的，你的笑容不見了……","你好努力、好拼命地去爭取自己想要的一切，可是孩子，你抓了這麼多，為什麼你一點都不開心呢？","外面的世界變了，你也累了..","但我的愛，不曾改變；我的祝福，也從不曾改變。","看看我為你創造的這一切，萬有光明真美好。","而你，就是這美好當中，我最珍貴的寶貝。"] },  // 第 49 頁（內容來自備註）
  281: { type: "info", title: "萬有光明真美好", lines: ["北門聖教會詩班"] },  // 第 50 頁
  282: { type: "lyrics", lines: ["All things bright and beautiful,","All creatures great and small,","萬有光明真美好，造物無論大小，","All things wise and wonderful,","The Lord God made them all.","一切智慧和奇妙，都是天父所造。"] },  // 第 51 頁
  336: { type: "lyrics", lines: ["Each little flow'r that opens,","Each little bird that sings,","朵朵盛開小花蕊，主賜美艷彩繪，","He made their glowing colours,","He made their tiny wings.","小鳥清歌聲嘹亮，主造雙翼飛翔。"] },  // 第 52 頁
  337: { type: "lyrics", lines: ["All things bright and beautiful,","All creatures great and small,","萬有光明真美好，造物無論大小，","All things wise and wonderful,","The Lord God made them all.","一切智慧和奇妙，都是天父創造。"] },  // 第 53 頁 副歌
  318: { type: "lyrics", lines: ["The purple-headed mountain,","The river running by,","遠處蒼鬱的山崗，河水伴隨流淌，","The sunset and the morning","That brightens up the sky;","朝日夕陽映光芒，滿天燦爛輝煌；"] },  // 第 54 頁
  319: { type: "lyrics", lines: ["The cold wind in the winter,","The pleasant summer sun,","冬天寒風吹大地，夏日陽光絢麗，","The ripe fruits in the garden,","He made them every one.","園中果實已成熟，全出於主雙手。"] },  // 第 55 頁
  338: { type: "lyrics", lines: ["All things bright and beautiful,","All creatures great and small,","萬有光明真美好，造物無論大小，","All things wise and wonderful,","The Lord God made them all.","一切智慧和奇妙，都是天父所造。"] },  // 第 56 頁 副歌
  320: { type: "lyrics", lines: ["He gave us eyes to see them,","And lips that we might tell","主賜眼目觀四方，賜我嘴唇歌唱，","How great is God Almighty,","Who has made all things well.","全能上帝當傳揚，所造不同凡響。"] },  // 第 57 頁
  339: { type: "lyrics", lines: ["All things bright and beautiful,","All creatures great and small,","萬有光明真美好，造物無論大小，","All things wise and wonderful,","The Lord God made them all.","一切智慧和奇妙，都是天父所造。"] },  // 第 58 頁 副歌
  321: { type: "note", title: "天父的筆記", lines: ["你一生都在期待禮物","你找了一輩子的包裹","可以不用再找了","因為在很久很久以前","我就已經把 『我自己』 當作禮物","放進了你的生命旅途"] },  // 第 59 頁
  284: { type: "info", title: "安睡中的主", lines: ["北門聖教會詩班"] },  // 第 60 頁
  285: { type: "lyrics", lines: ["Born upon this midnight clear,","sleeping Adonai","降生在寧靜夜裡 安睡中的主","Calm the waves, then calm my fears,","sleeping Adonai","平靜我風浪憂慮 安睡中的主"] },  // 第 61 頁
  322: { type: "lyrics", lines: ["Mild You lay Your glory by,","born that man no more may die","謙卑放下天尊榮 降世救人免沉淪","Maker of the earth and sky,","sleeping Adonai, sleeping Adonai","天和地創造的主 安睡中的主 安睡中的主"] },  // 第 62 頁
  323: { type: "lyrics", lines: ["Cast out sin and enter in,","sleeping Adonai","進入我心除罪污 安睡中的主","Cleanse the leper, cleanse my sin,","sleeping Adonai","潔淨痲瘋除我罪 安睡中的主"] },  // 第 63 頁
  324: { type: "lyrics", lines: ["Rule the world with truth and grace,","Savior of this fallen race","藉真理恩治萬族 墮落世人的救主","In our hearts You'll find a place,","sleeping Adonai, sleeping Adonai","在我心有祢居處 安睡中的主 安睡中的主"] },  // 第 64 頁
  325: { type: "lyrics", lines: ["Hallelujah, hallelujah, hallelujah, Adonai","哈利路亞 哈利路亞 哈利路亞 我的主","At Your manger, I will praise You, Adonai","在馬槽前我讚美祢 我的主 我的主"] },  // 第 65 頁
  326: { type: "lyrics", lines: ["Crowned by light of Christmas star,","sleeping Adonai","聖誕星光為華冠 安睡中的主","Heal the lame, then heal my heart,","sleeping Adonai","醫瘸腿治我心傷 安睡中的主"] },  // 第 66 頁
  327: { type: "lyrics", lines: ["Hail the heaven born Prince of Peace,","hail the Son of Righteousness","頌讚天賜和平王 公義聖子當頌揚","All the earth will one day bless","sleeping Adonai, sleeping Adonai","有一日全地頌讚 安睡中的主 安睡中的主"] },  // 第 67 頁
  329: { type: "lyrics", lines: ["Hallelujah, hallelujah, hallelujah, Adonai","哈利路亞 哈利路亞 哈利路亞 我的主","At Your manger, I will praise You, Adonai","在馬槽前我讚美祢 我的主 我的主"] },  // 第 68 頁
  328: { type: "lyrics", lines: ["So rest Your head on borrowed hay,","sleeping Adonai","在乾草堆靜靜安歇 安睡中的主","Light the world then light my way,","sleeping Adonai, sleeping Adonai","照我路光照世界 安睡中的主 安睡中的主"] },  // 第 69 頁
  286: { type: "text", lines: ["這份降生的恩典，","今夜點亮了漫長的黑夜。","孩子，把重擔放下吧，","願這份不變的愛擁抱你，","今夜，是屬於你的平安夜。"] },  // 第 70 頁
  287: { type: "info", title: "平安夜", lines: ["北門聖教會棒鐘","編曲：曾筱雯老師"] },  // 第 71 頁
  288: { type: "lyrics", lines: ["平安夜 聖善夜 萬暗中 光華射","照著聖母也照著聖嬰","多少慈祥也多少天真","靜享天賜安眠 靜享天賜安眠"] },  // 第 72 頁
  333: { type: "text", lines: ["你願意接受","從天父而來的祝福與禮物嗎?"] },  // 第 73 頁
  330: { type: "interactive", scene: "interactive3" },  // 第 74 頁
  289: { type: "chapter", title: "回家吧! 天父的珍珠" },  // 第 75 頁
  331: { type: "chapter", title: "回家吧! 天父的珍珠" },  // 第 76 頁（內容來自備註）
  332: { type: "text", title: "分享", lines: ["慕聖牧師"] },  // 第 77 頁
  291: { type: "info", title: "天父的孩子", lines: ["弦樂四重奏：賴彥蒼、張祐豪、林修竹、趙沐恩","合唱：北門聖教會詩班"] },  // 第 78 頁
  334: { type: "lyrics", lines: ["永遠我是祢的孩子","永遠不變我愛祢","懇求聖靈翩然降臨","如馴鴿平安落在我心"] },  // 第 79 頁
  335: { type: "chapter", title: "你就是最珍貴的禮物" },  // 第 80 頁
  340: { type: "text", title: "謝謝大家今晚的蒞臨", lines: ["請帶走您的隨身物品","願上帝祝福大家 🎄"] },  // 第 81 頁
};
