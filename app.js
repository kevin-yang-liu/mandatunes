const elements = {
 searchInput: document.getElementById("searchInput"),
 searchBtn: document.getElementById("searchBtn"),
 clearBtn: document.getElementById("clearBtn"),
 resultsList: document.getElementById("resultsList"),
 resultsEmpty: document.getElementById("resultsEmpty"),
 resultsCount: document.getElementById("resultsCount"),
 resultsTitle: document.getElementById("resultsTitle"),
 resultsLabel: document.getElementById("resultsLabel"),
 searchHelpToggle: document.getElementById("searchHelpToggle"),
 sectionHelp: document.querySelector(".section-help"),
  featuredList: document.getElementById("featuredList"),
  randomSongsList: document.getElementById("randomSongsList"),
  randomRefresh: document.getElementById("randomRefresh"),
  memeSongsList: document.getElementById("memeSongsList"),
  popularSongsList: document.getElementById("popularSongsList"),
  trendingSongsList: document.getElementById("trendingSongsList"),
  titleCn: document.getElementById("titleCn"),
 titlePy: document.getElementById("titlePy"),
 titleEn: document.getElementById("titleEn"),
 artist: document.getElementById("artist"),
 notes: document.getElementById("notes"),
  lyricsLines: document.getElementById("lyricsLines"),
  lyricsLinesInner: document.getElementById("lyricsLinesInner"),
  lyricsSection: document.getElementById("lyricsSection"),
  youtubeLink: document.getElementById("youtubeLink"),
  youtubeEmbed: document.getElementById("youtubeEmbed"),
  youtubeEmbedWrap: document.getElementById("youtubeEmbedWrap"),
  youtubeNav: document.getElementById("youtubeNav"),
  youtubeToggle: document.getElementById("youtubeToggle"),
  youtubeNext: document.getElementById("youtubeNext"),
  forceAutoscroll: document.getElementById("forceAutoscroll"),
  youtubePrev: document.getElementById("youtubePrev"),
  youtubeBack5: document.getElementById("youtubeBack5"),
  youtubeBack1: document.getElementById("youtubeBack1"),
  youtubeForward1: document.getElementById("youtubeForward1"),
  youtubeForward5: document.getElementById("youtubeForward5"),
  curatedToggle: document.getElementById("curatedToggle"),
  suggestionsPane: document.getElementById("suggestionsPane"),
  learnMoreToggle: document.getElementById("learnMoreToggle"),
  learnMore: document.getElementById("learnMore"),
  listenSettings: Array.from(document.querySelectorAll(".listen-setting")),
  listenToggle: document.getElementById("listenToggle"),
  listenPanel: document.getElementById("listenPanel"),
  spotifyLink: document.getElementById("spotifyLink"),
  appleMusicLink: document.getElementById("appleMusicLink"),
  artistTooltip: document.getElementById("artistTooltip"),
  artistTooltipImg: document.getElementById("artistTooltipImg"),
  albumCover: document.getElementById("albumCover"),
  albumSymbols: document.getElementById("albumSymbols"),
  modeSelect: document.getElementById("modeSelect"),
  languageSelect: document.getElementById("languageSelect"),
  backToSection: document.getElementById("backToSection"),
  lyricsTop: document.getElementById("lyricsTop"),
  autoscrollPauseToggle: document.getElementById("autoscrollPauseToggle"),
  searchSection: document.querySelector(".matches-head"),
  introCopy: document.getElementById("introCopy"),
  loadingStatus: document.getElementById("loadingStatus"),
  lyricsMeta: document.getElementById("lyricsMeta"),
  lyricsTitle: document.querySelector(".lyrics-title"),
  metaContainer: document.querySelector(".meta"),
  autoscrollToggle: document.getElementById("autoscrollToggle"),
  autoscrollSpeed: document.getElementById("autoscrollSpeed"),
  lyricsPrev: document.getElementById("lyricsPrev"),
  lyricsNext: document.getElementById("lyricsNext"),
  faqToggle: document.getElementById("faqToggle"),
  faqPanel: document.getElementById("faqPanel")
};


const state = {
 songs: [],
 filtered: [],
 featured: [],
 topArtists: [],
 topSongs: [],
 randomSongs: [],
 memeSongs: [],
 exploreSongs: [],
 playlistItems: [],
 knownArtists: new Set(),
 songsLoaded: false,
 songsLoading: null,
 trendingSeedLoading: null,
 fullCatalogScriptLoading: null,
 activeId: null,
 activePick: null,
 lastSection: null,
 listenMode: "app",
 simplifier: null,
 traditionalizer: null,
 scriptMode: "simplified",
 translationLang: "en",
 trendingPreviewEnabled: false
};


const LOCAL_LYRICS_URLS = [
 "10klyrics/lyrics1.json",
 "10klyrics/lyrics2.json",
 "10klyrics/lyrics3.json",
 "10klyrics/lyrics4.json",
 "10klyrics/lyrics5.json"
];


const HIPHOP_LYRICS_URLS = [
 "chinese-hiphop-lyrics-master/AP满人.json",
 "chinese-hiphop-lyrics-master/AR刘夫阳.json",
 "chinese-hiphop-lyrics-master/C-Block.json",
 "chinese-hiphop-lyrics-master/COU.json",
 "chinese-hiphop-lyrics-master/D-Evil.json",
 "chinese-hiphop-lyrics-master/GAI周延.json",
 "chinese-hiphop-lyrics-master/ICE.json",
 "chinese-hiphop-lyrics-master/JR Fog.json",
 "chinese-hiphop-lyrics-master/Jony J.json",
 "chinese-hiphop-lyrics-master/Lil Jet.json",
 "chinese-hiphop-lyrics-master/MC Hotdog.json",
 "chinese-hiphop-lyrics-master/MC4.json",
 "chinese-hiphop-lyrics-master/Max马俊.json",
 "chinese-hiphop-lyrics-master/Mc光光.json",
 "chinese-hiphop-lyrics-master/Sbazzo.json",
 "chinese-hiphop-lyrics-master/Tizzy T.json",
 "chinese-hiphop-lyrics-master/Ty.json",
 "chinese-hiphop-lyrics-master/Young Kin.json",
 "chinese-hiphop-lyrics-master/nineone.json",
 "chinese-hiphop-lyrics-master/万妮达Vinida.json",
 "chinese-hiphop-lyrics-master/功夫胖KungFuPen.json",
 "chinese-hiphop-lyrics-master/双棒儿.json",
 "chinese-hiphop-lyrics-master/吴亦凡.json",
 "chinese-hiphop-lyrics-master/吾人文化.json",
 "chinese-hiphop-lyrics-master/周杰伦.json",
 "chinese-hiphop-lyrics-master/大囍门.json",
 "chinese-hiphop-lyrics-master/大笑.json",
 "chinese-hiphop-lyrics-master/孔令奇.json",
 "chinese-hiphop-lyrics-master/孙八一.json",
 "chinese-hiphop-lyrics-master/安全着陆.json",
 "chinese-hiphop-lyrics-master/宋岳庭.json",
 "chinese-hiphop-lyrics-master/寿君超Keyso.json",
 "chinese-hiphop-lyrics-master/小老虎.json",
 "chinese-hiphop-lyrics-master/小青龙.json",
 "chinese-hiphop-lyrics-master/布瑞吉Bridge.json",
 "chinese-hiphop-lyrics-master/幼稚园杀手.json",
 "chinese-hiphop-lyrics-master/徐真真.json",
 "chinese-hiphop-lyrics-master/新街口组合.json",
 "chinese-hiphop-lyrics-master/李佳隆.json",
 "chinese-hiphop-lyrics-master/李萌tommy.json",
 "chinese-hiphop-lyrics-master/李骏驹kirbylee.json",
 "chinese-hiphop-lyrics-master/杨和苏KeyNG.json",
 "chinese-hiphop-lyrics-master/杨晓川.json",
 "chinese-hiphop-lyrics-master/林俊杰.json",
 "chinese-hiphop-lyrics-master/欧阳靖jin.json",
 "chinese-hiphop-lyrics-master/毛衍七Vava.json",
 "chinese-hiphop-lyrics-master/法老.json",
 "chinese-hiphop-lyrics-master/派克特PACT.json",
 "chinese-hiphop-lyrics-master/满舒克.json",
 "chinese-hiphop-lyrics-master/爽子.json",
 "chinese-hiphop-lyrics-master/王以太.json",
 "chinese-hiphop-lyrics-master/王可Bigdog.json",
 "chinese-hiphop-lyrics-master/直火帮Straight Fire Gang.json",
 "chinese-hiphop-lyrics-master/老郑.json",
 "chinese-hiphop-lyrics-master/艾热.json",
 "chinese-hiphop-lyrics-master/艾福杰尼.json",
 "chinese-hiphop-lyrics-master/葛仲珊.json",
 "chinese-hiphop-lyrics-master/蛋堡.json",
 "chinese-hiphop-lyrics-master/西奥Sio.json",
 "chinese-hiphop-lyrics-master/西米.json",
 "chinese-hiphop-lyrics-master/谢帝.json",
 "chinese-hiphop-lyrics-master/辉子.json",
 "chinese-hiphop-lyrics-master/辛巴.json",
 "chinese-hiphop-lyrics-master/那吾克热.json",
 "chinese-hiphop-lyrics-master/邪恶少年EB.json",
 "chinese-hiphop-lyrics-master/陈冠希.json",
 "chinese-hiphop-lyrics-master/陈梓童.json",
 "chinese-hiphop-lyrics-master/陈然Cee.json",
 "chinese-hiphop-lyrics-master/隐藏.json",
 "chinese-hiphop-lyrics-master/顽童MJ116.json",
 "chinese-hiphop-lyrics-master/马思唯.json",
 "chinese-hiphop-lyrics-master/鬼卞.json",
 "chinese-hiphop-lyrics-master/黄旭.json",
 "chinese-hiphop-lyrics-master/黑羊.json",
 "chinese-hiphop-lyrics-master/龙井说唱.json"
];

// top 100 artists
const TOP_ARTISTS = [
 { pinyin: "zhou jie lun", english: "Jay Chou" },
 { pinyin: "lin jun jie", english: "JJ Lin" },
 { pinyin: "zhang xue you", english: "Jacky Cheung" },
 { pinyin: "liu de hua", english: "Andy Lau" },
 { pinyin: "guo fu cheng", english: "Aaron Kwok" },
 { pinyin: "li ming", english: "Leon Lai" },
 { pinyin: "mei yan fang", english: "Anita Mui" },
 { pinyin: "wang fei", english: "Faye Wong" },
 { pinyin: "deng li jun", english: "Teresa Teng" },
 { pinyin: "chen yi xun", english: "Eason Chan" },
 { pinyin: "cai qin", english: "Tsai Chin" },
 { pinyin: "fei yu qing", english: "Fei Yu-ching" },
 { pinyin: "lu guan ting", english: "Lowell Lo" },
 { pinyin: "xu guan jie", english: "Sam Hui" },
 { pinyin: "tan yong lin", english: "Alan Tam" },
 { pinyin: "zheng zhong ji", english: "Ronald Cheng" },
 { pinyin: "li ke qin", english: "Hacken Lee" },
 { pinyin: "mo wen wei", english: "Karen Mok" },
 { pinyin: "zhang guo rong", english: "Leslie Cheung" },
 { pinyin: "lin zi xiang", english: "George Lam" },
 { pinyin: "ye qian wen", english: "Sally Yeh" },
 { pinyin: "huang pin yuan", english: "Huang Pin-yuan" },
 { pinyin: "qi xin", english: "Chyi Yu" },
 { pinyin: "xie ting feng", english: "Nicholas Tse" },
 { pinyin: "sun nan", english: "Sun Nan" },
 { pinyin: "na ying", english: "Na Ying" },
 { pinyin: "han hong", english: "Han Hong" },
 { pinyin: "sha bao liang", english: "Sha Baoliang" },
 { pinyin: "li zong sheng", english: "Jonathan Lee" },
 { pinyin: "luo da you", english: "Lo Ta-yu" },
 { pinyin: "qi qin", english: "Chyi Chin" },
 { pinyin: "zhang yu", english: "Jacky Cheung Yu" },
 { pinyin: "wu bai", english: "Wu Bai" },
 { pinyin: "zhou hua jian", english: "Emil Chau" },
 { pinyin: "wang jie", english: "Dave Wang" },
 { pinyin: "pang long", english: "Pang Long" },
 { pinyin: "dong fang kuai che", english: "Oriental Express" },
 { pinyin: "lin yi lian", english: "Sandy Lam" },
 { pinyin: "cai yi lin", english: "Jolin Tsai" },
 { pinyin: "xiao jing teng", english: "Jam Hsiao" },
 { pinyin: "pan wei bai", english: "Wilber Pan" },
 { pinyin: "luo zhi xiang", english: "Show Lo" },
 { pinyin: "zhang hui mei", english: "A-mei Chang" },
 { pinyin: "zhang zhen yue", english: "Ayal Komod" },
 { pinyin: "wu qing feng", english: "Wu Qing-feng" },
 { pinyin: "su da lv", english: "Sodagreen" },
 { pinyin: "chen sheng", english: "Bobby Chen" },
 { pinyin: "xin", english: "Shin" },
 { pinyin: "wang li hong", english: "Leehom Wang" },
 { pinyin: "lin yu chun", english: "Terry Lin" },
 { pinyin: "yang kun", english: "Yang Kun" },
 { pinyin: "liu huan", english: "Liu Huan" },
 { pinyin: "feng fei fei", english: "Fong Fei-fei" },
 { pinyin: "pan yue yun", english: "Michelle Pan" },
 { pinyin: "yin xiu zhen", english: "Yao Su-jung" },
 { pinyin: "zheng jun", english: "Zheng Jun" },
 { pinyin: "xu wei", english: "Xu Wei" },
 { pinyin: "huang jia ju", english: "Wong Ka Kui" },
 { pinyin: "huang guan zhong", english: "Paul Wong" },
 { pinyin: "liang jing ru", english: "Fish Leong" },
 { pinyin: "sun yan zi", english: "Stefanie Sun" },
 { pinyin: "chen lin", english: "Chen Lin" },
 { pinyin: "jin cheng wu", english: "Takeshi Kaneshiro" },
 { pinyin: "yu cheng qing", english: "Harlem Yu" },
 { pinyin: "wu zong xian", english: "Jacky Wu" },
 { pinyin: "lin fan", english: "Freya Lim" },
 { pinyin: "shen yan", english: "Silence Wang" },
 { pinyin: "jiang yun sheng", english: "Chiang Yun-sheng" },
 { pinyin: "ou yang fei fei", english: "Ouyang Fei Fei" },
 { pinyin: "lin feng", english: "Raymond Lam" },
 { pinyin: "chen xiao chun", english: "Jordan Chan" },
 { pinyin: "xu ru yun", english: "Valen Hsu" },
 { pinyin: "dai pei ni", english: "Penny Tai" },
 { pinyin: "tong an ge", english: "Power Station" },
 { pinyin: "dong li huo che", english: "Power Station" },
 { pinyin: "beyond", english: "Beyond" },
 { pinyin: "hei se wu hui", english: "Blacklist Studio" },
 { pinyin: "chen bai qiang", english: "Danny Chan" },
 { pinyin: "guan ju jie", english: "Kwan Chung-kit" },
 { pinyin: "jiang yu heng", english: "Johnny Chiang" },
 { pinyin: "liu jia chang", english: "Liu Chia-chang" },
 { pinyin: "wang meng lin", english: "Wang Menglin" },
 { pinyin: "zhao chuan", english: "Chief Chao" },
 { pinyin: "lin qi li", english: "Kelly Lin" },
 { pinyin: "lin xin ru", english: "Ruby Lin" },
 { pinyin: "lin yi chen", english: "Ariel Lin" },
 { pinyin: "gao sheng mei", english: "Gao Shengmei" },
 { pinyin: "chen lei", english: "Chen Lei" },
 { pinyin: "chen hong", english: "Chen Hung" },
 { pinyin: "shen wen cheng", english: "Shen Wen-cheng" },
 { pinyin: "xiong tian ping", english: "Roger Yo" },
 { pinyin: "liu ruo ying", english: "Rene Liu" },
 { pinyin: "ding dang", english: "Della Ding" },
 { pinyin: "lin yi jie", english: "Jessie Lin" },
 { pinyin: "wang xin ling", english: "Cyndi Wang" },
 { pinyin: "zhang dong liang", english: "Nicholas Teo" },
 { pinyin: "gu ju ji", english: "Leo Ku" },
 { pinyin: "liang han wen", english: "Edmond Leung" },
 { pinyin: "lin jian hui", english: "Yoga Lin" },
 { pinyin: "zhou chuan xiong", english: "Steve Chou" },
 { pinyin: "xue zhi qian", english: "Joker Xue" },
 { pinyin: "deng zi qi", english: "G.E.M." },
 { pinyin: "zhou shen", english: "Zhou Shen" },
 { pinyin: "hua chen yu", english: "Hua Chenyu" },
 { pinyin: "zhang jie", english: "Jason Zhang" },
 { pinyin: "zhang bi chen", english: "Zhang Bichen" },
 { pinyin: "tan wei wei", english: "Tan Weiwei" },
 { pinyin: "li yu gang", english: "Li Yugang" },
 { pinyin: "xu song", english: "Vae Xu" },
 { pinyin: "bai ju gang", english: "Pakho Chau" },
 { pinyin: "lin you jia", english: "Yogie Lim" },
 { pinyin: "du de wei", english: "David Tao" },
 { pinyin: "tian zhen", english: "A-Lin" },
 { pinyin: "zhang yu sheng", english: "Chang Yu-sheng" },
 { pinyin: "wang jun kai", english: "Karry Wang" },
 { pinyin: "zhong han liang", english: "Wallace Chung" },
 { pinyin: "zhang xin zhe", english: "Jeff Chang" },
 { pinyin: "ma si wei", english: "masiwei" },
 { pinyin: "fa lao", english: "pharaoh" },
 { pinyin: "mao bu yi", english: "Mao Buyi" },
 { pinyin: "wang yi tai", english: "Yitai Wang" }
];


const ARTIST_ENGLISH = new Map([
 ["周杰伦", "Jay Chou"],
 ["林俊杰", "JJ Lin"],
 ["吴亦凡", "Kris Wu"],
 ["马思唯", "Masiwei"],
 ["王力宏", "Leehom Wang"],
 ["张信哲", "Jeff Chang"],
 ["薛之谦", "Joker Xue"],
 ["陈奕迅", "Eason Chan"],
 ["邓紫棋", "G.E.M."],
 ["MC Hotdog", "MC HotDog"],
 ["GAI周延", "GAI"],
 ["Ty.", "Ty"],
 ["NINEONE#", "NINEONE"]
]);


const toneStrip = (text) =>
 text
   .toLowerCase()
   .normalize("NFD")
   .replace(/[\u0300-\u036f]/g, "")
   .replace(/[^a-z0-9\s]/g, " ")
   .replace(/\s+/g, " ")
   .trim();


const buildSongKey = (artist, title) => {
 const rawArtist = String(artist || "").trim();
 const rawTitle = String(title || "").trim();
 if (!rawArtist && !rawTitle) return "";
 const artistKey =
   toneStrip(rawArtist) ||
   toneStrip(getPinyinFor(rawArtist)) ||
   toneStrip(toPinyin(rawArtist)) ||
   ensureSimplified(rawArtist);
 const titleKey =
   toneStrip(rawTitle) ||
   toneStrip(getPinyinFor(rawTitle)) ||
   toneStrip(toPinyin(rawTitle)) ||
   ensureSimplified(rawTitle);
 const combined = `${artistKey || ""}||${titleKey || ""}`;
 return combined === "||" ? "" : combined;
};


const translationCache = new Map();
const translationInflight = new Map();

const LANGUAGE_OPTIONS = [
  { code: "en", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  { code: "pt", label: "Portuguese" },
  { code: "pt-PT", label: "Portuguese (Portugal)" },
  { code: "ru", label: "Russian" },
  { code: "uk", label: "Ukrainian" },
  { code: "pl", label: "Polish" },
  { code: "nl", label: "Dutch" },
  { code: "sv", label: "Swedish" },
  { code: "no", label: "Norwegian" },
  { code: "da", label: "Danish" },
  { code: "fi", label: "Finnish" },
  { code: "cs", label: "Czech" },
  { code: "sk", label: "Slovak" },
  { code: "hu", label: "Hungarian" },
  { code: "ro", label: "Romanian" },
  { code: "bg", label: "Bulgarian" },
  { code: "el", label: "Greek" },
  { code: "tr", label: "Turkish" },
  { code: "ar", label: "Arabic" },
  { code: "he", label: "Hebrew" },
  { code: "fa", label: "Persian" },
  { code: "hi", label: "Hindi" },
  { code: "ur", label: "Urdu" },
  { code: "bn", label: "Bengali" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "mr", label: "Marathi" },
  { code: "gu", label: "Gujarati" },
  { code: "kn", label: "Kannada" },
  { code: "ml", label: "Malayalam" },
  { code: "pa", label: "Punjabi" },
  { code: "th", label: "Thai" },
  { code: "vi", label: "Vietnamese" },
  { code: "id", label: "Indonesian" },
  { code: "ms", label: "Malay" },
  { code: "fil", label: "Filipino" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "zh-CN", label: "Chinese (Simplified)" },
  { code: "zh-TW", label: "Chinese (Traditional)" },
  { code: "yue", label: "Cantonese" },
  { code: "sw", label: "Swahili" },
  { code: "zu", label: "Zulu" },
  { code: "af", label: "Afrikaans" },
  { code: "am", label: "Amharic" },
  { code: "hy", label: "Armenian" },
  { code: "az", label: "Azerbaijani" },
  { code: "eu", label: "Basque" },
  { code: "be", label: "Belarusian" },
  { code: "bs", label: "Bosnian" },
  { code: "ca", label: "Catalan" },
  { code: "ceb", label: "Cebuano" },
  { code: "ny", label: "Chichewa" },
  { code: "co", label: "Corsican" },
  { code: "hr", label: "Croatian" },
  { code: "eo", label: "Esperanto" },
  { code: "et", label: "Estonian" },
  { code: "fy", label: "Frisian" },
  { code: "gl", label: "Galician" },
  { code: "ka", label: "Georgian" },
  { code: "ht", label: "Haitian Creole" },
  { code: "ha", label: "Hausa" },
  { code: "haw", label: "Hawaiian" },
  { code: "ig", label: "Igbo" },
  { code: "is", label: "Icelandic" },
  { code: "jw", label: "Javanese" },
  { code: "km", label: "Khmer" },
  { code: "ku", label: "Kurdish (Kurmanji)" },
  { code: "ky", label: "Kyrgyz" },
  { code: "lo", label: "Lao" },
  { code: "la", label: "Latin" },
  { code: "lt", label: "Lithuanian" },
  { code: "lv", label: "Latvian" },
  { code: "mg", label: "Malagasy" },
  { code: "mi", label: "Maori" },
  { code: "mk", label: "Macedonian" },
  { code: "mn", label: "Mongolian" },
  { code: "my", label: "Myanmar (Burmese)" },
  { code: "ne", label: "Nepali" },
  { code: "ps", label: "Pashto" },
  { code: "sd", label: "Sindhi" },
  { code: "si", label: "Sinhala" },
  { code: "sl", label: "Slovenian" },
  { code: "sm", label: "Samoan" },
  { code: "sn", label: "Shona" },
  { code: "so", label: "Somali" },
  { code: "sq", label: "Albanian" },
  { code: "sr", label: "Serbian" },
  { code: "su", label: "Sundanese" },
  { code: "tg", label: "Tajik" },
  { code: "tk", label: "Turkmen" },
  { code: "tl", label: "Tagalog" },
  { code: "xh", label: "Xhosa" },
  { code: "yi", label: "Yiddish" },
  { code: "yo", label: "Yoruba" }
];


const getSongSource = () => {
 if (Array.isArray(window.SONGS)) return window.SONGS;
 if (typeof SONGS !== "undefined" && Array.isArray(SONGS)) return SONGS;
 return [];
};

const getFullSongSource = () => {
 if (Array.isArray(window.FULL_SONGS)) return window.FULL_SONGS;
 if (typeof SONGS !== "undefined" && Array.isArray(SONGS)) return SONGS;
 return [];
};


const normalizeLyricsItem = (item) => {
 const title = String(item?.name || "").trim();
 const artist = String(item?.singer || "").trim();
 if (!title && !artist) return null;
 let lines = item?.lyric || [];
 if (typeof lines === "string") {
   lines = lines.split(/\r?\n/);
 }
 if (!Array.isArray(lines)) lines = [];
 lines = lines.filter((line) => String(line || "").trim());
 if (!lines.length) return null;
 return {
   id: `${artist}-${title}`,
   titleCn: title,
   artist,
   lines
 };
};


const normalizeHiphopPayload = (payload) => {
 const artist = String(payload?.artist || "").trim();
 const songs = Array.isArray(payload?.songs) ? payload.songs : [];
 if (!artist || !songs.length) return [];
 return songs
   .map((song) => {
     const title = String(song?.name || "").trim();
     if (!title) return null;
   let lines = song?.lyrics || [];
   if (typeof lines === "string") {
     lines = lines.split(/\r?\n/);
   }
   if (!Array.isArray(lines)) lines = [];
   lines = lines.filter((line) => String(line || "").trim());
   if (!lines.length) return null;
   return {
     id: `${artist}-${title}`,
     titleCn: title,
     artist,
     lines
   };
   })
   .filter(Boolean);
};


const loadLocalSongs = async () => {
 const merged = new Map();
 const urls = [...LOCAL_LYRICS_URLS, ...HIPHOP_LYRICS_URLS];
 const responses = await Promise.all(
   urls.map((url) =>
     fetch(url).then((response) => (response.ok ? response.json() : null))
   )
 );
 const addNormalized = (normalized) => {
   if (!normalized) return;
   const key = buildSongKey(normalized.artist, normalized.titleCn);
   if (!key || key === "||") return;
   const existing = merged.get(key);
   if (!existing || normalized.lines.length > (existing.lines || []).length) {
     merged.set(key, normalized);
   }
 };
 responses.forEach((data) => {
   if (Array.isArray(data)) {
     data.forEach((item) => addNormalized(normalizeLyricsItem(item)));
     return;
   }
   const hiphopSongs = normalizeHiphopPayload(data);
   hiphopSongs.forEach(addNormalized);
 });
 return Array.from(merged.values());
};


const mergeSongLists = (primary, secondary) => {
 const merged = new Map();
 const addSong = (song) => {
   if (!song) return;
   const artist = String(song.artist || "").trim();
   const title = String(song.titleCn || song.title || "").trim();
   const key = buildSongKey(artist, title);
   if (!key || key === "||") return;
   const existing = merged.get(key);
   if (!existing || (song.lines || []).length > (existing.lines || []).length) {
     merged.set(key, song);
   }
 };


 primary.forEach(addSong);
 secondary.forEach(addSong);
 return Array.from(merged.values());
};

const loadFullCatalogScript = () => {
 if (Array.isArray(window.FULL_SONGS)) return Promise.resolve();
 if (typeof SONGS !== "undefined" && Array.isArray(SONGS)) {
  window.FULL_SONGS = SONGS;
  return Promise.resolve();
 }
 if (state.fullCatalogScriptLoading) return state.fullCatalogScriptLoading;
 state.fullCatalogScriptLoading = new Promise((resolve, reject) => {
  const script = document.createElement("script");
  script.src = "data.js";
  script.async = true;
  script.onload = () => {
   if (typeof SONGS !== "undefined" && Array.isArray(SONGS)) {
    window.FULL_SONGS = SONGS;
   }
   resolve();
  };
  script.onerror = () => reject(new Error("Failed to load song catalog."));
  document.head.appendChild(script);
 });
 return state.fullCatalogScriptLoading;
};

const parseTrendingSeedText = (text) => {
 if (!text) return null;
 const start = text.indexOf("[");
 const end = text.lastIndexOf("]");
 if (start === -1 || end === -1 || end <= start) return null;
 try {
  return JSON.parse(text.slice(start, end + 1));
 } catch (error) {
  return null;
 }
};

const loadTrendingSeedScript = () => {
 if (Array.isArray(window.TRENDING_SONGS)) return Promise.resolve(true);
 if (Array.isArray(TRENDING_SEED) && TRENDING_SEED.length) {
  window.TRENDING_SONGS = TRENDING_SEED;
  return Promise.resolve(true);
 }
 if (state.trendingSeedLoading) return state.trendingSeedLoading;
 state.trendingSeedLoading = new Promise((resolve) => {
  const script = document.createElement("script");
  script.src = "trending-data.js";
  script.async = true;
  script.onload = () => resolve(Array.isArray(window.TRENDING_SONGS));
  script.onerror = () => {
   fetch("trending-data.js")
    .then((response) => (response.ok ? response.text() : ""))
    .then((text) => {
     const payload = parseTrendingSeedText(text);
     if (Array.isArray(payload)) {
      window.TRENDING_SONGS = payload;
      resolve(true);
      return;
     }
     resolve(false);
    })
    .catch(() => resolve(false));
  };
  document.head.appendChild(script);
 });
 return state.trendingSeedLoading;
};


const buildFallbackTopArtists = (songs, count = 100) => {
 const seen = new Set();
 const picks = [];
 songs.forEach((song) => {
   if (picks.length >= count) return;
   const artist = String(song.artist || "").trim();
   if (!artist || seen.has(artist)) return;
   seen.add(artist);
   picks.push(artist);
 });
 return picks;
};






const containsHanzi = (text) => /[\u4e00-\u9fff]/.test(text || "");


const escapeHtml = (value) =>
 String(value || "").replace(/[&<>"']/g, (char) => {
   switch (char) {
     case "&":
       return "&amp;";
     case "<":
       return "&lt;";
     case ">":
       return "&gt;";
     case "\"":
       return "&quot;";
     case "'":
       return "&#39;";
     default:
       return char;
   }
 });


const getArtistEnglish = (artist) => ARTIST_ENGLISH.get(artist) || "";


const buildArtistMarkup = (artist, options = {}) => {
 const value = String(artist || "").trim();
 const displayText = toDisplayText(value);
 const safeText = escapeHtml(displayText);
 const pinyin = getPinyinFor(value);
 const english = getArtistEnglish(artist);
 const englishMarkup = english
   ? `<span class="artist-english">(${escapeHtml(english)})</span>`
   : "";
 const plainClass = options.plainClass ? ` class="${options.plainClass}"` : "";


 if (!pinyin) {
   return `<span${plainClass}>${safeText}${englishMarkup}</span>`;
 }


 const stackClass = options.stackClass ? ` ${options.stackClass}` : "";
 const safePinyin = escapeHtml(pinyin);
 return `
   <span class="pinyin-stack${stackClass}">
     <span class="pinyin-stack-py">${safePinyin}</span>
     <span class="pinyin-stack-hz">${safeText}${englishMarkup}</span>
   </span>
 `;
};


const getNormalizedKey = (value) => toneStrip(String(value || ""));


const buildArtistLookup = (songs) => {
 const artistSet = new Set();
 const pinyinMap = new Map();
 const latinMap = new Map();


 songs.forEach((song) => {
   const artist = String(song.artist || "").trim();
   if (!artist) return;
   artistSet.add(artist);
 });


 artistSet.forEach((artist) => {
   const pinyin = getPinyinFor(artist);
   if (pinyin) {
     const key = getNormalizedKey(pinyin);
     if (key && !pinyinMap.has(key)) pinyinMap.set(key, artist);
   }
   const latinKey = getNormalizedKey(artist);
   if (latinKey && !latinMap.has(latinKey)) latinMap.set(latinKey, artist);
 });


 return { artistSet, pinyinMap, latinMap };
};


const buildTopArtists = (songs) => {
 const { artistSet, pinyinMap, latinMap } = buildArtistLookup(songs);
 const englishMap = new Map();
 ARTIST_ENGLISH.forEach((english, artist) => {
   if (!artistSet.has(artist)) return;
   englishMap.set(getNormalizedKey(english), artist);
 });


 const results = [];
 const used = new Set();


 TOP_ARTISTS.forEach(({ pinyin, english }) => {
   const pinyinKey = getNormalizedKey(pinyin);
   const englishKey = getNormalizedKey(english);
   let artist = pinyinMap.get(pinyinKey);
   if (!artist && englishKey) artist = latinMap.get(englishKey);
   if (!artist && englishKey) artist = englishMap.get(englishKey);
   if (!artist || used.has(artist)) return;
   used.add(artist);
   if (english && !getArtistEnglish(artist)) {
     ARTIST_ENGLISH.set(artist, english);
   }
   results.push(artist);
 });


 return results;
};


const buildTopSongsForArtists = (artists, songs) => {
 const topArtists = artists.slice(0, 20);
 const targetSet = new Set(topArtists);
 const songsByArtist = new Map();


 songs.forEach((song) => {
   if (!targetSet.has(song.artist)) return;
   if (!songsByArtist.has(song.artist)) songsByArtist.set(song.artist, []);
   songsByArtist.get(song.artist).push(song);
 });


 const picks = [];
 topArtists.forEach((artist) => {
   const list = songsByArtist.get(artist) || [];
   if (!list.length) return;
   list.slice(0, 5).forEach((song) => picks.push(song));
 });


 return picks;
};


const pickRandomSongs = (songs, count) => {
 const pool = Array.isArray(songs) ? [...songs] : [];
 const total = Math.min(count, pool.length);
 for (let i = pool.length - 1; i > 0; i -= 1) {
   const j = Math.floor(Math.random() * (i + 1));
   [pool[i], pool[j]] = [pool[j], pool[i]];
 }
 return pool.slice(0, total);
};


// browse trending songs
const TRENDING_LIST = [
 { title: "qi li xiang", artist: "jay chou" },
 { title: "tui hou", artist: "jay chou" },
 { title: "qing hua ci", artist: "jay chou" },
 { title: "huo yuan jia", artist: "jay chou" },
 { title: "qing tian", artist: "jay chou" },
 { title: "qian li zhi wai", artist: "jay chou" },
 { title: "ju hua tai", artist: "jay chou" },
 { title: "gao bai qi qiu", artist: "jay chou" },
 { title: "lan ting xu", artist: "jay chou" },
 { title: "shuo hao bu ku", artist: "jay chou" },
 { title: "mojito", artist: "jay chou" },
 { title: "wo de ge sheng li", artist: "qu wan ting" },
 { title: "ai ru chao shui", artist: "zhang xin zhe" },
 { title: "bi yi sheng zhi hou", artist: "faye wong" },
 { title: "mu bu zhuan jing", artist: "yitai wang" },
 { title: "na xie nian", artist: "hu xia" },
 { title: "shuo ai ni", artist: "jolin tsai" },
 { title: "yin xing de chi bang", artist: "angela chang" },
 { title: "ke xi bu shi ni", artist: "fish leong" },
 { title: "wu niang", artist: "jolin tsai" },
 { title: "bu yong qu cai", artist: "jony j" },
 { title: "relax", artist: "tizzy t" }
];

const TRENDING_SEED = [
  {
    "id": "周杰伦-七里香",
    "titleCn": "七里香",
    "artist": "周杰伦",
    "lines": [
      "窗外的麻雀在电线杆上多嘴",
      "你说这一句很有夏天的感觉",
      "手中的铅笔在纸上来来回回",
      "我用几行字形容你是我的谁",
      "秋刀鱼的滋味猫跟你都想了解",
      "初恋的香味就这样被我们寻回",
      "那温暖的阳光像刚摘的鲜艳草莓",
      "你说你舍不得吃掉这一种感觉",
      "雨下整夜我的爱溢出就像雨水",
      "院子落叶跟我的思念厚厚一叠",
      "几句是非也无法将我的热情冷却",
      "你出现在我诗的每一页",
      "雨下整夜我的爱溢出就像雨水",
      "窗台蝴蝶像诗里纷飞的美丽章节",
      "我接着写把永远爱你写进诗的结尾",
      "你是我唯一想要的了解",
      "那饱满的稻穗幸福了这个季节",
      "而你的脸颊像田里熟透的番茄",
      "你突然对我说七里香的名字很美",
      "我此刻却只想亲吻你倔强的嘴"
    ]
  },
  {
    "id": "周杰伦-退后",
    "titleCn": "退后",
    "artist": "周杰伦",
    "lines": [
      "天空灰的像哭过",
      "离开你以后",
      "并没有更自由",
      "酸酸的空气",
      "嗅出我们的距离",
      "一幕锥心的结局",
      "像呼吸般无法停息",
      "抽屉泛黄的日记",
      "榨干了回忆",
      "那笑容是夏季",
      "你我的过去",
      "被顺时针的忘记",
      "缺氧过后的爱情",
      "粗心的眼泪是多余",
      "我知道你我都没有错",
      "只是忘了怎么退后",
      "信誓旦旦给了承诺",
      "全被时间扑了空",
      "我知道我们都没有错",
      "只是放手会比较好过",
      "最美的爱情回忆里待续",
      "天空灰的像哭过",
      "离开你以后",
      "并没有更自由",
      "酸酸的空气",
      "嗅出我们的距离",
      "一幕锥心的结局",
      "像呼吸般无法停息",
      "抽屉泛黄的日记",
      "榨干了回忆",
      "那笑容是夏季",
      "你我的过去",
      "被顺时针的忘记",
      "缺氧过后的爱情",
      "粗心的眼泪是多余",
      "我知道你我都没有错",
      "只是忘了怎么退后",
      "信誓旦旦给了承诺",
      "全被时间扑了空",
      "我知道我们都没有错",
      "只是放手会比较好过",
      "最美的爱情回忆里待续",
      "我知道你我都没有错",
      "只是忘了怎么退后",
      "信誓旦旦给了承诺",
      "全被时间扑了空",
      "我知道我们都没有错",
      "只是放手会比较好过",
      "最美的爱情回忆里待续"
    ]
  },
  {
    "id": "龚玥-青花瓷",
    "titleCn": "青花瓷",
    "artist": "龚玥",
    "lines": [
      "素胚勾勒出青花笔锋浓转淡",
      "瓶身描绘的牡丹一如你初妆",
      "冉冉檀香透过窗心事我了然",
      "宣纸上走笔至此搁一半",
      "釉色渲染仕女图韵味被私藏",
      "而你嫣然的一笑如含苞待放",
      "你的美一缕飘散",
      "去到我去不了的地方",
      "天青色等烟雨 而我在等你",
      "炊烟袅袅升起 隔江千万里",
      "在瓶底书刻隶仿前朝的飘逸",
      "就当我为遇见你伏笔",
      "天青色等烟雨 而我在等你",
      "月色被打捞起 云开了结局",
      "如传世的青花瓷自顾自美丽",
      "你眼带笑意",
      "色白花青的锦鲤跃然于碗底",
      "临摹宋体落款时却惦记着你",
      "你隐藏在窑烧里千年的秘密",
      "极细腻犹如绣花针落地",
      "帘外芭蕉惹骤雨门环惹铜绿",
      "而我路过那江南小镇惹了你",
      "在泼墨山水画里",
      "你从墨色深处被隐去",
      "天青色等烟雨 而我在等你",
      "炊烟袅袅升起 隔江千万里",
      "在瓶底书刻隶仿前朝的飘逸",
      "就当我为遇见你伏笔",
      "天青色等烟雨　而我在等你",
      "月色被打捞起　云开了结局",
      "如传世的青花瓷自顾自美丽 你眼带笑意",
      "天青色等烟雨 而我在等你",
      "炊烟袅袅升起 隔江千万里",
      "在瓶底书刻隶仿前朝的飘逸",
      "就当我为遇见你伏笔",
      "天青色等烟雨 而我在等你",
      "月色被打捞起 云开了结局",
      "如传世的青花瓷自顾自美丽 你眼带笑意"
    ]
  },
  {
    "id": "周杰伦-霍元甲",
    "titleCn": "霍元甲",
    "artist": "周杰伦",
    "lines": [
      "喝 命有几回合擂台等着",
      "生死状赢了什么冷笑着",
      "天下谁的第一又如何",
      "止干戈我辈尚武德",
      "我的拳脚了得",
      "却奈何徒增虚名一个",
      "江湖难测谁是强者",
      "谁争一统武林的资格",
      "小城里岁月流过去",
      "清澈地涌起",
      "洗涤过的回忆",
      "我记得你",
      "骄傲地活下去",
      "霍霍 霍霍 霍霍霍霍",
      "霍家拳的套路招式灵活",
      "活活 活活 活活活活",
      "活着生命就该完整地过",
      "过过 过过 过过过过",
      "过错软弱从来不属于我",
      "我我 我我 我我我我",
      "我们精武出手无人能躲",
      "喝 命有几回合擂台等着",
      "生死状赢了什么冷笑着",
      "天下谁的第一又如何",
      "止干戈我辈尚武德",
      "我的拳脚了得",
      "却奈何徒增虚名一个",
      "江湖难测谁是强者",
      "谁争一统武林的资格",
      "小城里岁月流过去",
      "清澈地涌起",
      "洗涤过的回忆",
      "我记得你",
      "骄傲地活下去",
      "霍霍 霍霍 霍霍霍霍",
      "霍家拳的套路招式灵活",
      "活活 活活 活活活活",
      "活着生命就该完整地过",
      "过过 过过 过过过过",
      "过错软弱从来不属于我",
      "我我 我我 我我我我",
      "我们精武出手无人能躲",
      "霍霍 霍霍 霍霍霍霍",
      "霍家拳的套路招式灵活",
      "活活 活活 活活活活",
      "活着生命就该完整地过",
      "过过 过过 过过过过",
      "过错软弱从来不属于我",
      "我我 我我 我我我我",
      "我们精武出手无人能躲",
      "霍霍 霍霍 霍霍霍霍",
      "霍家拳的套路招式灵活",
      "活活 活活 活活活活",
      "活着生命就该完整地过",
      "过过 过过 过过过过",
      "过错软弱从来不属于我",
      "我我 我我 我我我我",
      "我们精武出手无人能躲"
    ]
  },
  {
    "id": "周杰伦-晴天",
    "titleCn": "晴天",
    "artist": "周杰伦",
    "lines": [
      "故事的小黄花从出生那年就飘着",
      "童年的荡秋千随记忆一直晃到现在",
      "吹着前奏望着天空我想起花瓣试着掉落",
      "为你翘课的那一天花落的那一天",
      "教室的那一间我怎么看不见",
      "消失的下雨天我好想再淋一遍",
      "没想到失去的勇气我还留着",
      "好想再问一遍你会等待还是离开",
      "刮风这天我试过握着你手",
      "但偏偏雨渐渐大到我看你不见",
      "还要多久我才能在你身边",
      "等待放晴的那天也许我会比较好一点",
      "从前从前有个人爱你很久",
      "但偏偏风渐渐把距离吹得好远",
      "好不容易又能再多爱一天",
      "但故事的最后你好像还是说了拜拜",
      "刮风这天我试过握着你手",
      "但偏偏雨渐渐大到我看你不见",
      "从前从前有个人爱你很久",
      "但偏偏雨渐渐把距离吹得好远",
      "好不容易又能再多爱一天",
      "但故事的最后你好像还是说了拜"
    ]
  },
  {
    "id": "费玉清-千里之外",
    "titleCn": "千里之外",
    "artist": "费玉清",
    "lines": [
      "屋檐如悬崖",
      "风铃如沧海",
      "我等燕归来",
      "时间被安排",
      "演一场意外",
      "你悄然走开",
      "故事在城外",
      "浓雾散不开",
      "看不清对白",
      "你听不出来",
      "风声不存在",
      "是我在感慨",
      "梦醒来",
      "是谁在窗台",
      "把结局打开",
      "那薄如蝉翼的未来",
      "经不起谁来拆",
      "我送你离开",
      "千里之外",
      "你无声黑白",
      "沉默年代",
      "或许不该",
      "太遥远的相爱",
      "我送你离开",
      "天涯之外",
      "你是否还在",
      "琴声何来",
      "生死难猜",
      "用一生去等待",
      "一身琉璃白",
      "透明着尘埃",
      "你无瑕的爱",
      "你从雨中来",
      "诗化了悲哀",
      "我淋湿现在",
      "芙蓉水面采",
      "船行影犹在",
      "你却不回来",
      "被岁月覆盖",
      "你说的花开",
      "过去成空白",
      "梦醒来",
      "是谁在窗台",
      "把结局打开",
      "那薄如蝉翼的未来",
      "经不起谁来拆",
      "我送你离开",
      "千里之外",
      "你无声黑白",
      "沉默年代",
      "或许不该",
      "太遥远的相爱",
      "我送你离开",
      "天涯之外",
      "你是否还在",
      "琴声何来",
      "生死难猜",
      "用一生",
      "我送你离开",
      "千里之外",
      "你无声黑白",
      "沉默年代",
      "或许不该",
      "太遥远的相爱",
      "我送你离开",
      "天涯之外",
      "你是否还在",
      "琴声何来",
      "生死难猜",
      "用一生去等待"
    ]
  },
  {
    "id": "童丽-菊花台",
    "titleCn": "菊花台",
    "artist": "童丽",
    "lines": [
      "你的泪光",
      "柔弱中带伤 惨白的月弯弯",
      "勾住过往",
      "夜太漫长 凝结成了霜",
      "是谁在阁楼上冰冷地绝望",
      "雨轻轻弹",
      "朱红色的窗",
      "我一生在纸上被风吹乱",
      "梦在远方",
      "化成一缕纱",
      "随风飘散 你的模样",
      "菊花残 满地霜",
      "你的笑容已泛黄 花落人断肠",
      "我心事静静淌",
      "北风乱",
      "夜未央 你的影子剪不断",
      "徒留我孤单在湖面 成双",
      "花已向晚",
      "飘落了灿烂 凋谢的世道上",
      "命运不堪",
      "愁莫渡江 秋心拆两半",
      "怕你上不了岸",
      "一辈子摇晃 谁的江山",
      "马蹄声狂乱",
      "我一身的戎装 呼啸沧桑",
      "天微微亮",
      "你轻声地叹 一夜惆怅如此委婉",
      "菊花残 满地霜",
      "你的笑容已泛黄 花落人断肠",
      "我心事静静躺",
      "北风乱",
      "夜未央 你的影子剪不断",
      "徒留我孤单在湖面 成双",
      "菊花残 满地霜",
      "你的笑容已泛黄 花落人断肠",
      "我心事静静躺",
      "北风乱",
      "夜未央 你的影子剪不断",
      "徒留我孤单在湖面 成双"
    ]
  },
  {
    "id": "周杰伦-告白气球",
    "titleCn": "告白气球",
    "artist": "周杰伦",
    "lines": [
      "塞纳河畔  左岸的咖啡",
      "我手一杯  品尝你的美",
      "留下唇印的嘴",
      "花店玫瑰  名字写错谁",
      "告白气球  风吹到对街",
      "微笑在天上飞",
      "你说你有点难追  想让我知难而退",
      "礼物不需挑最贵  只要香榭的落叶",
      "喔～营造浪漫的约会  不害怕搞砸一切",
      "拥有你就拥有  全世界",
      "亲爱的  爱上你  从那天起",
      "甜蜜的很轻易",
      "亲爱的  别任性  你的眼睛",
      "在说我愿意",
      "塞纳河畔  左岸的咖啡",
      "我手一杯  品尝你的美",
      "留下唇印的嘴",
      "花店玫瑰  名字写错谁",
      "告白气球  风吹到对街",
      "微笑在天上飞",
      "你说你有点难追  想让我知难而退",
      "礼物不需挑最贵  只要香榭的落叶",
      "喔～营造浪漫的约会  不害怕搞砸一切",
      "拥有你就拥有  全世界",
      "亲爱的  爱上你  从那天起",
      "甜蜜的很轻易",
      "亲爱的  别任性  你的眼睛",
      "在说我愿意",
      "亲爱的  爱上你  恋爱日记",
      "飘香水的回忆",
      "一整瓶  的梦境  全都有你",
      "搅拌在一起",
      "亲爱的别任性  你的眼睛",
      "在说我愿意"
    ]
  },
  {
    "id": "周杰伦-兰亭序",
    "titleCn": "兰亭序",
    "artist": "周杰伦",
    "lines": [
      "兰亭临帖 行书如行云流水",
      "月下门推 心细如你脚步碎",
      "忙不迭 千年碑易拓 却难拓你的美",
      "真迹绝 真心能给谁",
      "牧笛横吹 黄酒小菜有几碟",
      "夕阳余晖 如你的羞怯似醉",
      "摹本易写 而墨香不退与你共留余味",
      "一行朱砂 到底圈了谁",
      "无关风月 我题序等你回",
      "悬笔一绝 那岸边浪千叠",
      "情字何解 怎落笔都不对",
      "而我独缺 你一生的了解",
      "弹指岁月 倾城顷刻间烟灭",
      "青石板街 回眸一笑你婉约",
      "恨了没 你摇头轻叹 谁让你蹙着眉",
      "而深闺 徒留胭脂味",
      "人雁南飞 转身一瞥你噙泪",
      "掬一把月 手揽回忆怎么睡",
      "又怎么会 心事密缝绣花鞋针针怨对",
      "若花怨蝶 你会怨着谁",
      "无关风月 我题序等你回",
      "悬笔一绝 那岸边浪千叠",
      "情字何解 怎落笔都不对",
      "而我独缺 你一生的了解",
      "无关风月 我题序等你回",
      "手书无愧 无惧人间是非",
      "雨打蕉叶 又潇潇了几夜",
      "我等春雷 来提醒你爱谁"
    ]
  },
  {
    "id": "周杰伦-说好不哭",
    "titleCn": "说好不哭",
    "artist": "周杰伦",
    "lines": [
      "没有了联络",
      "后来的生活",
      "我都是听别人说",
      "说你怎么了 说你怎么过",
      "放不下的人是我",
      "人多的时候 就待在角落",
      "就怕别人问起我",
      "你们怎么了 你低着头",
      "护着我 连抱怨都没有",
      "电话开始躲 从不对我说",
      "不习惯一个人生活",
      "离开我以后 要我好好过",
      "怕打扰想自由的我",
      "都这个时候 你还在意着",
      "别人是怎么怎么看我的",
      "拼命解释着 不是我的错",
      "是你要走",
      "眼看着你难过",
      "挽留的话却没有说",
      "你会微笑放手",
      "说好不哭让我走",
      "电话开始躲 从不对我说",
      "不习惯一个人生活",
      "离开我以后 要我好好过",
      "怕打扰想自由的我",
      "都这个时候 你还在意着",
      "别人是怎么怎么看我的",
      "拼命解释着 不是我的错",
      "是你要走",
      "眼看着你难过",
      "挽留的话却没有说",
      "你会微笑放手",
      "说好不哭让我走",
      "你什么都没有",
      "却还为我的梦加油",
      "心疼过了多久",
      "还在找理由等我"
    ]
  },
  {
    "id": "周杰伦-mojito",
    "titleCn": "mojito",
    "artist": "周杰伦",
    "lines": [
      "麻烦给我的爱人来一杯mojito",
      "我喜欢阅读她微醺时的眼眸",
      "而我的咖啡",
      "糖不用太多",
      "这世界已经因为她甜得过头",
      "没有跟她笑容一样浓郁的雪茄",
      "就别浪费时间介绍收起来吧",
      "拱廊的壁画",
      "旧城的涂鸦",
      "所有色彩都因为她说不出话",
      "这爱不落幕",
      "忘了心事的国度",
      "你所在之处",
      "孤单都被征服",
      "铁铸的招牌",
      "错落着就像",
      "一封封城市",
      "献给天空的情书",
      "当街灯亮起 Havana漫步",
      "这是世上最美丽的那双人舞",
      "缤纷的老爷车跟着棕榈摇曳",
      "载着海风私奔漫无目的",
      "古董书摊漫着时光香气",
      "我想上辈子是不是就遇过你",
      "喧嚣的海报躺在",
      "慵懒的阁楼阳台",
      "而你是文学家笔下的那一片海",
      "麻烦给我的爱人来一杯 Mojito",
      "我喜欢阅读她微醺时的眼眸",
      "而我的咖啡",
      "糖不用太多",
      "这世界已经因为她甜得过头",
      "这爱不落幕",
      "忘了心事的国度",
      "你所在之处",
      "孤单都被征服",
      "铁铸的招牌",
      "错落着就像",
      "一封封城市",
      "献给天空的情书",
      "当街灯亮起 Havana漫步",
      "这是世上最美丽的那双人舞",
      "铁铸的招牌",
      "错落着就像",
      "一封封城市",
      "献给天空的情书",
      "当街灯亮起 Havana漫步",
      "这是世上最美丽的那双人舞"
    ]
  },
  {
    "id": "曲婉婷-我的歌声里",
    "titleCn": "我的歌声里",
    "artist": "曲婉婷",
    "lines": [
      "没有一点点防备",
      "也没有一丝顾虑",
      "你就这样出现在我的世界里",
      "带给我惊喜 情不自已",
      "可是你偏又这样",
      "在我不知不觉中 悄悄的消失",
      "从我的世界里 没有音讯",
      "剩下的只是回忆",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里",
      "我的歌声里",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里",
      "我的歌声里",
      "还记得我们曾经",
      "肩并肩一起走过 那段繁华巷口",
      "尽管你我是陌生人 是过路人",
      "但彼此还是感觉到了对方的",
      "一个眼神 一个心跳",
      "一种意想不到的快乐",
      "好像是一场梦境 命中注定",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里 我的歌声里",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里 我的歌声里",
      "世界之大为何我们相遇",
      "难道是缘分 难道是天意",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里 我的歌声里",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里 我的歌声里",
      "你存在 我深深的脑海里",
      "我的梦里 我的心里 我的歌声里"
    ]
  },
  {
    "id": "张信哲-爱如潮水",
    "titleCn": "爱如潮水",
    "artist": "张信哲",
    "lines": [
      "不问你为何流眼泪",
      "不在乎你心里还有谁",
      "且让我给你安慰",
      "不论结局是喜是悲",
      "走过千山万水",
      "在我心里你永远是那么美",
      "既然爱了就不后悔",
      "再多的苦我也愿意背",
      "我的爱如潮水",
      "爱如潮水将我向你推",
      "紧紧跟随",
      "爱如潮水它将你我包围",
      "我再也不愿见你在深夜里买醉",
      "不愿别的男人见识你的妩媚",
      "你该知道这样会让我心碎",
      "答应我你从此不在深夜里徘徊",
      "不要轻易尝试放纵的滋味",
      "你可知道这样会让我心碎",
      "既然爱了就无怨无悔",
      "再多的苦我也愿意背",
      "我的爱如潮水",
      "爱如潮水将我向你推",
      "紧紧跟随",
      "爱如潮水它将你我包围",
      "我再也不愿见你在深夜里买醉",
      "不愿别的男人见识你的妩媚",
      "你该知道这样会让我心碎",
      "答应我你从此不在深夜里徘徊",
      "不要轻易尝试放纵的滋味",
      "你可知道这样会让我心碎",
      "我再也不愿见你在深夜里买醉",
      "不愿别的男人见识你的妩媚",
      "你该知道这样会让我心碎",
      "答应我你从此不在深夜里徘徊",
      "不要轻易尝试放纵的滋味",
      "你可知道这样会让我心碎"
    ]
  },
  {
    "id": "王菲-哔一声之后",
    "titleCn": "哔一声之后",
    "artist": "王菲",
    "lines": [
      "留话",
      "留话",
      "请在长音之后叹气",
      "留话",
      "请留话",
      "请在我说完后哭泣",
      "我不在这里",
      "我不在哪里",
      "请在哔一声之后留下自己的秘密",
      "请在哔一声之后对话筒沾沾自喜",
      "请在哔一声之后对空气唉声叹气",
      "我不在这里",
      "我人在哪里",
      "我想到哪里",
      "请在哔一声之后留下有趣的话题",
      "请在哔一声之后分担感情的问题",
      "请在哔一声之后某某名字别提",
      "你要找的人不在",
      "不想给任何人寻觅",
      "你现在要找的人正在娱乐着自己",
      "你现在要找的人不需要姊妹兄弟",
      "你现在要找的人自己同样在寻觅"
    ]
  },
  {
    "id": "王以太-目不转睛",
    "titleCn": "目不转睛",
    "artist": "王以太",
    "lines": [
      "我正在看着你看着你目不转睛",
      "你丢的爱正在看你等待你认领",
      "请别再看手机看手机装不在意",
      "噢你的余光飘向心的去向 飘向你的",
      "我看你我知道你已经注意到",
      "你的位置正在向我正面这边故意靠",
      "shit 翘起二郎腿想让我仔细瞧",
      "承认脑海中的想法已经开始没了道德",
      "我感叹这机缘巧合",
      "好想跟你搭讪说句今天好热",
      "又害怕就陷入沼泽",
      "特别想告诉你我唱饶舌",
      "你会说 rapper特别吸引我",
      "能想象你在舞台上特别吸引我",
      "把我当成个知己我眼中的苹果",
      "马上开始跟我分享你成长的经过",
      "你说你也在美国留学住在洛杉矶yea",
      "喜欢地方跟我一样dog town venice beach yea",
      "我说我们对这世界有过相同体验",
      "快来跟我一起享受一年四个季节",
      "我正在看着你看着你目不转睛",
      "你丢的爱正在看你等待你认领",
      "请别再看手机看手机装不在意",
      "噢你的余光飘向心的去向 飘向你的",
      "看看时间坐下才过三分钟",
      "烟在指尖没熄灭但燃很多",
      "突然发现烟灰变成尖的一定是十米外的你开始对我想念了",
      "baby baby想把你搂紧怀里",
      "把你心里的喜怒哀乐都代替",
      "别对我产生怀疑",
      "别断定我出自流氓班底",
      "就让我轻轻亲吻你的脸颊",
      "让我的眼睛观察你的变化yea yea",
      "注意我善意的奸诈",
      "怎么还没收到我传递的摩斯编码",
      "你起身我心跳就像地震",
      "已经开始想象你独特的体温",
      "你看着我转身打开落地门",
      "留我在原地 一脸疑问 yea 一脸疑问 yea~",
      "（baby我在看着你 我在看着你）",
      "我正在看着你看着你目不转睛 你丢的 你丢的 丢的"
    ]
  },
  {
    "id": "胡夏-那些年",
    "titleCn": "那些年",
    "artist": "胡夏",
    "lines": [
      "又回到最初的起点",
      "记忆中你青涩的脸",
      "我们终于来到了这一天",
      "桌垫下的老照片",
      "无数回忆连结",
      "今天男孩要赴女孩最后的约",
      "又回到最初的起点",
      "呆呆地站在镜子前",
      "笨拙系上红色领带的结",
      "将头发梳成大人模样",
      "穿上一身帅气西装",
      "等会儿见你一定比想像美",
      "好想再回到那些年的时光",
      "回到教室座位前后",
      "故意讨你温柔的骂",
      "黑板上排列组合",
      "你舍得解开吗",
      "谁与谁坐他又爱着她",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想拥抱你",
      "拥抱错过的勇气",
      "曾经想征服全世界",
      "到最后回首才发现",
      "这世界滴滴点点",
      "全部都是你",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想告诉你",
      "告诉你我没有忘记",
      "那天晚上满天星星",
      "平行时空下的约定",
      "再一次相遇",
      "我会紧紧抱着你",
      "紧紧抱着你",
      "又回到最初的起点",
      "呆呆地站在镜子前",
      "笨拙系上红色领带的结",
      "将头发梳成大人模样",
      "穿上一身帅气西装",
      "等会儿见你一定比想像美",
      "好想再回到那些年的时光",
      "回到教室座位前后",
      "故意讨你温柔的骂",
      "黑板上排列组合",
      "你舍得解开吗",
      "谁与谁坐他又爱着她",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想拥抱你",
      "拥抱错过的勇气",
      "曾经想征服全世界",
      "到最后回首才发现",
      "这世界滴滴点点",
      "全部都是你",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想告诉你",
      "告诉你我没有忘记",
      "那天晚上满天星星",
      "平行时空下的约定",
      "再一次相遇",
      "我会紧紧抱着你",
      "紧紧抱着你",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想拥抱你",
      "拥抱错过的勇气",
      "曾经想征服全世界",
      "到最后回首才发现",
      "这世界滴滴点点",
      "全部都是你",
      "那些年错过的大雨",
      "那些年错过的爱情",
      "好想告诉你",
      "告诉你我没有忘记",
      "那天晚上满天星星",
      "平行时空下的约定",
      "再一次相遇",
      "我会紧紧抱着你",
      "紧紧抱着你"
    ]
  },
  {
    "id": "蔡依林-说爱你",
    "titleCn": "说爱你",
    "artist": "蔡依林",
    "lines": [
      "（美国电影《空中拜金女》中文版主题曲）",
      "我的世界 变得奇妙更难以言喻",
      "还以为 是从天而降的梦境",
      "直到确定 手的温度来自你心里",
      "这一刻 我终于勇敢说爱你",
      "一开始 我只顾着看你",
      "装做不经意 心却飘过去",
      "还窃喜 你没发现我 躲在角落",
      "忙着快乐忙着感动",
      "从彼此陌生到熟 会是我们从没想过",
      "真爱到现在 不敢期待",
      "要证明自己 曾被你想起 Really",
      "我胡思乱想 就从今天起 I wish",
      "像一个陷阱 却从未犹豫 相信",
      "你真的愿意 就请给我惊喜",
      "关于爱情 过去没有异想的结局",
      "那天起 却颠覆了自己逻辑",
      "我的怀疑 所有答案因你而明白",
      "转啊转 就真的遇见Mr.Right",
      "一开始 我只顾着看你",
      "装做不经意 心却飘过去",
      "还窃喜 你没发现我 躲在角落",
      "忙着快乐忙着感动",
      "从彼此陌生到熟 会是我们从没想过",
      "真爱到现在 不敢期待",
      "要证明自己 曾被你想起 Really",
      "我胡思乱想 就从今天起 I wish",
      "像一个陷阱 却从未犹豫 相信",
      "你真的愿意 就请给我惊喜",
      "关于爱情 过去没有异想的结局",
      "那天起 却颠覆了自己逻辑",
      "我的怀疑 所有答案因你而明白",
      "转啊转 就真的遇见Mr.Right",
      "我的世界 变得奇妙更难以言喻",
      "还以为 是从天而降的梦境",
      "直到确定 手的温度来自你心里",
      "这一刻 也终于勇敢说爱你"
    ]
  },
  {
    "id": "刘紫玲-隐形的翅膀",
    "titleCn": "隐形的翅膀",
    "artist": "刘紫玲",
    "lines": [
      "隐形的翅膀",
      "每一次都在徘徊孤单中坚强",
      "每一次就算很受伤也不闪泪光",
      "我知道我一直有双隐形的翅膀",
      "带我飞飞过绝望",
      "不去想他们拥有美丽的太阳",
      "我看见每天的夕阳也会有变化",
      "我知道我一直有双隐形的翅膀",
      "带我飞给我希望",
      "我终於看到所有梦想都开花",
      "追逐的年轻歌声多嘹亮",
      "我终於翱翔用心凝望不害怕",
      "哪里会有风就飞多远吧",
      "不去想他们拥有美丽的太阳",
      "我看见每天的夕阳也会有变化",
      "我知道我一直有双隐形的翅膀",
      "带我飞给我希望",
      "我终於看到所有梦想都开花",
      "追逐的年轻歌声多嘹亮",
      "我终於翱翔用心凝望不害怕",
      "哪里会有风就飞多远吧",
      "隐形的翅膀让梦恒久比天长",
      "留一个愿望让自己想像"
    ]
  },
  {
    "id": "雨天-可惜不是你",
    "titleCn": "可惜不是你",
    "artist": "雨天",
    "lines": [
      "这一刻 突然觉得好熟悉",
      "像昨天 今天同时在放映",
      "我这句语气 原来好像你",
      "不就是我们爱过的证据",
      "差一点 骗了自己骗了你",
      "爱与被爱不一定成正比",
      "我知道被疼是一种运气",
      "但我无法完全交出自己",
      "努力为你改变",
      "却变不了 预留的伏线",
      "以为在你身边 那也算永远",
      "仿佛还是昨天",
      "可是昨天 已非常遥远",
      "但闭上双眼 我还看得见",
      "可惜不是你 陪我到最后",
      "曾一起走却走失那路口",
      "感谢那时你 牵过我的手",
      "还能感受那温柔",
      "那一段 我们曾心贴着心",
      "我想我更有权力关心你",
      "可能你 已走进别人风景",
      "多希望 也有 星光的投影",
      "努力为你改变",
      "却变不了 预留的伏线",
      "以为在你身边 那也算永远",
      "仿佛还是昨天",
      "可是昨天 已非常遥远",
      "但闭上双眼 我还看得见",
      "可惜不是你 陪我到最后",
      "曾一起走却走失那路口",
      "感谢那时你 牵过我的手",
      "还能感受那温柔",
      "可惜不是你 陪我到最后",
      "曾一起走却走失那路口",
      "感谢那时你 牵过我的手",
      "还能感受那温柔",
      "感谢那时你 牵过我的手",
      "还能温暖我胸口"
    ]
  },
  {
    "id": "蔡依林-舞娘",
    "titleCn": "舞娘",
    "artist": "蔡依林",
    "lines": [
      "月光 放肆在染色的窗边",
      "尘烟 魔幻所有视觉",
      "再一杯 那古老神秘恒河水",
      "我镶在额头的猫眼 揭开了庆典",
      "为爱囚禁数千年的关节",
      "正诉说遗忘的爱恋",
      "听所有喜悲系在我的腰间",
      "让那些画面再出现 再回到从前",
      "旋转 跳跃 我闭着眼",
      "尘嚣看不见 你沉醉了没",
      "白雪 夏夜 我不停歇",
      "模糊了年岁",
      "时光的沙漏被我踩碎",
      "故事 刻划在旋转的指间",
      "是谁 在痴痴地追随",
      "这一夜 那破旧皇宫的台阶",
      "我忘情抖落的汗水 点亮了庆典",
      "一层一层把我紧紧包围",
      "我要让世界忘了睡",
      "你的心事倒影在我的眉间",
      "放弃的快乐都实现 难过都摧毁",
      "旋转 跳跃 我闭着眼",
      "尘嚣看不见 你沉醉了没",
      "白雪 夏夜 我不停歇",
      "模糊了年岁",
      "时光的沙漏被我踩碎",
      "被我踩碎",
      "被我踩碎",
      "被我踩碎",
      "舞娘的喜悲没人看见",
      "(旋转 旋转 旋转)",
      "(旋转 旋转 旋转)",
      "舞娘的喜悲没人看见",
      "所有喜悲写在我的眼前",
      "让那些画面再出现 回到从前",
      "舞娘的喜悲没人看见",
      "旋转 跳跃 我闭着眼",
      "尘嚣看不见 你沉醉了没",
      "白雪 夏夜 我不停歇",
      "模糊了年岁",
      "时光的沙漏被我踩碎",
      "旋转 跳跃 我闭着眼",
      "尘嚣看不见 你沉醉了没",
      "白雪 夏夜 我不停歇",
      "模糊了年岁",
      "舞娘的喜悲没人看见"
    ]
  },
  {
    "id": "Jony J-不用去猜",
    "titleCn": "不用去猜",
    "artist": "Jony J",
    "lines": [
      "灯不会在任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚",
      "要怎么组未来的拼图",
      "不会为了限量款排队",
      "我都是天亮了才睡",
      "时间比LV还贵",
      "人生总苦短又怎么能白费",
      "没兴趣在乎我在别人眼中的定位",
      "普通或另类 讨厌或敬佩",
      "不需要多余的应对",
      "只想跟懂我的说一声幸会",
      "因为 别的都不屑",
      "快乐是自己的没人可以借",
      "忘记了恨谁 有谁忘了谢",
      "偶尔在情绪会泛滥的夜",
      "没有人会帮你把你变得更好",
      "错过只能怪你没有趁早",
      "每天都要保持前进",
      "我势必要有强劲的实力",
      "再跟全新的自己问好",
      "我知道灯 不会在任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚",
      "哪里是归宿",
      "要怎么组未来的拼图",
      "先走好每一步",
      "昨天已经过去明天还没来",
      "今天的一切就算突然我也不奇怪",
      "我不再预测未来因为总在意料外",
      "该在的都会在",
      "不管这世界变得多么快",
      "从没想过买个彩票可以让我中奖",
      "也不需要不实在的面子",
      "我也早就不跟别人谈论什么梦想",
      "悄悄把梦想的都变成了现实",
      "不管我是试试看",
      "还是扑了空",
      "直接做到而不是挂在嘴边",
      "是个穷光蛋",
      "还是大富翁",
      "我都尽力的过好我的每天",
      "因为灯 不会在 任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚 哪里是归宿",
      "要怎么组未来的拼图",
      "先走好每一步",
      "我知道 灯 不会在 任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚 哪里是归宿",
      "要怎么组未来的拼图",
      "先走好每一步",
      "不用去猜 不用去猜",
      "还没有发生的不用去猜",
      "不用去猜 不用去猜",
      "明天是什么样不用去猜",
      "不用去猜 不用去猜",
      "该来的总会来不用去猜",
      "不用去猜 不用去猜",
      "不用去猜 不用去猜",
      "不浪费时间去猜测我未来",
      "会碰到的麻烦或惊喜",
      "虽然也常会有问号跟感叹号",
      "出现但不让它留在我心里",
      "曾经我为了去武装我自己",
      "很快就学会了冷漠和脏话",
      "现在我不想再装",
      "我只想更爽快想悠然的活在这当下",
      "时间又不会为我赖着不走",
      "干嘛停下来为了选择头疼",
      "我的新目标就在下个路口",
      "现在要做的就是加点油门",
      "当我穿过拥挤的人群",
      "穿过低谷时被冲洗的人情",
      "感谢所有为我亮起的灯",
      "在我丧气的时候",
      "总是仗义的过来按我门铃",
      "因为灯 不会在 任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚 哪里是归宿",
      "要怎么组未来的拼图",
      "先走好每一步",
      "我知道 灯 不会在 任何时候为我开",
      "是好是坏 该不该",
      "还没来的不想猜",
      "有谁能真的看得清楚 哪里是归宿",
      "要怎么组未来的拼图",
      "先走好每一步"
    ]
  },
  {
    "id": "Tizzy T-RELAX",
    "titleCn": "RELAX",
    "artist": "Tizzy T",
    "lines": [
      "If you wanna chill",
      "Turn it on right now",
      "If you wanna chill",
      "Turn it on right now",
      "Everything gonna be alright",
      "Baby I will be by your side",
      "Never let you lose your mind",
      "Relax Relax",
      "阳光照在她的笑容给我做早餐",
      "稍后去兜风穿少一点去海滩",
      "上周才收工银行账户又翻了一翻",
      "天赋异禀的生活一不小心成习惯",
      "隔夜的香槟我拿来漱口",
      "哥特别擅长虚度光阴这不需要助手",
      "我的球鞋我的项链我的香水我的Rolex",
      "但钱乃身外之物我只想给你Relax",
      "我的兄弟早准备好的party等我去玩",
      "Tizzy今天穿的帅气冲天想不浪都特别难",
      "回想过去看现在我想要的多么简单",
      "All my ladies All my homies by my side",
      "I say relax 蔚蓝色的天空",
      "脱掉上衣在海边吃甜筒",
      "那个女孩她害羞的脸红",
      "找个相机记下这些面孔",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now",
      "我醒在下午三点半十八条微信消息",
      "搭配T恤牛仔裤通常会变得挑剔",
      "脖子上的项链 脚底下的乔一",
      "跟YJ对个暗号 感觉像黑帮交易",
      "我想要放松的时间 放个放松的假",
      "来点放松的音乐 去个放松的bar",
      "喝点放松的酒 你想要放松的话",
      "with my squad 你说你还有什么放心不下",
      "我才不在意是否是星期天",
      "I'm 25 每天依旧保持新鲜",
      "快摘掉你的口罩",
      "来对她吹个口哨",
      "大声念你的口号",
      "让所有人都听得见",
      "想让你放松",
      "听到你的呼吸",
      "这不算love song",
      "也想引起你的注意",
      "不需要闹钟",
      "自然醒的好天气",
      "这美妙旋律",
      "因你变好甜蜜",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now",
      "我说yj麻烦顺便帮我倒杯伏特加",
      "喝完这杯明天泳池派对你想办法",
      "啊？我喝的太大都要忘记自己在哪",
      "没关系那些细节问题可以交给豆芽",
      "看这里多么chill",
      "玩都玩不够",
      "把那些烦恼通通给我都抛到脑后",
      "Whiskey 加点冰",
      "你喝的有点晕",
      "现在我只想循环这首经典给你听",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now",
      "If you wanna chill",
      "Turn it on right now",
      "And we wanna high and sing a song for love",
      "If you wanna chill",
      "Turn it on right now",
      "Turn it on right now"
    ]
  }
];

const LYRICS_OVERRIDES = new Map([
 [
  "周杰伦-七里香",
  (TRENDING_SEED.find((song) => song.id === "周杰伦-七里香")?.lines) || []
 ],
 [
  "周杰伦-晴天",
  (TRENDING_SEED.find((song) => song.id === "周杰伦-晴天")?.lines) || []
 ]
]);

const applyLyricOverrides = (songs) => {
 if (!Array.isArray(songs)) return;
 songs.forEach((song) => {
  const override = LYRICS_OVERRIDES.get(song.id);
  if (override && override.length) {
   song.lines = override
    .map((line) => ({
     hanzi: String(line?.hanzi ?? line ?? ""),
     pinyin: "",
     english: ""
    }))
    .filter((line) => line.hanzi.trim());
  }
 });
};

const FAYE_WONG_TITLES_PINYIN = [
 "hong dou",
 "ru yuan",
 "wo yuan yi",
 "yan yuan",
 "qi shi ni bu dong wo de xin",
 "ai yu tong",
 "chang you",
 "li xiang qing ren",
 "dang shi de yue liang",
 "chu lian",
 "bei feng po",
 "zhuan shen",
 "ren jian",
 "wei ai shou hou",
 "xin dong",
 "feng kuang de guo cheng",
 "you suan shi qing ge",
 "mei li de shen hua",
 "qing fei de yi",
 "sui yue",
 "qing kong",
 "zai jian er shi",
 "ying huo chong",
 "mi mi",
 "liang jing jing",
 "ye ban ge sheng",
 "mei you ai",
 "duan chang ren",
 "ai yu chou",
 "hei yi sheng zhi hou",
 "bi yi sheng zhi hou"
];

const FAYE_WONG_ARTIST = "王菲";

const normalizePinyinTitle = (value) =>
 toneStrip(String(value || ""))
   .replace(/\s+/g, " ")
   .trim();

const getSongPinyinKey = (song) => {
 const title = song?.titleCn || song?.title || "";
 const pinyin = song?.titlePy || toPinyin(title);
 return normalizePinyinTitle(pinyin);
};

const getSongKeyCandidates = (song) => {
 const titleCn = String(song?.titleCn || song?.title || "");
 const titlePy = String(song?.titlePy || "");
 const titleEn = String(song?.titleEn || "");
 const candidates = new Set();
 [titleCn, titlePy, titleEn].forEach((value) => {
   const key = normalizePinyinTitle(value);
   if (key) candidates.add(key);
 });
 const pinyinKey = getSongPinyinKey(song);
 if (pinyinKey) candidates.add(pinyinKey);
 return candidates;
};

const getArtistKeyCandidates = (artist) => {
 const raw = String(artist || "");
 const pinyin = getPinyinFor(raw) || toPinyin(raw);
 const candidates = new Set();
 [raw, pinyin].forEach((value) => {
   const key = normalizePinyinTitle(value);
   if (key) candidates.add(key);
 });
 return candidates;
};

const buildTrendingSongs = (songs) => {
 const picks = [];
 const seenTitles = new Set();
 const byTitle = new Map();
 const jayChouKey = normalizePinyinTitle("jay chou");
 songs.forEach((song) => {
   const keys = getSongKeyCandidates(song);
   if (!keys.size) return;
   keys.forEach((key) => {
     if (!byTitle.has(key)) byTitle.set(key, []);
     byTitle.get(key).push(song);
   });
 });

 TRENDING_LIST.forEach(({ title, artist }) => {
   const titleKey = normalizePinyinTitle(title);
   if (!titleKey || seenTitles.has(titleKey)) return;
   const candidates = byTitle.get(titleKey) || [];
   if (!candidates.length) return;
   const artistKey = normalizePinyinTitle(artist);
   const match =
     candidates.find((song) => getArtistKeyCandidates(song.artist).has(artistKey)) ||
     candidates[0];
   if (!match) return;
   picks.push(match);
   seenTitles.add(titleKey);
 });

 picks.slice(0, 8).forEach((song) => {
   song.artist = "周杰伦";
 });

 return picks;
};

const buildSearchKey = (song) => {
 const titleCn = song.titleCn || "";
 const titlePy = song.titlePy || toPinyin(titleCn);
 const artist = song.artist || "";
 const artistPy = getPinyinFor(artist);
 const artistEn = getArtistEnglish(artist);
 return toneStrip(
   [titleCn, titlePy, artist, artistPy, artistEn, song.titleEn]
     .filter(Boolean)
     .join(" ")
 );
};

const applyFayeWongOverrides = (songs) => {
 const allowed = new Set(FAYE_WONG_TITLES_PINYIN.map(normalizePinyinTitle));
 const fayeKeys = new Set([
   normalizePinyinTitle("faye wong"),
   normalizePinyinTitle("wang fei"),
   normalizePinyinTitle(FAYE_WONG_ARTIST)
 ]);
 songs.forEach((song) => {
   const titleKey = normalizePinyinTitle(song.titlePy || toPinyin(song.titleCn));
   const artistKey = normalizePinyinTitle(
     getPinyinFor(song.artist) || toPinyin(song.artist) || song.artist
   );
   const isFayeTitle = allowed.has(titleKey);
   const isFayeArtist = fayeKeys.has(artistKey);
   if (isFayeTitle) {
     song.artist = FAYE_WONG_ARTIST;
   } else if (isFayeArtist) {
     song.artist = "";
   } else {
     return;
   }
   song.searchKey = buildSearchKey(song);
 });
};


const updateSearchKeysWithEnglish = (songs) => {
 songs.forEach((song) => {
   const english = getArtistEnglish(song.artist);
   if (!english) return;
   const englishKey = getNormalizedKey(english);
   if (!englishKey || song.searchKey.includes(englishKey)) return;
   song.searchKey = getNormalizedKey(`${song.searchKey} ${english}`);
 });
};


const ensureSimplified = (text) => {
 if (!text || !containsHanzi(text)) return text || "";
 if (!window.OpenCC || typeof window.OpenCC.Converter !== "function") {
   return text;
 }


 if (!state.simplifier) {
   try {
     state.simplifier = window.OpenCC.Converter({ from: "t", to: "cn" });
   } catch (error) {
     return text;
   }
 }


 return state.simplifier(text);
};


const ensureTraditional = (text) => {
 if (!text || !containsHanzi(text)) return text || "";
 if (!window.OpenCC || typeof window.OpenCC.Converter !== "function") {
   return text;
 }


 if (!state.traditionalizer) {
   try {
     state.traditionalizer = window.OpenCC.Converter({ from: "cn", to: "t" });
   } catch (error) {
     return text;
   }
 }


 return state.traditionalizer(text);
};


const toDisplayText = (text) => {
 if (!text) return "";
 return state.scriptMode === "traditional"
   ? ensureTraditional(text)
   : ensureSimplified(text);
};


const toPinyin = (text) => {
 if (!text) return "";
 if (!window.pinyinPro || typeof window.pinyinPro.pinyin !== "function") {
   return text;
 }
 return window.pinyinPro.pinyin(text, { toneType: "symbol" });
};


const hasLatin = (text) => /[A-Za-z]/.test(text || "");


const getPinyinFor = (text) => {
 if (!containsHanzi(text)) return "";
 const result = toPinyin(text);
 return hasLatin(result) ? result : "";
};


const buildLyricTokens = (text) => {
 const value = String(text || "");
 const chars = Array.from(value);
 if (!chars.length) return [];
 if (!window.pinyinPro || typeof window.pinyinPro.pinyin !== "function") {
   return chars.map((char) => ({ char, pinyin: "" }));
 }


 const pinyinList = window.pinyinPro.pinyin(value, {
   type: "array",
   toneType: "symbol"
 });
 const tokens = Array.isArray(pinyinList) ? pinyinList : [];
 return chars.map((char, index) => ({
   char,
   pinyin: containsHanzi(char) ? tokens[index] || "" : ""
 }));
};

const getLineTranslation = (line) => {
 if (!line) return "";
 const lang = state.translationLang || "en";
 if (line.translations && line.translations[lang]) return line.translations[lang];
 return line.english || "";
};


const buildStackMarkup = (text, options = {}) => {
 const value = String(text || "").trim();
 if (!value) return "";
 const displayText = toDisplayText(value);
 const safeText = escapeHtml(displayText);
 const pinyin = getPinyinFor(value);
 if (!pinyin) {
   const plainClass = options.plainClass ? ` class="${options.plainClass}"` : "";
   return `<span${plainClass}>${safeText}</span>`;
 }


 const stackClass = options.stackClass ? ` ${options.stackClass}` : "";
 const safePinyin = escapeHtml(pinyin);
 return `
   <span class="pinyin-stack${stackClass}">
     <span class="pinyin-stack-py">${safePinyin}</span>
     <span class="pinyin-stack-hz">${safeText}</span>
   </span>
 `;
};


const parseTranslation = (data) => {
 if (!Array.isArray(data) || !Array.isArray(data[0])) return "";
 return data[0].map((chunk) => chunk[0]).join("");
};

const getTranslationKey = (text, lang) => `${lang}:${text}`;

const translateText = async (text, targetLang = state.translationLang) => {
 const trimmed = String(text || "").trim();
 if (!trimmed) return "";
 if (!containsHanzi(trimmed)) return trimmed;
 const lang = targetLang || "en";
 const key = getTranslationKey(trimmed, lang);
 if (translationCache.has(key)) return translationCache.get(key);
 if (translationInflight.has(key)) return translationInflight.get(key);


 const url =
   "https://translate.googleapis.com/translate_a/single" +
   `?client=gtx&sl=auto&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(
     trimmed
   )}`;
 const promise = fetch(url)
   .then((response) => (response.ok ? response.json() : Promise.reject()))
   .then(parseTranslation)
   .catch(() => "");


 translationInflight.set(key, promise);
 const result = await promise;
 translationInflight.delete(key);
 translationCache.set(key, result);
 return result;
};


const runTranslationQueue = async (tasks, limit = 6) => {
 let cursor = 0;
 const workers = new Array(Math.min(limit, tasks.length))
   .fill(null)
   .map(async () => {
     while (cursor < tasks.length) {
       const current = cursor++;
       await tasks[current]();
     }
   });

 await Promise.all(workers);
};

const findArtistMatch = (query) => {
 const trimmed = String(query || "").trim();
 if (!trimmed) return "";
 const simplifiedQuery = ensureSimplified(trimmed);
 const normalized = toneStrip(simplifiedQuery);
 const normalizedNoSpaces = normalized.replace(/\s+/g, "");
 const direct = state.songs.find((song) => song.artist === simplifiedQuery);
 if (direct && direct.artist) return direct.artist;


 const artists = Array.from(state.knownArtists);
 for (const artist of artists) {
   const artistNormalized = toneStrip(artist);
   if (artistNormalized === normalized) return artist;
   const artistPy = getPinyinFor(artist);
   if (!artistPy) continue;
   const artistPyNormalized = toneStrip(artistPy);
   if (artistPyNormalized === normalized) return artist;
   if (artistPyNormalized.replace(/\s+/g, "") === normalizedNoSpaces) return artist;
 }
 for (const [artist, english] of ARTIST_ENGLISH.entries()) {
   if (!english) continue;
   const englishNormalized = toneStrip(english);
   if (englishNormalized !== normalized) {
     if (englishNormalized.replace(/\s+/g, "") !== normalizedNoSpaces) {
       continue;
     }
   }
   if (state.knownArtists.has(artist)) return artist;
 }
 return "";
};


const findSongMatch = (query) => {
 const trimmed = String(query || "").trim();
 if (!trimmed) return "";
 const simplifiedQuery = ensureSimplified(trimmed);
 const normalized = toneStrip(simplifiedQuery);
 const normalizedNoSpaces = normalized.replace(/\s+/g, "");
 const direct = state.songs.find((song) => song.titleCn === simplifiedQuery);
 if (direct && direct.titleCn) return direct.titleCn;


 const byPy = state.songs.find((song) => {
   if (!song.titlePy) return false;
   const titleNormalized = toneStrip(song.titlePy);
   if (titleNormalized === normalized) return true;
   return titleNormalized.replace(/\s+/g, "") === normalizedNoSpaces;
 });
 if (byPy) return byPy.titleCn || byPy.titlePy || "";
 return "";
};


const updateResultsLabel = (query) => {
 if (!elements.resultsLabel) return;
 const trimmed = String(query || "").trim();
 if (!trimmed) {
   elements.resultsLabel.textContent = "";
   elements.resultsLabel.style.display = "none";
   return;
 }


 const artistMatch = findArtistMatch(trimmed);
 if (artistMatch) {
   const artistMarkup = buildStackMarkup(artistMatch, {
     plainClass: "results-label-text",
     stackClass: "inline"
   });
   elements.resultsLabel.innerHTML = `All songs by artist ${artistMarkup}:`;
   elements.resultsLabel.style.display = "block";
   return;
 }


 const songMatch = findSongMatch(trimmed);
 if (songMatch) {
   const songMarkup = buildStackMarkup(songMatch, {
     plainClass: "results-label-text",
     stackClass: "inline"
   });
   elements.resultsLabel.innerHTML = `Search results for song: ${songMarkup}`;
   elements.resultsLabel.style.display = "block";
   return;
 }


 elements.resultsLabel.textContent = "Search results";
 elements.resultsLabel.style.display = "block";
};


const tooltipState = {
 activeArtist: null,
 candidates: [],
 index: 0
};


const clampText = (text) => String(text || "");

const clampTitleDisplay = (text) => toDisplayText(String(text || "").trim());

const buildSvgDataUri = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const buildAlbumPlaceholder = (song) => {
  const title = clampTitleDisplay(song?.titleCn || song?.titleEn || "");
  const artist = clampText(toDisplayText(song?.artist || ""), 20);
  const safeTitle = escapeHtml(title || "Album");
  const safeArtist = escapeHtml(artist || "Artist");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="0 0 260 260">
      <defs>
        <linearGradient id="cover" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f1d8b2"/>
          <stop offset="55%" stop-color="#e3c28f"/>
          <stop offset="100%" stop-color="#b48b57"/>
        </linearGradient>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.8" fill="rgba(255,255,255,0.35)"/>
        </pattern>
      </defs>
      <rect width="260" height="260" rx="26" fill="url(#cover)"/>
      <rect width="260" height="260" rx="26" fill="url(#dots)" opacity="0.7"/>
      <rect x="22" y="26" width="216" height="164" rx="18" fill="rgba(255,255,255,0.3)"/>
      <text x="34" y="218" font-family="Montserrat, sans-serif" font-size="18" fill="#3c2f23">
        ${safeTitle}
      </text>
      <text x="34" y="242" font-family="Montserrat, sans-serif" font-size="14" fill="#5b4632">
        ${safeArtist}
      </text>
    </svg>
  `;
  return buildSvgDataUri(svg);
};

const ALBUM_SYMBOLS = ["♫", "⋆｡", "♪", "₊˚♬", "ﾟ."];

const randomizeAlbumSymbol = (element, index = 0, total = 1) => {
  const minSize = 10;
  const maxSize = 22;
  const size = Math.random() * (maxSize - minSize) + minSize;
  const spread = total > 0 ? (index + Math.random()) / total : Math.random();
  const x = Math.min(95, Math.max(5, spread * 100));
  const startY = Math.random() * 40 + 60;
  const endY = Math.random() * 30 + 120;
  const drift = Math.random() * 24 - 12;
  const sizeRatio = (maxSize - size) / (maxSize - minSize);
  const duration = 8 + sizeRatio * 8;
  const delay = -Math.random() * duration;
  const opacity = Math.random() * 0.25 + 0.5;
  const symbol = ALBUM_SYMBOLS[Math.floor(Math.random() * ALBUM_SYMBOLS.length)];
  element.textContent = symbol;
  element.style.setProperty("--symbol-x", `${x}%`);
  element.style.setProperty("--symbol-start-y", `${startY}%`);
  element.style.setProperty("--symbol-end-y", `${endY}%`);
  element.style.setProperty("--symbol-drift", `${drift}%`);
  element.style.setProperty("--symbol-size", `${size}px`);
  element.style.setProperty("--symbol-duration", `${duration}s`);
  element.style.setProperty("--symbol-delay", `${delay}s`);
  element.style.setProperty("--symbol-opacity", opacity.toFixed(2));
};

const setupAlbumSymbols = () => {
  if (!elements.albumSymbols) return;
  if (elements.albumSymbols.childElementCount) return;
  const count = 10;
  for (let i = 0; i < count; i += 1) {
    const symbol = document.createElement("span");
    symbol.className = "album-symbol";
    randomizeAlbumSymbol(symbol, i, count);
    symbol.addEventListener("animationiteration", () => {
      randomizeAlbumSymbol(symbol, i, count);
    });
    elements.albumSymbols.appendChild(symbol);
  }
};

const buildAlbumCoverCandidates = (song) => {
  const title = String(song?.titleCn || song?.titleEn || song?.titlePy || "").trim();
  const titlePy = song?.titlePy || toPinyin(title);
  const artist = String(song?.artist || "").trim();
  const artistEn = getArtistEnglish(artist);
  const baseNames = new Set(
    [title, titlePy, toneStrip(title), toneStrip(titlePy), song?.titleEn]
      .map((value) => String(value || "").replace(/[\\/]/g, " ").trim())
      .filter(Boolean)
  );
  const artistNames = new Set(
    [artist, artistEn, getPinyinFor(artist), toPinyin(artist), toneStrip(artist)]
      .map((value) => String(value || "").replace(/[\\/]/g, " ").trim())
      .filter(Boolean)
  );
  const combined = new Set();
  baseNames.forEach((name) => combined.add(name));
  baseNames.forEach((name) => {
    artistNames.forEach((artistName) => {
      combined.add(`${artistName} - ${name}`);
      combined.add(`${name} - ${artistName}`);
    });
  });
  const exts = [".jpg", ".jpeg", ".png", ".webp"];
  return Array.from(combined).flatMap((name) =>
    exts.map((ext) => `album-covers/${name}${ext}`)
  );
};

const updateAlbumCover = (song) => {
  if (!elements.albumCover) return;
  if (!song) {
    elements.albumCover.removeAttribute("src");
    elements.albumCover.style.display = "none";
    if (elements.albumCover.parentElement) {
      elements.albumCover.parentElement.style.display = "none";
    }
    return;
  }
  const candidates = buildAlbumCoverCandidates(song);
  const tryNext = (index) => {
    if (index >= candidates.length) {
      elements.albumCover.src = buildAlbumPlaceholder(song);
      elements.albumCover.style.display = "block";
      if (elements.albumCover.parentElement) {
        elements.albumCover.parentElement.style.display = "block";
      }
      return;
    }
    elements.albumCover.src = candidates[index];
    elements.albumCover.style.display = "block";
    if (elements.albumCover.parentElement) {
      elements.albumCover.parentElement.style.display = "block";
    }
    elements.albumCover.onerror = () => tryNext(index + 1);
  };
  elements.albumCover.onerror = null;
  tryNext(0);
};

const positionArtistTooltip = (x, y) => {
 if (!elements.artistTooltip) return;
 const size = 120;
 const padding = 16;
 const maxX = window.innerWidth - size - padding;
 const maxY = window.innerHeight - size - padding;
 const nextX = Math.min(x + padding, Math.max(padding, maxX));
 const nextY = Math.min(y + padding, Math.max(padding, maxY));
 elements.artistTooltip.style.left = `${nextX}px`;
 elements.artistTooltip.style.top = `${nextY}px`;
};


const hideArtistTooltip = () => {
 tooltipState.activeArtist = null;
 tooltipState.candidates = [];
 tooltipState.index = 0;
 if (!elements.artistTooltip) return;
 elements.artistTooltip.setAttribute("aria-hidden", "true");
 elements.artistTooltip.style.display = "none";
};


const showArtistTooltip = (artist, x, y) => {
 if (!elements.artistTooltipImg) return;
 tooltipState.activeArtist = artist;
 tooltipState.candidates = buildArtistPhotoCandidates(artist);
 tooltipState.index = 0;
 elements.artistTooltipImg.src = tooltipState.candidates[0];
 positionArtistTooltip(x, y);
};


const buildYouTubeQuery = (song) => {
 const artist = String(song?.artist || "").trim();
 const title = String(song?.titleCn || song?.titlePy || "").trim();
 return [artist, title].filter(Boolean).join(" ");
};

const buildSpotifyQuery = (title, artist) =>
 [String(artist || "").trim(), String(title || "").trim()]
   .filter(Boolean)
   .join(" ");

const PREVIEW_SYMBOL = "▶︎ •၊၊||၊|။| |";
const shouldShowPreviewIcon =
 typeof window !== "undefined" &&
 typeof window.matchMedia === "function" &&
 window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const shouldShowPreviewNote =
 typeof window !== "undefined" &&
 typeof window.matchMedia === "function" &&
 window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const getPreviewNoteText = () =>
 shouldShowPreviewNote ? "" : "";

const buildPreviewQuery = (song, title, artist) => {
 if (song) {
  const query = buildYouTubeQuery(song);
  if (query) return query;
 }
 return buildSpotifyQuery(title || "", artist || "");
};

const getPreviewAttr = (song, title, artist) => {
 const query = buildPreviewQuery(song, title, artist);
 if (!query) return "";
 return `data-preview-query="${escapeHtml(query)}"`;
};

const getPreviewMarkup = (song, title, artist) => {
 if (!shouldShowPreviewIcon) return "";
 const query = buildPreviewQuery(song, title, artist);
 if (!query) return "";
 return `<span class="song-preview-wrap"><span class="song-preview" aria-hidden="true"><span class="nowrap">${PREVIEW_SYMBOL}</span></span><span class="song-preview-status" aria-hidden="true"></span></span>`;
};

const isBuYongQuCaiSong = (song) => {
 if (!song) return false;
 const titleCn = String(song.titleCn || song.title || "").trim();
 if (titleCn.includes("不用去猜")) return true;
 const titlePy = String(song.titlePy || "").toLowerCase().replace(/\s+/g, "");
 return titlePy === "buyongqucai";
};

const isWoDeGeShengLiByQuWanTing = (song) => {
 if (!song) return false;
 const titleCn = String(song.titleCn || song.title || "").trim();
 if (titleCn.includes("我的歌声里")) return true;
 const titlePy = String(song.titlePy || "").toLowerCase().replace(/\s+/g, "");
 const artistRaw = String(song.artist || song.artists || "").trim();
 const artistPy = getPinyinFor(artistRaw) || toPinyin(artistRaw);
 const artistKey = String(artistPy || artistRaw).toLowerCase().replace(/\s+/g, "");
 return titlePy === "wodegeshengli" && artistKey === "quwanting";
};

const youtubeEmbedState = {
  cache: new Map(),
  inflight: new Map(),
  latestQuery: "",
  currentVideoId: "",
  videoIds: [],
  currentIndex: 0,
  isPlaying: false,
  currentTime: 0,
  hasStarted: false
};

const previewState = {
  iframe: null,
  timeoutId: null,
  requestId: 0,
  activeQuery: "",
  activeEntry: null
};

const previewPrefetch = new Set();
const previewCache = new Map();

const prefetchPreview = (query) => {
 if (!query || previewPrefetch.has(query)) return;
 previewPrefetch.add(query);
 fetchYouTubeIds(query)
  .then((videoIds) => {
   if (Array.isArray(videoIds) && videoIds.length) {
    previewCache.set(query, videoIds);
   }
  })
  .catch(() => {});
};

const enableTrendingPreviews = () => {
 if (state.trendingPreviewEnabled) return;
 state.trendingPreviewEnabled = true;
 if (!state.filtered.length) {
  renderResults(state.filtered);
 }
};

const autoscrollState = {
 active: false,
 paused: false,
 speed: 40,
 rafId: null,
 lastTs: 0,
 scrollPos: 0,
 userHold: false,
 phase: "pause",
 lineIndex: 0,
 lineStartTs: 0,
 burstStartTs: 0,
 burstFrom: 0,
 burstTo: 0,
 burstDuration: null,
 lines: [],
 activeLine: null,
 targetIndex: null,
 pauseSnapshot: null,
 manualPaused: false,
 lastSkipWasBack: false
};

const AUTOSCROLL_MIN_DWELL = 1200;
// waits 10 seconds before scrolling to next lyric line
const AUTOSCROLL_MAX_DWELL = 10000;

const AUTOSCROLL_BURST_MS = 220;
const AUTOSCROLL_SNAP_MS = 520;
const AUTOSCROLL_STEP_MS = 80;

const getAutoscrollDwellMs = () => {
 const raw = Number(autoscrollState.speed) || 40;
 const clamped = Math.min(120, Math.max(20, raw));
 const t = (clamped - 20) / 100;
 return Math.round(AUTOSCROLL_MAX_DWELL - t * (AUTOSCROLL_MAX_DWELL - AUTOSCROLL_MIN_DWELL));
};

const getAutoscrollLines = () => {
 const container = elements.lyricsLinesInner || elements.lyricsLines;
 return container ? Array.from(container.querySelectorAll(".line")) : [];
};

const getLineScrollTop = (line) => {
 if (!line || !elements.lyricsLines) return 0;
 const containerRect = elements.lyricsLines.getBoundingClientRect();
 const lineRect = line.getBoundingClientRect();
 const offset = lineRect.top - containerRect.top;
 return elements.lyricsLines.scrollTop + offset;
};

const getLineScrollTopCentered = (line) => {
 if (!line || !elements.lyricsLines) return 0;
 const containerRect = elements.lyricsLines.getBoundingClientRect();
 const lineRect = line.getBoundingClientRect();
 const offset = lineRect.top - containerRect.top;
 const currentTop = elements.lyricsLines.scrollTop + offset;
 const centerOffset = (containerRect.height / 2) - (lineRect.height / 2);
 const target = currentTop - centerOffset;
 const maxScroll = elements.lyricsLines.scrollHeight - elements.lyricsLines.clientHeight;
 return Math.min(Math.max(0, target), Math.max(0, maxScroll));
};

const getLineIndexForScroll = (scrollTop, lines) => {
 if (!elements.lyricsLines || !lines.length) return 0;
 const containerRect = elements.lyricsLines.getBoundingClientRect();
 let bestIndex = 0;
 let bestDistance = Infinity;
 lines.forEach((line, index) => {
  const lineRect = line.getBoundingClientRect();
  const offset = (lineRect.top - containerRect.top) + scrollTop;
  const distance = Math.abs(offset - scrollTop);
  if (distance < bestDistance) {
   bestDistance = distance;
   bestIndex = index;
  }
 });
 return bestIndex;
};

const setAutoscrollActiveLine = (nextIndex) => {
 if (!autoscrollState.lines.length) return;
 const clamped = Math.min(autoscrollState.lines.length - 1, Math.max(0, nextIndex));
 if (autoscrollState.activeLine) {
  autoscrollState.activeLine.classList.remove("is-autoscroll-active");
  autoscrollState.activeLine.style.removeProperty("--line-progress");
 }
 autoscrollState.activeLine = autoscrollState.lines[clamped];
 if (autoscrollState.activeLine) {
  autoscrollState.activeLine.classList.add("is-autoscroll-active");
  autoscrollState.activeLine.style.setProperty("--line-progress", "0%");
 }
 autoscrollState.lineIndex = clamped;
 syncAutoscrollReadState();
};

const syncAutoscrollReadState = () => {
 if (!autoscrollState.lines.length) return;
 autoscrollState.lines.forEach((line, index) => {
  if (index < autoscrollState.lineIndex) {
   line.classList.add("is-autoscroll-read");
   line.classList.remove("is-autoscroll-active");
   line.style.setProperty("--line-progress", "100%");
  } else if (index === autoscrollState.lineIndex) {
   line.classList.remove("is-autoscroll-read");
   line.classList.add("is-autoscroll-active");
  } else {
   line.classList.remove("is-autoscroll-read");
  }
 });
};

const setAutoscrollProgress = (progress) => {
 if (!autoscrollState.activeLine) return;
 const clamped = Math.min(1, Math.max(0, progress));
 autoscrollState.activeLine.style.setProperty("--line-progress", `${clamped * 100}%`);
};

const captureAutoscrollSnapshot = () => {
 if (!autoscrollState.active) return;
 const now = performance.now();
 if (autoscrollState.phase === "burst") {
  const elapsed = autoscrollState.burstStartTs
   ? now - autoscrollState.burstStartTs
   : 0;
  const duration =
   autoscrollState.burstDuration ??
   (autoscrollState.targetIndex !== null
    ? AUTOSCROLL_SNAP_MS
    : AUTOSCROLL_BURST_MS);
  autoscrollState.pauseSnapshot = {
   phase: "burst",
   progress: Math.min(1, Math.max(0, elapsed / duration))
  };
  return;
 }
 const dwellMs = getAutoscrollDwellMs();
 const elapsed = autoscrollState.lineStartTs ? now - autoscrollState.lineStartTs : 0;
 autoscrollState.pauseSnapshot = {
  phase: "pause",
  progress: Math.min(1, Math.max(0, elapsed / dwellMs))
 };
};

const markAutoscrollLineRead = (line) => {
 if (!line) return;
 line.classList.remove("is-autoscroll-active");
 line.classList.add("is-autoscroll-read");
 line.style.setProperty("--line-progress", "100%");
};

const clearAutoscrollLineRead = (line) => {
 if (!line) return;
 line.classList.remove("is-autoscroll-read");
 line.style.setProperty("--line-progress", "0%");
};

const resetAutoscrollLineState = () => {
 if (autoscrollState.activeLine) {
  autoscrollState.activeLine.classList.remove("is-autoscroll-active");
  autoscrollState.activeLine.style.removeProperty("--line-progress");
 }
 autoscrollState.activeLine = null;
 autoscrollState.lines = [];
};

const initAutoscrollLines = ({ alignToLine = true } = {}) => {
 autoscrollState.lines = getAutoscrollLines();
 if (!autoscrollState.lines.length || !elements.lyricsLines) return false;
 const startIndex = getLineIndexForScroll(elements.lyricsLines.scrollTop, autoscrollState.lines);
 setAutoscrollActiveLine(startIndex);
  if (alignToLine && autoscrollState.activeLine) {
  elements.lyricsLines.scrollTop = getLineScrollTopCentered(autoscrollState.activeLine);
  }
 autoscrollState.lineStartTs = 0;
 autoscrollState.burstStartTs = 0;
 autoscrollState.phase = "pause";
 return true;
};

const jumpAutoscrollLine = (direction) => {
 if (!autoscrollState.active || !autoscrollState.lines.length) return;
 if (direction === 0) {
  if (!autoscrollState.activeLine) return;
  clearAutoscrollLineRead(autoscrollState.activeLine);
  elements.lyricsLines.scrollTop = getLineScrollTopCentered(autoscrollState.activeLine);
  autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
  setAutoscrollActiveLine(autoscrollState.lineIndex);
  setAutoscrollProgress(0);
  autoscrollState.phase = "pause";
  autoscrollState.lineStartTs = 0;
  autoscrollState.burstStartTs = 0;
  autoscrollState.lastTs = 0;
  if (!autoscrollState.rafId) {
   autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
  }
  return;
 }
 const targetIndex = Math.min(
  autoscrollState.lines.length - 1,
  Math.max(0, autoscrollState.lineIndex + direction)
 );
 if (targetIndex === autoscrollState.lineIndex) return;
 if (direction > 0 && autoscrollState.activeLine) {
  markAutoscrollLineRead(autoscrollState.activeLine);
 }
 const targetLine = autoscrollState.lines[targetIndex];
 if (direction < 0) {
  clearAutoscrollLineRead(targetLine);
  elements.lyricsLines.scrollTop = getLineScrollTopCentered(targetLine);
  autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
  setAutoscrollActiveLine(targetIndex);
  autoscrollState.phase = "pause";
  autoscrollState.lineStartTs = 0;
  autoscrollState.burstStartTs = 0;
  autoscrollState.lastTs = 0;
  if (!autoscrollState.rafId) {
   autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
  }
  return;
 }
 autoscrollState.targetIndex = targetIndex;
 autoscrollState.phase = "burst";
 autoscrollState.burstDuration = AUTOSCROLL_STEP_MS;
 autoscrollState.burstStartTs = performance.now();
 autoscrollState.burstFrom = elements.lyricsLines.scrollTop;
 autoscrollState.burstTo = getLineScrollTopCentered(targetLine);
 autoscrollState.lineStartTs = 0;
 autoscrollState.lastTs = 0;
 if (autoscrollState.rafId) {
  cancelAnimationFrame(autoscrollState.rafId);
  autoscrollState.rafId = null;
 }
 autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
};

const easeInOutCubic = (t) =>
 t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const extractFirstYouTubeId = (text) => {
  if (!text) return "";
  const matches = text.matchAll(/watch\\?v=([a-zA-Z0-9_-]{11})/g);
  for (const match of matches) {
    const id = match?.[1];
    if (id) return id;
  }
  return "";
};

const fetchYouTubeIds = async (query) => {
  if (!query) return "";
  if (youtubeEmbedState.cache.has(query)) {
    return youtubeEmbedState.cache.get(query);
  }
  if (youtubeEmbedState.inflight.has(query)) {
    return youtubeEmbedState.inflight.get(query);
  }
  const request = (async () => {
    try {
      const response = await fetch(
        `/api/youtube?q=${encodeURIComponent(query)}`
      );
      if (!response.ok) return [];
      const data = await response.json();
      const ids = Array.isArray(data?.videoIds) ? data.videoIds : [];
      const fallback = String(data?.videoId || "");
      const list = ids.length ? ids : (fallback ? [fallback] : []);
      youtubeEmbedState.cache.set(query, list);
      return list;
    } catch (error) {
      return [];
    } finally {
      youtubeEmbedState.inflight.delete(query);
    }
  })();
  youtubeEmbedState.inflight.set(query, request);
  return request;
};

const setYouTubeNavState = (isEnabled) => {
  if (elements.youtubeNext) {
    elements.youtubeNext.disabled = !isEnabled;
  }
  if (elements.youtubePrev) {
    elements.youtubePrev.disabled = !isEnabled;
  }
};

const setYouTubeToggleState = (isEnabled, isPlaying = false) => {
  if (!elements.youtubeToggle) return;
  elements.youtubeToggle.disabled = !isEnabled;
  elements.youtubeToggle.setAttribute("aria-pressed", isPlaying ? "true" : "false");
  elements.youtubeToggle.textContent = isPlaying ? "Video playing" : "Video paused";
};

const setYouTubeSkipState = (isEnabled) => {
 if (elements.youtubeBack5) {
  elements.youtubeBack5.disabled = !isEnabled;
 }
 if (elements.youtubeForward5) {
  elements.youtubeForward5.disabled = !isEnabled;
 }
};

const sendYouTubeCommand = (command) => {
  if (!elements.youtubeEmbed?.contentWindow) return;
  elements.youtubeEmbed.contentWindow.postMessage(
    JSON.stringify({ event: "command", func: command, args: "" }),
    "https://www.youtube.com"
  );
};

const sendYouTubeCommandWithArgs = (command, args = []) => {
 if (!elements.youtubeEmbed?.contentWindow) return;
 elements.youtubeEmbed.contentWindow.postMessage(
  JSON.stringify({ event: "command", func: command, args }),
  "https://www.youtube.com"
 );
};

const requestYouTubeStateUpdates = () => {
 if (!elements.youtubeEmbed?.contentWindow) return;
 elements.youtubeEmbed.contentWindow.postMessage(
  JSON.stringify({ event: "listening", id: "youtubeEmbed" }),
  "https://www.youtube.com"
 );
};

const ensurePreviewIframe = () => {
 if (previewState.iframe) return previewState.iframe;
 const iframe = document.createElement("iframe");
 iframe.className = "youtube-preview";
 iframe.title = "YouTube audio preview";
 iframe.setAttribute("aria-hidden", "true");
 iframe.setAttribute("allow", "autoplay");
 iframe.src = "about:blank";
 document.body.appendChild(iframe);
 previewState.iframe = iframe;
 return iframe;
};

const stopPreviewPlayback = (resetRequest = true) => {
 if (resetRequest) {
  previewState.requestId += 1;
 }
 if (previewState.timeoutId) {
  clearTimeout(previewState.timeoutId);
  previewState.timeoutId = null;
 }
 if (previewState.iframe) {
  previewState.iframe.src = "about:blank";
 }
 if (previewState.activeEntry) {
  previewState.activeEntry.classList.remove("is-previewing");
 }
 previewState.activeQuery = "";
 previewState.activeEntry = null;
};

const startPreviewPlayback = (query) => {
 if (!query) return;
 if (previewState.activeQuery === query) return;
 const requestId = (previewState.requestId += 1);
 stopPreviewPlayback(false);
 fetchYouTubeIds(query).then((videoIds) => {
  if (previewState.requestId !== requestId) return;
  const list = Array.isArray(videoIds) ? videoIds : [];
  const videoId = list[0];
  if (!videoId) return;
  const iframe = ensurePreviewIframe();
  const origin = encodeURIComponent(window.location.origin);
  iframe.src = `https://www.youtube.com/embed/${videoId}?playsinline=1&rel=0&autoplay=1&controls=0&enablejsapi=1&origin=${origin}`;
  previewState.activeQuery = query;
 });
};

const startPreviewPlaybackFromIds = (query, videoIds) => {
 if (!query) return;
 if (previewState.activeQuery === query) return;
 stopPreviewPlayback(false);
 const list = Array.isArray(videoIds) ? videoIds : [];
 const videoId = list[0];
 if (!videoId) return;
  const iframe = ensurePreviewIframe();
  const origin = encodeURIComponent(window.location.origin);
  iframe.src = `https://www.youtube.com/embed/${videoId}?playsinline=1&rel=0&autoplay=1&controls=0&enablejsapi=1&origin=${origin}`;
  previewState.activeQuery = query;
};

const setYouTubeVideoById = (videoId) => {
  if (!videoId || !elements.youtubeEmbed) return;
  const origin = encodeURIComponent(window.location.origin);
  const directUrl = `https://www.youtube.com/embed/${videoId}?playsinline=1&rel=0&autoplay=0&enablejsapi=1&origin=${origin}`;
  if (elements.youtubeEmbed.dataset.src !== directUrl) {
    elements.youtubeEmbed.src = directUrl;
    elements.youtubeEmbed.dataset.src = directUrl;
    elements.youtubeEmbed.dataset.videoId = videoId;
  }
  youtubeEmbedState.currentVideoId = videoId;
  youtubeEmbedState.isPlaying = false;
  youtubeEmbedState.hasStarted = false;
  setYouTubeToggleState(true, false);
  setYouTubeSkipState(false);
  if (elements.lyricsLines) {
   elements.lyricsLines.scrollTop = 0;
  }
  if (autoscrollState.active) {
   pauseAutoscroll();
  }
  requestYouTubeStateUpdates();
};

const updateYouTubeEmbed = (song, { force = false } = {}) => {
  if (!elements.youtubeEmbed || !elements.youtubeEmbedWrap) return;
  const query = buildYouTubeQuery(song);
  if (!query) {
    elements.youtubeEmbed.src = "about:blank";
    elements.youtubeEmbed.dataset.src = "";
    elements.youtubeEmbed.dataset.videoId = "";
    elements.youtubeEmbedWrap.classList.add("is-hidden");
    if (elements.youtubeNav) {
      elements.youtubeNav.classList.add("is-hidden");
    }
    youtubeEmbedState.latestQuery = "";
    youtubeEmbedState.currentVideoId = "";
    youtubeEmbedState.videoIds = [];
    youtubeEmbedState.currentIndex = 0;
    youtubeEmbedState.isPlaying = false;
    youtubeEmbedState.hasStarted = false;
    setYouTubeToggleState(false, false);
    setYouTubeNavState(false);
    setYouTubeSkipState(false);
    return;
  }
  if (
    !force &&
    query === youtubeEmbedState.latestQuery &&
    youtubeEmbedState.currentVideoId &&
    elements.youtubeEmbed.dataset.videoId === youtubeEmbedState.currentVideoId
  ) {
    elements.youtubeEmbedWrap.classList.remove("is-hidden");
    requestYouTubeStateUpdates();
    return;
  }
  youtubeEmbedState.latestQuery = query;
  youtubeEmbedState.currentVideoId = "";
  youtubeEmbedState.videoIds = [];
  youtubeEmbedState.currentIndex = 0;
  elements.youtubeEmbed.src = "about:blank";
  elements.youtubeEmbed.dataset.src = "";
  elements.youtubeEmbed.dataset.videoId = "";
  elements.youtubeEmbedWrap.classList.remove("is-hidden");
  if (elements.youtubeNav) {
    elements.youtubeNav.classList.remove("is-hidden");
  }
  youtubeEmbedState.isPlaying = false;
  setYouTubeToggleState(true, false);
  fetchYouTubeIds(query).then((videoIds) => {
    if (youtubeEmbedState.latestQuery !== query) return;
    const list = Array.isArray(videoIds) ? videoIds : [];
    if (!list.length) {
      youtubeEmbedState.currentVideoId = "";
      youtubeEmbedState.videoIds = [];
      youtubeEmbedState.currentIndex = 0;
      youtubeEmbedState.isPlaying = false;
      setYouTubeToggleState(false, false);
      setYouTubeNavState(false);
      return;
    }
    youtubeEmbedState.videoIds = list;
    let startIndex = 0;
    if (isBuYongQuCaiSong(song) && list.length > 1) {
      startIndex = 1;
    } else if (isWoDeGeShengLiByQuWanTing(song) && list.length > 1) {
      startIndex = 1;
    }
    youtubeEmbedState.currentIndex = startIndex;
    setYouTubeNavState(list.length > 1);
    setYouTubeVideoById(list[startIndex]);
  });
};

const updateYouTubeLink = (song, { force = false } = {}) => {
 if (!song) return;
 if (!elements.youtubeLink) {
   updateYouTubeEmbed(song, { force });
   return;
 }
 const query = buildYouTubeQuery(song);
 if (!query) {
   elements.youtubeLink.href = "#";
   elements.youtubeLink.classList.add("is-disabled");
   elements.youtubeLink.setAttribute("aria-disabled", "true");
   updateOpenToggleForLink(elements.youtubeLink);
   updateYouTubeEmbed(song, { force });
   return;
 }


 const youtubeWebHref = `https://www.youtube.com/results?search_query=${encodeURIComponent(
   query
 )}`;
 const youtubeAppHref = `vnd.youtube://results?search_query=${encodeURIComponent(
   query
 )}`;
 elements.youtubeLink.dataset.webHref = youtubeWebHref;
 elements.youtubeLink.dataset.appHref = youtubeAppHref;
 elements.youtubeLink.href = youtubeWebHref;
 elements.youtubeLink.classList.remove("is-disabled");
 elements.youtubeLink.setAttribute("aria-disabled", "false");
 updateOpenToggleForLink(elements.youtubeLink);
 updateYouTubeEmbed(song, { force });
};


const updateSpotifyLink = (song) => {
 if (!elements.spotifyLink || !song) return;
 const query = buildYouTubeQuery(song);
 if (!query) {
   elements.spotifyLink.href = "#";
   elements.spotifyLink.classList.add("is-disabled");
   elements.spotifyLink.setAttribute("aria-disabled", "true");
   updateOpenToggleForLink(elements.spotifyLink);
   return;
 }


 const spotifyWebHref = `https://open.spotify.com/search/${encodeURIComponent(query)}`;
 const spotifyAppHref = `spotify:search:${encodeURIComponent(query)}`;
 elements.spotifyLink.dataset.webHref = spotifyWebHref;
 elements.spotifyLink.dataset.appHref = spotifyAppHref;
 elements.spotifyLink.href = spotifyWebHref;
 elements.spotifyLink.classList.remove("is-disabled");
 elements.spotifyLink.setAttribute("aria-disabled", "false");
 updateOpenToggleForLink(elements.spotifyLink);
};


const updateAppleMusicLink = (song) => {
 if (!elements.appleMusicLink || !song) return;
 const query = buildYouTubeQuery(song);
 if (!query) {
   elements.appleMusicLink.href = "#";
   elements.appleMusicLink.classList.add("is-disabled");
   elements.appleMusicLink.setAttribute("aria-disabled", "true");
   updateOpenToggleForLink(elements.appleMusicLink);
   return;
 }


 const appleWebHref = `https://music.apple.com/us/search?term=${encodeURIComponent(
   query
 )}`;
 const appleAppHref = `music://music.apple.com/us/search?term=${encodeURIComponent(
   query
 )}`;
 elements.appleMusicLink.dataset.webHref = appleWebHref;
 elements.appleMusicLink.dataset.appHref = appleAppHref;
 elements.appleMusicLink.href = appleWebHref;
 elements.appleMusicLink.classList.remove("is-disabled");
 elements.appleMusicLink.setAttribute("aria-disabled", "false");
 updateOpenToggleForLink(elements.appleMusicLink);
};

const openSpotifyFromQuery = (query) => {
 const trimmed = String(query || "").trim();
 if (!trimmed) return;
 const pref = getOpenPref("spotify");
 const hasSession = getOpenSession("spotify");
 if (!pref || !hasSession) {
   setOpenOptionsVisible("spotify", true);
   return;
 }
 const appHref = `spotify:search:${encodeURIComponent(trimmed)}`;
 const webHref = `https://open.spotify.com/search/${encodeURIComponent(trimmed)}`;
 openWithChoice({ dataset: { appHref, webHref }, href: webHref }, pref);
};

const openYouTubeFromQuery = (query) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return;
  const pref = getOpenPref("youtube");
  const hasSession = getOpenSession("youtube");
  if (!pref || !hasSession) {
    setOpenOptionsVisible("youtube", true);
    return;
  }
  const appHref = `vnd.youtube://results?search_query=${encodeURIComponent(trimmed)}`;
  const webHref = `https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}`;
  openWithChoice({ dataset: { appHref, webHref }, href: webHref }, pref);
};

const openAppleFromQuery = (query) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return;
  const pref = getOpenPref("apple");
  const hasSession = getOpenSession("apple");
  if (!pref || !hasSession) {
    setOpenOptionsVisible("apple", true);
    return;
  }
  const appHref = `music://music.apple.com/us/search?term=${encodeURIComponent(trimmed)}`;
  const webHref = `https://music.apple.com/us/search?term=${encodeURIComponent(trimmed)}`;
  openWithChoice({ dataset: { appHref, webHref }, href: webHref }, pref);
};

const handleSpotifyMiniAction = () => false;

const handleYouTubeMiniAction = () => false;

const handleAppleMiniAction = () => false;


const normalizeSongs = () => {
 return normalizeSongsFrom(getSongSource());
};

const getTrendingSeedPayload = () => {
 if (Array.isArray(window.TRENDING_SONGS)) return window.TRENDING_SONGS;
 if (Array.isArray(TRENDING_SEED) && TRENDING_SEED.length) return TRENDING_SEED;
 return [];
};

const getTrendingSeedSongs = () => {
 const payload = getTrendingSeedPayload();
 return Array.isArray(payload) && payload.length ? normalizeSongsFrom(payload) : [];
};

const hydrateTrendingSeed = (seed = getTrendingSeedSongs()) => {
 if (!seed.length) return false;
 if (!state.songs.length) {
  state.songs = seed;
 } else {
  state.songs = mergeSongLists(state.songs, seed);
 }
 if (!state.exploreSongs.length || state.exploreSongs.every((song) => !song.id)) {
  state.exploreSongs = seed;
 }
 return true;
};

const normalizeSongsFrom = (source) => {
 if (!Array.isArray(source)) return [];
 return source
   .map((song, index) => {
     const titleCn = ensureSimplified(song.titleCn || song.title || "");
     const titlePy = song.titlePy || toPinyin(titleCn);
     const artist = song.artist || song.artists || "";
     const artistPy = getPinyinFor(artist);
     const artistEn = getArtistEnglish(artist);
     const lines = Array.isArray(song.lines)
       ? song.lines
           .map((line) => ({
             hanzi: String(line?.hanzi ?? line ?? ""),
             pinyin: "",
             english: ""
           }))
           .filter((line) => String(line.hanzi || "").trim())
       : [];


     return {
       id: song.id || `${titleCn}-${index}`,
       titleCn,
       titlePy,
       titleEn: song.titleEn || "",
       artist,
       audio: song.audio || "",
       lines,
       searchKey: toneStrip(
         [titleCn, titlePy, artist, artistPy, artistEn, song.titleEn]
           .filter(Boolean)
           .join(" ")
     )
    };
   })
   .filter((song) => song.lines.length);
};


const getExploreSuggestions = () => {
  const explore = Array.isArray(state.exploreSongs) ? state.exploreSongs : [];
  const rebuilt = explore.length ? explore : buildTrendingSongs(state.songs || []);
  const picks = rebuilt.length ? rebuilt.slice() : [];
  const seen = new Set();
  picks.forEach((song) => {
    [song.titleCn, song.titlePy, song.titleEn].forEach((value) => {
      const key = normalizePinyinTitle(value);
      if (key) seen.add(key);
    });
  });
  TRENDING_LIST.forEach((item, index) => {
    const key = normalizePinyinTitle(item.title);
    if (!key || seen.has(key)) return;
    seen.add(key);
    const displayTitle = item.titleCn || item.title;
    const displayArtist = item.artistCn || item.artist;
    picks.push({
      id: "",
      titleCn: displayTitle,
      titlePy: item.title,
      titleEn: "",
      artist: displayArtist,
      fallbackTitle: displayTitle,
      fallbackIndex: index
    });
  });
  return picks;
};

const renderResults = (songs) => {
 if (!songs.length) {
  if (!state.songsLoaded) {
   elements.resultsList.innerHTML = `
     <div class="results-empty line">No songs searched</div>
     <button id="loadCatalogButton" class="results-load-button curated-toggle" type="button">
       Load full catalog
     </button>
   `;
   elements.resultsEmpty.style.display = "none";
   elements.resultsCount.textContent = "";
   return;
  }
  const suggestions = getExploreSuggestions();
  const suggestionMarkup = suggestions.length
    ? suggestions
        .map((song, index) => {
          const title = song.titleCn || song.titlePy || "";
          const artist = song.artist || "";
          const titleDisplay = clampTitleDisplay(title);
          const titleMarkup = buildStackMarkup(titleDisplay, {
            plainClass: "song-card-title-text",
            stackClass: "song-title-stack"
          });
          const artistMarkup = buildArtistMarkup(artist, {
            plainClass: "song-card-artist-text",
            stackClass: "song-artist-stack"
          });
          const previewMarkup = state.trendingPreviewEnabled
            ? getPreviewMarkup(song, title, artist)
            : "";
          const previewAttr = state.trendingPreviewEnabled
            ? getPreviewAttr(song, title, artist)
            : "";
          if (state.trendingPreviewEnabled) {
            const previewQuery = buildPreviewQuery(song, title, artist);
            prefetchPreview(previewQuery);
          }
          const safeId = escapeHtml(song.id || "");
          const safeTitle = escapeHtml(song.fallbackTitle || title);
          const cardAttrs = song.id
            ? `data-id="${safeId}"`
            : `data-title="${safeTitle}"`;
          const cardClass = song.id ? "song-card" : "song-card is-fallback";
          return `
    <button class="${cardClass}" ${cardAttrs} ${previewAttr} type="button">
      <div class="song-card-row">
        <span class="song-card-title"><span class="song-card-number">${
          index + 1
        }.</span>${titleMarkup}</span>
        <span class="song-card-actions">${previewMarkup}</span>
      </div>
      <div class="song-card-artist">
        ${artistMarkup}
      </div>
    </button>
  `;
        })
        .join("")
    : "";
  const previewNote = getPreviewNoteText();
  elements.resultsList.innerHTML = `
    <div class="results-empty line">No songs searched</div>
    <div class="results-explore">Browse trending</div>
    ${previewNote ? `<div class="results-explore-note">${previewNote}</div>` : ""}
    ${suggestionMarkup}
  `;
  elements.resultsEmpty.style.display = "none";
  elements.resultsCount.textContent = "";
  return;
 }


 elements.resultsList.innerHTML = songs
   .map((song, index) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "song-card-title-text",
       stackClass: "song-title-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "song-card-artist-text",
       stackClass: "song-artist-stack"
     });
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const previewQuery = buildPreviewQuery(song, title, artist);
     prefetchPreview(previewQuery);
     return `
     <button class="song-card" data-id="${song.id}" ${previewAttr} type="button">
       <div class="song-card-row">
         <span class="song-card-title"><span class="song-card-number">${index + 1}.</span>${titleMarkup}</span>
         <span class="song-card-actions">${previewMarkup}</span>
       </div>
       <div class="song-card-artist">
         ${artistMarkup}
       </div>
     </button>
   `;
   })
   .join("");


 elements.resultsEmpty.style.display = "none";
 elements.resultsCount.textContent = `${songs.length} song${
   songs.length === 1 ? "" : "s"
 }`;
};


const renderSongList = (songs) => {
 if (!elements.songList) return;
 const sorted = [...songs].sort((a, b) => {
   const titleA = a.titleCn || a.titlePy || "";
   const titleB = b.titleCn || b.titlePy || "";
   const titleCompare = titleA.localeCompare(titleB, "zh-Hans-CN");
   if (titleCompare !== 0) return titleCompare;
   return (a.artist || "").localeCompare(b.artist || "", "zh-Hans-CN");
 });
 if (elements.songCount) {
   elements.songCount.textContent = `(${sorted.length})`;
 }


 elements.songList.innerHTML = sorted
   .map((song) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const safeTitle = escapeHtml(title);
     const safeArtist = escapeHtml(artist);
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const safeId = escapeHtml(song.id);
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const previewQuery = buildPreviewQuery(song, title, artist);
     prefetchPreview(previewQuery);
     return `
       <button type="button" class="suggestion-item" data-song-id="${safeId}" ${previewAttr}>
         <div class="suggestion-line">
           ${titleMarkup}
           <span class="suggestion-actions">${previewMarkup}</span>
         </div>
         <div class="suggestion-line suggestion-artist-line">
           <span class="suggestion-label">BY:</span>
           ${artistMarkup}
         </div>
       </button>
     `;
   })
   .join("");
};


const renderFeaturedList = (artists) => {
 if (!elements.featuredList) return;
 elements.featuredList.innerHTML = artists
  .map((artist, index) => {
     const safeArtist = escapeHtml(artist);
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const searchQuery = escapeHtml(buildSpotifyQuery("", artist));
     return `
       <button type="button" class="suggestion-item is-artist" data-artist="${safeArtist}">
         <div class="suggestion-line suggestion-row">
           <span class="suggestion-title"><span class="suggestion-number">${index + 1}.</span>${artistMarkup}</span>
           <span class="suggestion-actions"></span>
         </div>
       </button>
     `;
  })
   .join("");
 elements.featuredList.scrollTop = 0;
};


const renderPopularSongsList = (songs) => {
 if (!elements.popularSongsList) return;
 elements.popularSongsList.innerHTML = songs
   .map((song, index) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const safeId = escapeHtml(song.id);
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const previewQuery = buildPreviewQuery(song, title, artist);
     prefetchPreview(previewQuery);
     return `
       <button type="button" class="suggestion-item" data-song-id="${safeId}" ${previewAttr}>
         <div class="suggestion-line">
           <span class="suggestion-title"><span class="suggestion-number">${index + 1}.</span>${titleMarkup}</span>
           <span class="suggestion-actions">${previewMarkup}</span>
         </div>
         <div class="suggestion-line suggestion-artist-line">
           <span class="suggestion-label">by</span>
           ${artistMarkup}
         </div>
       </button>
     `;
   })
   .join("");
 elements.popularSongsList.scrollTop = 0;
};


const renderRandomSongsList = (songs) => {
 if (!elements.randomSongsList) return;
 elements.randomSongsList.innerHTML = songs
   .map((song, index) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const safeId = escapeHtml(song.id);
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const previewQuery = buildPreviewQuery(song, title, artist);
     prefetchPreview(previewQuery);
     return `
       <button type="button" class="suggestion-item" data-song-id="${safeId}" ${previewAttr}>
         <div class="suggestion-line">
           <span class="suggestion-title"><span class="suggestion-number">${index + 1}.</span>${titleMarkup}</span>
           <span class="suggestion-actions">${previewMarkup}</span>
         </div>
         <div class="suggestion-line suggestion-artist-line">
           <span class="suggestion-label">by</span>
           ${artistMarkup}
         </div>
       </button>
     `;
   })
   .join("");
 elements.randomSongsList.scrollTop = 0;
};


const renderMemeSongsList = (songs) => {
 if (!elements.memeSongsList) return;
 elements.memeSongsList.innerHTML = songs
   .map((song, index) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const safeId = escapeHtml(song.id);
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const previewQuery = buildPreviewQuery(song, title, artist);
     prefetchPreview(previewQuery);
     return `
       <button type="button" class="suggestion-item" data-song-id="${safeId}" ${previewAttr}>
         <div class="suggestion-line">
           <span class="suggestion-title"><span class="suggestion-number">${index + 1}.</span>${titleMarkup}</span>
           <span class="suggestion-actions">${previewMarkup}</span>
         </div>
         <div class="suggestion-line suggestion-artist-line">
           <span class="suggestion-label">by</span>
           ${artistMarkup}
         </div>
       </button>
     `;
   })
   .join("");
 elements.memeSongsList.scrollTop = 0;
};

const renderTrendingSongsList = (songs) => {
 if (!elements.trendingSongsList) return;
 elements.trendingSongsList.innerHTML = songs
   .map((song, index) => {
     const title = song.titleCn || song.titlePy || "";
     const artist = song.artist || "";
     const titleDisplay = clampTitleDisplay(title);
     const titleMarkup = buildStackMarkup(titleDisplay, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const artistMarkup = buildArtistMarkup(artist, {
       plainClass: "suggestion-text",
       stackClass: "suggestion-stack"
     });
     const safeId = escapeHtml(song.id || "");
     const safeTitle = escapeHtml(song.fallbackTitle || title);
     const previewMarkup = getPreviewMarkup(song, title, artist);
     const previewAttr = getPreviewAttr(song, title, artist);
     const dataAttr = song.id ? `data-song-id="${safeId}"` : `data-title="${safeTitle}"`;
     return `
       <button type="button" class="suggestion-item" ${dataAttr} ${previewAttr}>
         <div class="suggestion-line">
           <span class="suggestion-title"><span class="suggestion-number">${index + 1}.</span>${titleMarkup}</span>
           <span class="suggestion-actions">${previewMarkup}</span>
         </div>
         <div class="suggestion-line suggestion-artist-line">
           <span class="suggestion-label">by</span>
           ${artistMarkup}
         </div>
       </button>
     `;
   })
   .join("");
 elements.trendingSongsList.scrollTop = 0;
};




const getLyricsContentElement = () =>
 elements.lyricsLinesInner || elements.lyricsLines;

const renderLines = (lines) => {
 const target = getLyricsContentElement();
 if (!target) return;
 if (!lines.length) {
   target.innerHTML =
     '<div class="line"><div class="english">No lyrics available.</div></div>';
   return;
 }


 target.innerHTML = lines
   .map(
     (line, index) => {
       const hanzi = String(line.hanzi || "").trim();
       const hasHanziLine = containsHanzi(hanzi);
       const displayHanzi = toDisplayText(hanzi);
       const tokens = hasHanziLine ? buildLyricTokens(displayHanzi) : [];
       const chorusTag = line.isChorus ? '<span class="line-tag">Chorus</span>' : "";
       const lineClass = line.isChorus ? "line chorus" : "line";
       const englishLine = getLineTranslation(line);
       const wordLine = hasHanziLine && tokens.length
         ? tokens
             .map((token) => {
               const char = token.char === " " ? "&nbsp;" : escapeHtml(token.char);
               const pinyin = token.pinyin ? escapeHtml(token.pinyin) : "&nbsp;";
               const className = token.char === " " ? "word space" : "word";
               return `
                 <span class="${className}">
                   <span class="pinyin">${pinyin}</span>
                   <span class="hanzi">${char}</span>
                 </span>
               `;
             })
             .join("")
         : `<span class="line-plain">${escapeHtml(displayHanzi)}</span>`;
       return `
     <div class="${lineClass}">
       ${chorusTag}
       <div class="line-number">${index + 1}</div>
       <div class="line-progress" aria-hidden="true"></div>
       <div class="word-line">${wordLine}</div>
       <div class="english">${escapeHtml(englishLine)}</div>
     </div>
   `;
     }
   )
   .join("");
};


const renderNoSongChosen = () => {
 elements.titleCn.textContent = "Song title";
 elements.titlePy.textContent = "";
 elements.titleEn.textContent = "";
 elements.artist.textContent = "";
 elements.notes.textContent = "";
 updateAlbumCover(null);
 setLyricsMeta(null);
 if (elements.youtubeLink) {
   elements.youtubeLink.href = "#";
   elements.youtubeLink.classList.add("is-disabled");
   elements.youtubeLink.setAttribute("aria-disabled", "true");
 }
 updateYouTubeEmbed(null);
 if (elements.spotifyLink) {
   elements.spotifyLink.href = "#";
   elements.spotifyLink.classList.add("is-disabled");
   elements.spotifyLink.setAttribute("aria-disabled", "true");
 }
 const target = getLyricsContentElement();
 if (target) {
  target.innerHTML =
    '<div class="line"><div class="english">No lyrics loaded</div></div>';
 }
 updateLyricsNav();
};


const translateSongLines = async (song, { force = false } = {}) => {
 if (!song || !Array.isArray(song.lines)) return;
 const lang = state.translationLang || "en";
 if (!song.translationStatus || typeof song.translationStatus !== "object") {
   song.translationStatus = {};
 }
 if (!force) {
  if (song.translationStatus[lang] === "pending") return;
  if (song.translationStatus[lang] === "done") return;
 }


 song.translationStatus[lang] = "pending";
 const tasks = [];
 if (state.activeId === song.id) {
   setLyricsMeta(song);
 }


 song.lines.forEach((line) => {
   const hanzi = String(line.hanzi || "").trim();
   if (!line.translations || typeof line.translations !== "object") {
     line.translations = {};
   }
  if (force) {
    delete line.translations[lang];
  }
  const existing = line.translations[lang];
  if (existing && !force) {
    line.english = existing;
    return;
  }
   if (!hanzi) {
     line.english = "";
     line.translations[lang] = "";
     return;
   }
   if (!containsHanzi(hanzi)) {
     line.english = hanzi;
     line.translations[lang] = hanzi;
     return;
   }
   line.english = "Translating...";
   tasks.push(async () => {
     const translation = await translateText(hanzi, lang);
     const safeTranslation = translation || "Translation unavailable.";
     line.english = safeTranslation;
     line.translations[lang] = safeTranslation;
   });
 });


 if (state.activeId === song.id) {
   renderLines(song.lines);
   setLyricsMeta(song);
 }


 if (!tasks.length) {
  song.translationStatus[lang] = "done";
  if (state.activeId === song.id) {
   setLyricsMeta(song);
  }
  return;
 }


 await runTranslationQueue(tasks);
 song.translationStatus[lang] = "done";
 if (state.activeId === song.id) {
   renderLines(song.lines);
   setLyricsMeta(song);
 }
};


const setActiveSong = (id, { skipAlbumUpdate = false, forceVideoReload = false } = {}) => {
 const song =
   state.filtered.find((item) => item.id === id) ||
   state.songs.find((item) => item.id === id);
 if (!song) return;

 stopAutoscroll();


 state.activePick = null;
 state.activeId = song.id;
 enableTrendingPreviews();
 const titleCn = song.titleCn || "Song title";
 const titleDisplay = clampTitleDisplay(titleCn);
 const titleMarkup = buildStackMarkup(titleDisplay, {
   plainClass: "title-cn-text",
   stackClass: "title-cn-stack"
 });
 elements.titleCn.innerHTML = titleMarkup || escapeHtml(titleDisplay);
 elements.titlePy.textContent = "";
 elements.titleEn.textContent = clampTitleDisplay(song.titleEn || "");
 const artistMarkup = buildArtistMarkup(song.artist || "", {
   plainClass: "meta-artist",
   stackClass: "meta-artist-stack"
 });
 elements.artist.innerHTML = artistMarkup || "";
 if (!skipAlbumUpdate) {
  updateAlbumCover(song);
 }
 elements.notes.textContent = "";
 markChorusLines(song.lines || []);
 setLyricsMeta(song);
 translateTitleMeaning(song);


 updateYouTubeLink(song, { force: forceVideoReload });
 updateSpotifyLink(song);
 updateAppleMusicLink(song);


 renderLines(song.lines || []);
 translateSongLines(song);


 document.querySelectorAll(".song-card").forEach((card) => {
   card.classList.toggle("active", card.dataset.id === song.id);
 });
 updateLyricsNav();
};


const scrollWithOffset = (element, offset = 10) => {
 if (!element) return;
 element.scrollIntoView({ behavior: "auto", block: "start" });
 window.scrollBy({ top: -offset, left: 0, behavior: "auto" });
};


const scrollToLyrics = () => {
 if (!elements.lyricsSection) return;
 scrollWithOffset(elements.lyricsSection, 10);
};

const scrollToSearchTop = () => {
 if (!elements.searchSection) return;
 const targetTop =
  elements.searchSection.getBoundingClientRect().top + window.pageYOffset;
 window.scrollTo({ top: Math.max(0, targetTop), left: 0, behavior: "auto" });
 window.requestAnimationFrame(() => {
  const nextTop =
   elements.searchSection.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({ top: Math.max(0, nextTop), left: 0, behavior: "auto" });
 });
};


const shouldAutoScrollToLyrics = () => window.innerWidth <= 900;

const introCopyState = {
 originalHtml: null
};

const OPEN_PREF_KEY = "openPref:";
const OPEN_SESSION_KEY = "openSession:";

const getOpenPref = (service) => {
 try {
   return localStorage.getItem(`${OPEN_PREF_KEY}${service}`) || "";
 } catch (error) {
   return "";
 }
};

const setOpenPref = (service, choice) => {
 try {
   localStorage.setItem(`${OPEN_PREF_KEY}${service}`, choice);
 } catch (error) {
   // ignore storage errors
 }
};

const setListenMode = (mode) => {
 if (!mode) return;
 state.listenMode = mode;
 (elements.listenSettings || []).forEach((button) => {
   const isSelected = button.dataset.choice === mode;
   button.classList.toggle("is-selected", isSelected);
   button.setAttribute("aria-pressed", isSelected ? "true" : "false");
 });
};



const getOpenSession = (service) => {
 try {
   return sessionStorage.getItem(`${OPEN_SESSION_KEY}${service}`) === "1";
 } catch (error) {
   return false;
 }
};

const setOpenSession = (service) => {
 try {
   sessionStorage.setItem(`${OPEN_SESSION_KEY}${service}`, "1");
 } catch (error) {
   // ignore storage errors
 }
};

const setOpenOptionsVisible = (service, isVisible) => {
 document.querySelectorAll(".open-options").forEach((element) => {
   if (element.dataset.service !== service) return;
   element.classList.toggle("is-open", isVisible);
   element.setAttribute("aria-hidden", String(!isVisible));
 });
 document.querySelectorAll(".open-toggle").forEach((toggle) => {
   if (toggle.dataset.service !== service) return;
   toggle.classList.toggle("is-open", isVisible);
 });
};

const closeAllOpenOptions = () => {
 document.querySelectorAll(".open-options").forEach((element) => {
   element.classList.remove("is-open");
   element.setAttribute("aria-hidden", "true");
 });
 document.querySelectorAll(".open-toggle").forEach((toggle) => {
   toggle.classList.remove("is-open");
 });
};

const toggleOpenToggles = (isVisible) => {
 document.querySelectorAll(".open-toggle").forEach((toggle) => {
   toggle.classList.toggle("is-hidden", !isVisible);
 });
 if (!isVisible) {
   closeAllOpenOptions();
 }
};

const updateOpenToggleForLink = (link) => {
 if (!link) return;
 const service = link.dataset.service;
 if (!service) return;
 const toggle = document.querySelector(`.open-toggle[data-service="${service}"]`);
 if (!toggle) return;
 const isDisabled = link.classList.contains("is-disabled");
 toggle.classList.toggle("is-hidden", isDisabled);
 if (isDisabled) {
   closeAllOpenOptions();
 }
};

const openWithChoice = (link, choice) => {
 const appHref = link.dataset.appHref || "";
 const webHref = link.dataset.webHref || link.href || "";
 if (choice === "app" && appHref) {
   window.location.href = appHref;
   return;
 }
 if (webHref) {
   window.open(webHref, "_blank", "noopener");
 }
};

const setupOpenOptions = () => {
 if (elements.listenSettings && elements.listenSettings.length) {
   return;
 }
 const linkMap = {
   spotify: elements.spotifyLink,
   youtube: elements.youtubeLink,
   apple: elements.appleMusicLink
 };
 const defaultPrefs = {
   spotify: "app",
   apple: "app",
   youtube: "browser"
 };
 Object.entries(defaultPrefs).forEach(([service, choice]) => {
   setOpenPref(service, choice);
   setOpenSession(service);
 });
 Object.values(linkMap).forEach((link) => {
   if (!link) return;
   const service = link.dataset.service;
   if (!service) return;
   link.addEventListener("click", (event) => {
     if (link.classList.contains("is-disabled")) return;
     const pref = getOpenPref(service);
     const hasSession = getOpenSession(service);
     if (!pref || !hasSession) {
       event.preventDefault();
       setOpenOptionsVisible(service, true);
       return;
     }
     const targetHref = pref === "app" ? link.dataset.appHref : link.dataset.webHref;
     if (targetHref) link.href = targetHref;
     if (pref === "app") {
       event.preventDefault();
       window.location.href = targetHref;
     }
   });
 });

 document.querySelectorAll(".open-toggle").forEach((button) => {
   button.addEventListener("click", (event) => {
     event.preventDefault();
     const service = button.dataset.service;
     if (!service) return;
     const options = document.querySelector(
       `.open-options[data-service="${service}"]`
     );
     const isOpen = options?.classList.contains("is-open");
     setOpenOptionsVisible(service, !isOpen);
   });
 });

 document.querySelectorAll(".open-options .open-option").forEach((button) => {
   button.addEventListener("click", (event) => {
     event.preventDefault();
     const container = button.closest(".open-options");
     const service = container?.dataset.service;
     if (!service) return;
     const choice = button.dataset.choice || "";
     const link = linkMap[service];
     if (!link || !choice) return;
     const targetHref = choice === "app" ? link.dataset.appHref : link.dataset.webHref;
     if (targetHref) {
       link.href = targetHref;
     }
     container.querySelectorAll(".open-option").forEach((option) => {
       option.classList.toggle("is-selected", option === button);
     });
     setOpenPref(service, choice);
     setOpenSession(service);
     setOpenOptionsVisible(service, false);
     openWithChoice(link, choice);
   });
 });

 document.addEventListener("click", (event) => {
   if (
     event.target.closest(".open-options") ||
     event.target.closest(".open-toggle")
   ) {
     return;
   }
   closeAllOpenOptions();
 });

 Object.keys(linkMap).forEach((service) => {
   const pref = getOpenPref(service);
   const options = document.querySelector(
     `.open-options[data-service="${service}"]`
   );
   if (!options) return;
   options.querySelectorAll(".open-option").forEach((button) => {
     button.classList.toggle("is-selected", button.dataset.choice === pref);
   });
 });
};

const setupLanguageSelect = () => {
 if (!elements.languageSelect) return;
 if (
  elements.languageSelect.dataset.ready === "true" &&
  elements.languageSelect.options.length
 ) {
  return;
 }
 elements.languageSelect.innerHTML = LANGUAGE_OPTIONS.map(
  (option) =>
    `<option value="${escapeHtml(option.code)}">${escapeHtml(option.label)}</option>`
 ).join("");
 elements.languageSelect.value = state.translationLang || "en";
 elements.languageSelect.addEventListener("change", () => {
  const nextLang = elements.languageSelect.value || "en";
  if (nextLang === state.translationLang) return;
  state.translationLang = nextLang;
  if (state.activeId) {
   const song =
     state.filtered.find((item) => item.id === state.activeId) ||
     state.songs.find((item) => item.id === state.activeId);
    if (song) {
      renderLines(song.lines || []);
      translateSongLines(song, { force: true });
     }
  }
 });
 elements.languageSelect.dataset.ready = "true";
};

const updateAutoscrollButton = () => {
 if (!elements.autoscrollToggle) return;
 const label = autoscrollState.active ? "Autoscroll on" : "Autoscroll off";
 elements.autoscrollToggle.textContent = label;
 elements.autoscrollToggle.setAttribute(
  "aria-pressed",
  autoscrollState.active ? "true" : "false"
 );
if (elements.autoscrollPauseToggle) {
 const isPaused = autoscrollState.active && autoscrollState.paused;
  elements.autoscrollPauseToggle.textContent = isPaused ? "▶" : "❚❚";
  elements.autoscrollPauseToggle.setAttribute(
   "aria-label",
   isPaused ? "Resume autoscroll" : "Pause autoscroll"
  );
 }
};

const updateAutoscrollControls = () => {
 updateAutoscrollButton();
 const speedWrap = document.querySelector(".autoscroll-speed-wrap");
 if (speedWrap) {
  speedWrap.classList.toggle("is-hidden", !autoscrollState.active);
 }
 const toggleWrap = document.querySelector(".lyrics-scroll-toggle-wrap");
 if (toggleWrap) {
  toggleWrap.classList.toggle("is-hidden", !autoscrollState.active);
  toggleWrap.classList.toggle("is-paused", !!autoscrollState.paused);
 }
 updateLyricsTopVisibility();
};

const stopAutoscroll = () => {
 autoscrollState.active = false;
 autoscrollState.paused = false;
 autoscrollState.manualPaused = false;
 autoscrollState.pauseSnapshot = null;
 autoscrollState.lastTs = 0;
 autoscrollState.scrollPos = 0;
 autoscrollState.lineStartTs = 0;
 autoscrollState.burstStartTs = 0;
 autoscrollState.targetIndex = null;
 if (autoscrollState.rafId) {
  cancelAnimationFrame(autoscrollState.rafId);
  autoscrollState.rafId = null;
 }
 getAutoscrollLines().forEach((line) => {
  line.classList.remove("is-autoscroll-read");
  line.classList.remove("is-autoscroll-active");
  line.style.removeProperty("--line-progress");
 });
 resetAutoscrollLineState();
 updateAutoscrollControls();
};

const resetAutoscrollToStartPaused = () => {
 if (!autoscrollState.active || !elements.lyricsLines) return;
 const lines = getAutoscrollLines();
 if (!lines.length) return;
 autoscrollState.lines = lines;
 autoscrollState.lineIndex = 0;
 autoscrollState.activeLine = lines[0];
 autoscrollState.paused = true;
 autoscrollState.manualPaused = true;
 autoscrollState.pauseSnapshot = null;
 autoscrollState.targetIndex = null;
 autoscrollState.burstDuration = null;
 autoscrollState.phase = "pause";
 autoscrollState.lineStartTs = 0;
 autoscrollState.burstStartTs = 0;
 autoscrollState.lastTs = 0;
 lines.forEach((line, index) => {
  line.classList.remove("is-autoscroll-read");
  line.classList.remove("is-autoscroll-active");
  line.style.removeProperty("--line-progress");
  if (index === 0) {
   line.classList.add("is-autoscroll-active");
   line.style.setProperty("--line-progress", "0%");
  }
 });
 elements.lyricsLines.scrollTop = 0;
 autoscrollState.scrollPos = 0;
 if (autoscrollState.rafId) {
  cancelAnimationFrame(autoscrollState.rafId);
  autoscrollState.rafId = null;
 }
 updateAutoscrollControls();
};

const pauseAutoscroll = (reason = "manual") => {
 if (!autoscrollState.active) return;
 if (reason === "manual") {
  autoscrollState.manualPaused = true;
 }
 autoscrollState.paused = true;
 captureAutoscrollSnapshot();
 if (autoscrollState.rafId) {
  cancelAnimationFrame(autoscrollState.rafId);
  autoscrollState.rafId = null;
 }
 updateAutoscrollControls();
};

const resumeAutoscroll = (reason = "manual") => {
 if (!autoscrollState.active) return;
 if (reason === "manual") {
  autoscrollState.manualPaused = false;
 }
 autoscrollState.paused = false;
 const now = performance.now();
 const snapshot = autoscrollState.pauseSnapshot;
 if (snapshot?.phase === "burst") {
  autoscrollState.phase = "burst";
  const duration =
   autoscrollState.burstDuration ??
   (autoscrollState.targetIndex !== null
    ? AUTOSCROLL_SNAP_MS
    : AUTOSCROLL_BURST_MS);
  autoscrollState.burstStartTs = now - snapshot.progress * duration;
 } else if (snapshot?.phase === "pause") {
  autoscrollState.phase = "pause";
  const dwellMs = getAutoscrollDwellMs();
  autoscrollState.lineStartTs = now - snapshot.progress * dwellMs;
 }
 autoscrollState.pauseSnapshot = null;
 autoscrollState.lastTs = 0;
 if (!autoscrollState.lines.length || !autoscrollState.activeLine) {
  initAutoscrollLines({ alignToLine: false });
 }
 if (!autoscrollState.rafId) {
  autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
 }
 updateAutoscrollControls();
};

const CURATED_LOADING_MESSAGE =
 "Loading songs... this may take 10 seconds the first time";

const setCuratedListsLoading = (isLoading) => {
 const curatedLists = [
  elements.trendingSongsList,
  elements.featuredList,
  elements.popularSongsList,
  elements.randomSongsList
 ];
 curatedLists.forEach((list) => {
  if (!list) return;
  if (isLoading) {
   if (list.childElementCount || list.textContent.trim()) return;
   list.textContent = CURATED_LOADING_MESSAGE;
   list.dataset.loading = "true";
   return;
  }
  if (list.dataset.loading === "true") {
   list.dataset.loading = "";
   if (list.textContent.trim() === CURATED_LOADING_MESSAGE) {
    list.textContent = "";
   }
  }
 });
};

const stepAutoscroll = (timestamp) => {
 if (!autoscrollState.active || autoscrollState.paused || !elements.lyricsLines) {
  return;
 }
 if (!autoscrollState.lines.length) {
  const initialized = initAutoscrollLines({ alignToLine: false });
  if (!initialized) return;
 }
 if (!autoscrollState.lastTs) autoscrollState.lastTs = timestamp;
 const deltaMs = timestamp - autoscrollState.lastTs;
 if (autoscrollState.userHold) {
  if (autoscrollState.phase === "pause" && autoscrollState.lineStartTs) {
   autoscrollState.lineStartTs += deltaMs;
  } else if (autoscrollState.phase === "burst" && autoscrollState.burstStartTs) {
   autoscrollState.burstStartTs += deltaMs;
  }
  autoscrollState.lastTs = timestamp;
  autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
  return;
 }
 if (autoscrollState.phase === "pause") {
  if (!autoscrollState.lineStartTs) autoscrollState.lineStartTs = timestamp;
  const dwellMs = getAutoscrollDwellMs();
  const elapsed = timestamp - autoscrollState.lineStartTs;
  setAutoscrollProgress(elapsed / dwellMs);
  syncAutoscrollReadState();
  if (elapsed >= dwellMs) {
   if (autoscrollState.activeLine) {
    markAutoscrollLineRead(autoscrollState.activeLine);
   }
   if (autoscrollState.lineIndex >= autoscrollState.lines.length - 1) {
    stopAutoscroll();
    return;
   }
   const nextLine = autoscrollState.lines[autoscrollState.lineIndex + 1];
   autoscrollState.phase = "burst";
   autoscrollState.targetIndex = null;
   autoscrollState.burstDuration = null;
   autoscrollState.burstStartTs = timestamp;
   autoscrollState.burstFrom = elements.lyricsLines.scrollTop;
   autoscrollState.burstTo = getLineScrollTopCentered(nextLine);
   setAutoscrollProgress(1);
  }
 } else {
  if (!autoscrollState.burstStartTs) autoscrollState.burstStartTs = timestamp;
  const elapsed = timestamp - autoscrollState.burstStartTs;
  const duration =
   autoscrollState.burstDuration ??
   (autoscrollState.targetIndex !== null
    ? AUTOSCROLL_SNAP_MS
    : AUTOSCROLL_BURST_MS);
  const t = Math.min(1, elapsed / duration);
  const eased = easeInOutCubic(t);
  const nextScroll =
   autoscrollState.burstFrom +
   (autoscrollState.burstTo - autoscrollState.burstFrom) * eased;
  elements.lyricsLines.scrollTop = nextScroll;
  autoscrollState.scrollPos = nextScroll;
  if (t >= 1) {
   elements.lyricsLines.scrollTop = autoscrollState.burstTo;
   autoscrollState.scrollPos = autoscrollState.burstTo;
   const nextIndex = autoscrollState.targetIndex !== null
    ? autoscrollState.targetIndex
    : autoscrollState.lineIndex + 1;
   setAutoscrollActiveLine(nextIndex);
   autoscrollState.targetIndex = null;
   autoscrollState.burstDuration = null;
   autoscrollState.phase = "pause";
   autoscrollState.lineStartTs = timestamp;
   autoscrollState.burstStartTs = 0;
  }
 }
 autoscrollState.lastTs = timestamp;
 autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
};

const startAutoscroll = ({ startFromTop = false, forcePlay = false } = {}) => {
 if (!elements.lyricsLines) return;
 autoscrollState.active = true;
 autoscrollState.paused = forcePlay ? false : !youtubeEmbedState.isPlaying;
 if (forcePlay) {
  autoscrollState.manualPaused = false;
  autoscrollState.pauseSnapshot = null;
 }
 autoscrollState.lastTs = 0;
 autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
 if (!initAutoscrollLines({ alignToLine: true })) {
  autoscrollState.active = false;
  return;
 }
 if (startFromTop) {
  const lines = getAutoscrollLines();
  if (lines.length) {
   elements.lyricsLines.scrollTop = 0;
   autoscrollState.scrollPos = 0;
   autoscrollState.lines = lines;
   autoscrollState.lineIndex = 0;
   setAutoscrollActiveLine(0);
   autoscrollState.lines.forEach((line, index) => {
    if (index !== 0) {
     line.classList.remove("is-autoscroll-read");
     line.classList.remove("is-autoscroll-active");
     line.style.setProperty("--line-progress", "0%");
    }
   });
   clearAutoscrollLineRead(autoscrollState.activeLine);
   autoscrollState.phase = "pause";
   autoscrollState.lineStartTs = 0;
   autoscrollState.burstStartTs = 0;
   autoscrollState.lastTs = 0;
  }
 }
 updateAutoscrollControls();
 if (!autoscrollState.paused) {
  autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
 }
};

const setIntroLoading = (isLoading) => {
 const message = "Loading catalog... this may take 10 seconds the first time";
 if (elements.resultsList) {
   if (isLoading) {
     elements.resultsList.innerHTML =
       `<div class="results-loading">${message}</div>`;
   }
 }
 if (elements.loadingStatus) {
   elements.loadingStatus.textContent = "";
   elements.loadingStatus.style.display = "none";
 }
 if (!elements.introCopy) return;
 if (introCopyState.originalHtml === null) {
  introCopyState.originalHtml = elements.introCopy.innerHTML;
 }
 elements.introCopy.innerHTML = introCopyState.originalHtml;
};

const searchState = {
 debounceId: null
};

const runSearch = (query) => {
 const trimmed = String(query || "").trim();
 if (!trimmed) {
  filterSongs("");
  return;
 }
 if (!state.songsLoaded) {
  ensureSongsLoaded().then((loaded) => {
   if (loaded) {
    filterSongs(trimmed);
   }
  });
  return;
 }
 filterSongs(trimmed);
};

const scheduleSearch = (query, delay = 140) => {
 if (searchState.debounceId) {
  clearTimeout(searchState.debounceId);
 }
 searchState.debounceId = window.setTimeout(() => {
  runSearch(query);
 }, delay);
};

const formatSearchQuery = (value) => {
 const raw = String(value || "").trim();
 if (!raw) return "";
 const base = containsHanzi(raw)
   ? getPinyinFor(raw) || toPinyin(raw) || raw
   : raw;
 return toneStrip(base);
};

const countLyricChars = (lines) =>
 (Array.isArray(lines) ? lines : []).reduce((total, line) => {
   const text = String(line?.hanzi ?? line ?? "");
   return total + text.replace(/\s+/g, "").length;
 }, 0);

const getLyricsLevel = (charCount) => {
 if (charCount <= 300) return "easy";
 if (charCount <= 700) return "medium";
 return "hard";
};

const getTitleMeaning = (song) => {
 if (!song) return "";
 const titleEn = String(song.titleEn || "").trim();
 if (titleEn) return titleEn;
 return String(song.titleMeaning || "").trim();
};

const normalizeLyricKey = (line) => {
 const text = String(line?.hanzi ?? line ?? "");
 if (!text) return "";
 return text
   .replace(/\s+/g, "")
   .replace(/[^A-Za-z0-9\u4e00-\u9fff]+/g, "")
   .toLowerCase();
};

const markChorusLines = (lines) => {
 if (!Array.isArray(lines)) return;
 const counts = new Map();
 lines.forEach((line) => {
   const key = normalizeLyricKey(line);
   if (!key) return;
   counts.set(key, (counts.get(key) || 0) + 1);
 });
 const repeatedKeys = Array.from(counts.entries())
   .filter(([, count]) => count >= 2)
   .sort((a, b) => b[1] - a[1])
   .slice(0, 3)
   .map(([key]) => key);
 const chorusSet = new Set(repeatedKeys);
 lines.forEach((line) => {
   const key = normalizeLyricKey(line);
   line.isChorus = chorusSet.has(key);
 });
};

const MOOD_KEYWORDS = [
 {
   mood: "romantic",
   keywords: [
     "love",
     "heart",
     "kiss",
     "darling",
     "baby",
     "sweet",
     "forever",
     "together"
   ]
 },
 {
   mood: "melancholic",
   keywords: [
     "sad",
     "lonely",
     "alone",
     "tears",
     "cry",
     "pain",
     "goodbye",
     "regret"
   ]
 },
 {
   mood: "nostalgic",
   keywords: [
     "memory",
     "memories",
     "remember",
     "yesterday",
     "past",
     "old",
     "back"
   ]
 },
 {
   mood: "hopeful",
   keywords: [
     "hope",
     "future",
     "tomorrow",
     "light",
     "sunrise",
     "dream",
     "believe"
   ]
 },
 {
   mood: "confident",
   keywords: [
     "strong",
     "power",
     "win",
     "fly",
     "rise",
     "proud",
     "shine"
   ]
 },
 {
   mood: "energetic",
   keywords: [
     "dance",
     "party",
     "move",
     "fire",
     "fast",
     "wild",
     "loud"
   ]
 },
 {
   mood: "peaceful",
   keywords: [
     "calm",
     "quiet",
     "night",
     "soft",
     "breeze",
     "moon",
     "sleep"
   ]
 }
];

const getSongMood = (song) => {
 if (!song || !Array.isArray(song.lines)) return "Unknown";
 const englishLines = song.lines
   .map((line) => String(line?.english || "").trim().toLowerCase())
   .filter(
     (line) =>
       line &&
       line !== "translating..." &&
       line !== "translation unavailable." &&
       !containsHanzi(line)
   );
 if (!englishLines.length) return "Unknown";
 const fullText = englishLines.join(" ");
 let bestMood = "Unknown";
 let bestScore = 0;
 MOOD_KEYWORDS.forEach(({ mood, keywords }) => {
   const score = keywords.reduce(
     (total, keyword) => total + (fullText.includes(keyword) ? 1 : 0),
     0
   );
   if (score > bestScore) {
     bestScore = score;
     bestMood = mood;
   }
 });
 return bestMood;
};

const translateTitleMeaning = async (song) => {
 if (!song) return;
 if (song.titleMeaningStatus === "pending" || song.titleMeaningStatus === "done") {
   return;
 }
 const titleEn = String(song.titleEn || "").trim();
 if (titleEn) {
   song.titleMeaning = titleEn;
   song.titleMeaningStatus = "done";
   return;
 }
 const titleCn = String(song.titleCn || song.title || "").trim();
 if (!titleCn) return;
 song.titleMeaningStatus = "pending";
 const translation = await translateText(titleCn, "en");
 song.titleMeaning = translation || "Translation unavailable.";
 song.titleMeaningStatus = "done";
 if (state.activeId === song.id) {
   setLyricsMeta(song);
 }
};

const setLyricsMeta = (song) => {
 if (!elements.lyricsMeta) return;
 if (!song || !Array.isArray(song.lines)) {
  elements.lyricsMeta.textContent = "";
  toggleOpenToggles(false);
  return;
 }
 const charCount = countLyricChars(song.lines);
 const level = getLyricsLevel(charCount);
 const titleMeaning =
   getTitleMeaning(song) ||
   (song.titleMeaningStatus === "done" ? "Translation unavailable." : "Translating...");
 const hasHanziTitle = containsHanzi(song.titleCn || song.title || "");
 const mood = getSongMood(song);
 const safeMood = escapeHtml(mood);
 const titleMeaningMarkup = hasHanziTitle
   ? `<div class="lyrics-meta-title"><span class="lyrics-meta-label">Title meaning:</span> ${escapeHtml(
       String(titleMeaning).toLowerCase()
     )}</div>`
   : "";
 elements.lyricsMeta.innerHTML = `
   ${titleMeaningMarkup}
   <div class="lyrics-meta-summary"><span class="lyrics-meta-label">Difficulty:</span> ${level} · <span class="lyrics-meta-label">Mood:</span> ${safeMood}</div>
 `;
 if (elements.lyricsTitle) {
   if (elements.lyricsMeta.parentElement !== elements.lyricsTitle) {
     elements.lyricsTitle.appendChild(elements.lyricsMeta);
   }
 }
 toggleOpenToggles(true);
};

const getListFromSection = (section) => {
 if (!section) return null;
 if (section === elements.resultsList) {
  if (state.filtered.length) return state.filtered;
  return getExploreSuggestions().filter((song) => song.id);
 }
 if (section === elements.popularSongsList) return state.topSongs;
 if (section === elements.randomSongsList) return state.randomSongs;
 if (section === elements.memeSongsList) return state.memeSongs;
 if (section === elements.trendingSongsList) {
  return getExploreSuggestions().filter((song) => song.id);
 }
 return null;
};

const getCurrentList = () => {
 const fromSection = getListFromSection(state.lastSection);
 if (fromSection && fromSection.length) return fromSection;
 if (!state.activeId) return [];
 const candidateLists = [
  state.filtered,
  state.topSongs,
  state.randomSongs,
  state.memeSongs,
  getExploreSuggestions().filter((song) => song.id)
 ];
 return (
  candidateLists.find((list) => list?.some((song) => song.id === state.activeId)) ||
  []
 );
};

const updateLyricsNav = () => {
 if (!elements.lyricsPrev || !elements.lyricsNext) return;
 const list = getCurrentList();
 if (!state.activeId || !list.length) {
  elements.lyricsPrev.classList.add("is-hidden");
  elements.lyricsNext.classList.add("is-hidden");
  return;
 }
 const index = list.findIndex((song) => song.id === state.activeId);
 if (index === -1) {
  elements.lyricsPrev.classList.add("is-hidden");
  elements.lyricsNext.classList.add("is-hidden");
  return;
 }
 elements.lyricsPrev.classList.toggle("is-hidden", index <= 0);
 elements.lyricsNext.classList.toggle("is-hidden", index >= list.length - 1);
};

const updateLyricsTopVisibility = () => {
 if (!elements.lyricsTop || !elements.lyricsLines) return;
 const show = !autoscrollState.active && elements.lyricsLines.scrollTop > 2;
 elements.lyricsTop.classList.toggle("is-visible", show);
};

const triggerVideoRefreshSequence = () => {
 if (!elements.youtubeNext || !elements.youtubePrev) return;
 const nextButton = elements.youtubeNext;
 const prevButton = elements.youtubePrev;
 if (nextButton.disabled || prevButton.disabled) return;
 window.setTimeout(() => {
  nextButton.click();
  window.setTimeout(() => {
   prevButton.click();
  }, 60);
 }, 0);
};

const goToAdjacentSong = (direction) => {
 const list = getCurrentList();
 if (!state.activeId || !list.length) return;
 const index = list.findIndex((song) => song.id === state.activeId);
 if (index === -1) return;
 const nextIndex = index + direction;
 if (nextIndex < 0 || nextIndex >= list.length) return;
 const nextSong = list[nextIndex];
 if (!nextSong || !nextSong.id) return;
 setActiveSong(nextSong.id, { forceVideoReload: true });
 triggerVideoRefreshSequence();
};


const setLastSection = (element) => {
 state.lastSection = element || null;
 if (elements.backToSection) {
   elements.backToSection.style.display = state.lastSection ? "inline-flex" : "none";
 }
 updateLyricsNav();
};

const loadAllSongs = async () => {
 await loadFullCatalogScript();
 try {
  const localSongs = getFullSongSource();
  const extraSongs = await loadLocalSongs();
  const mergedSongs = mergeSongLists(localSongs, extraSongs);
  if (mergedSongs.length) {
   window.FULL_SONGS = mergedSongs;
   window.SONGS = mergedSongs;
  } else if (localSongs.length) {
   window.FULL_SONGS = localSongs;
   window.SONGS = localSongs;
  }
 } catch (error) {
  // fallback to local data if local fetch fails
 }

 state.songs = normalizeSongs();
 applyFayeWongOverrides(state.songs);
 applyLyricOverrides(state.songs);
 state.knownArtists = new Set(
  state.songs.map((song) => song.artist).filter(Boolean)
 );
 const legendaryArtists = buildTopArtists(state.songs);
 state.topArtists = legendaryArtists.length
  ? legendaryArtists
  : buildFallbackTopArtists(state.songs);
 updateSearchKeysWithEnglish(state.songs);
 state.topSongs = buildTopSongsForArtists(state.topArtists, state.songs);
 state.randomSongs = pickRandomSongs(state.songs, 25);
 state.exploreSongs = buildTrendingSongs(state.songs);
 state.memeSongs = [];
 renderFeaturedList(state.topArtists);
 renderPopularSongsList(state.topSongs);
 renderRandomSongsList(state.randomSongs);
 renderTrendingSongsList(getExploreSuggestions());
 renderMemeSongsList(state.memeSongs);
};

const ensureSongsLoaded = async () => {
 if (state.songsLoaded) return true;
 if (state.songsLoading) return state.songsLoading;
 state.songsLoading = (async () => {
  setIntroLoading(true);
  try {
   await loadAllSongs();
   state.songsLoaded = true;
   return true;
  } catch (error) {
   return false;
  } finally {
   setIntroLoading(false);
   state.songsLoading = null;
  }
 })();
 return state.songsLoading;
};

const ensureTrendingSeedReady = async () => {
 await loadTrendingSeedScript();
 const seed = getTrendingSeedSongs();
 if (!seed.length) return [];
 const needsRender =
  !state.exploreSongs.length || state.exploreSongs.every((song) => !song.id);
 hydrateTrendingSeed(seed);
 if (needsRender) {
  renderTrendingSongsList(getExploreSuggestions());
 }
 return seed;
};


const filterSongs = (query) => {
 if (!query) {
   state.filtered = [];
   renderResults(state.filtered);
   elements.resultsEmpty.style.display = "none";
   elements.resultsCount.textContent = "";
   elements.resultsTitle.textContent = "Search Artist / Song";
   updateResultsLabel("");
   state.activeId = null;
   renderNoSongChosen();
   return;
 }

 const limit = 100;
 const takeFirstMatches = (predicate) => {
  const matches = [];
  for (const song of state.songs) {
   if (predicate(song)) {
    matches.push(song);
    if (matches.length >= limit) break;
   }
  }
  return matches;
 };

 const artistMatch = findArtistMatch(query);
 if (artistMatch) {
   state.filtered = takeFirstMatches((song) => song.artist === artistMatch);
 } else {
   const normalized = toneStrip(query);
   const tokens = normalized.split(" ").filter(Boolean);
   state.filtered = takeFirstMatches((song) => {
     if (containsHanzi(query)) {
       const simplifiedQuery = ensureSimplified(query);
       return (
         song.titleCn.includes(simplifiedQuery) || song.artist.includes(simplifiedQuery)
       );
     }
     if (!tokens.length) return false;
     return tokens.every((token) => song.searchKey.includes(token));
   });
 }


 renderResults(state.filtered);
 elements.resultsTitle.textContent = "Search Artist / Song";
 if (state.filtered.length) {
   setActiveSong(state.filtered[0].id);
 }
 updateResultsLabel(query);
};


const init = async () => {
 setIntroLoading(true);
 try {
  await loadTrendingSeedScript();
  const trendingSeedPayload = getTrendingSeedPayload();
  const trendingSeed = getTrendingSeedSongs();
  if (trendingSeedPayload.length) {
   window.SONGS = trendingSeedPayload;
  }

  state.songs = normalizeSongs();
  if (!state.songs.length && trendingSeed.length) {
   state.songs = trendingSeed;
  }
  applyFayeWongOverrides(state.songs);
  updateSearchKeysWithEnglish(state.songs);
  state.knownArtists = new Set(
   state.songs.map((song) => song.artist).filter(Boolean)
  );
  state.topArtists = [];
  state.topSongs = [];
  state.randomSongs = [];
  state.exploreSongs = trendingSeed.length
   ? trendingSeed
   : buildTrendingSongs(state.songs);
  state.memeSongs = [];
  renderFeaturedList(state.topArtists);
  renderPopularSongsList(state.topSongs);
  renderRandomSongsList(state.randomSongs);
  renderTrendingSongsList(getExploreSuggestions());
  renderMemeSongsList(state.memeSongs);
  renderNoSongChosen();
  toggleOpenToggles(false);
  filterSongs("");
  setupOpenOptions();
  setupLanguageSelect();
  setupAlbumSymbols();
 } finally {
  setIntroLoading(false);
 }
};


setupLanguageSelect();
init();


const refreshDisplay = ({ skipAlbumUpdate = false } = {}) => {
 renderFeaturedList(state.topArtists);
 renderPopularSongsList(state.topSongs);
 renderRandomSongsList(state.randomSongs);
 renderTrendingSongsList(getExploreSuggestions());
 renderMemeSongsList(state.memeSongs);
 renderResults(state.filtered);
 updateResultsLabel(elements.searchInput.value.trim());
 if (state.activeId) {
   setActiveSong(state.activeId, { skipAlbumUpdate });
 }
};


if (elements.modeSelect) {
 elements.modeSelect.value = state.scriptMode || "simplified";
 elements.modeSelect.addEventListener("change", () => {
  const nextMode = elements.modeSelect.value === "traditional" ? "traditional" : "simplified";
  if (nextMode === state.scriptMode) return;
  state.scriptMode = nextMode;
  refreshDisplay({ skipAlbumUpdate: true });
 });
}

if (elements.youtubeToggle) {
 elements.youtubeToggle.addEventListener("click", () => {
  if (!youtubeEmbedState.currentVideoId) return;
  const nextIsPlaying = !youtubeEmbedState.isPlaying;
  sendYouTubeCommand(nextIsPlaying ? "playVideo" : "pauseVideo");
  youtubeEmbedState.isPlaying = nextIsPlaying;
  setYouTubeToggleState(true, youtubeEmbedState.isPlaying);
 });
}

if (elements.youtubeNext) {
 elements.youtubeNext.addEventListener("click", () => {
  if (!youtubeEmbedState.videoIds.length) return;
  resetAutoscrollToStartPaused();
  const nextIndex =
    (youtubeEmbedState.currentIndex + 1) % youtubeEmbedState.videoIds.length;
  const nextId = youtubeEmbedState.videoIds[nextIndex];
  youtubeEmbedState.currentIndex = nextIndex;
  setYouTubeVideoById(nextId);
 });
}

if (elements.forceAutoscroll) {
 elements.forceAutoscroll.addEventListener("click", () => {
  if (!autoscrollState.active) {
   startAutoscroll();
  }
  autoscrollState.paused = false;
  autoscrollState.lastTs = 0;
  if (!autoscrollState.rafId) {
   autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
  }
  setYouTubeSkipState(true);
 });
}

if (elements.youtubePrev) {
 elements.youtubePrev.addEventListener("click", () => {
  if (!youtubeEmbedState.videoIds.length) return;
  resetAutoscrollToStartPaused();
  const nextIndex =
    (youtubeEmbedState.currentIndex - 1 + youtubeEmbedState.videoIds.length) %
    youtubeEmbedState.videoIds.length;
  const nextId = youtubeEmbedState.videoIds[nextIndex];
  youtubeEmbedState.currentIndex = nextIndex;
  setYouTubeVideoById(nextId);
 });
}

if (elements.lyricsPrev) {
 elements.lyricsPrev.addEventListener("click", () => {
  goToAdjacentSong(-1);
 });
}

if (elements.lyricsNext) {
 elements.lyricsNext.addEventListener("click", () => {
  goToAdjacentSong(1);
 });
}

const seekYouTubeBy = (deltaSeconds) => {
 if (!youtubeEmbedState.currentVideoId) return;
 const wasPlaying = youtubeEmbedState.isPlaying;
 const baseTime = Number.isFinite(youtubeEmbedState.currentTime)
  ? youtubeEmbedState.currentTime
  : 0;
 const target = Math.max(0, baseTime + deltaSeconds);
 sendYouTubeCommandWithArgs("seekTo", [target, true]);
 if (!wasPlaying) {
  sendYouTubeCommand("pauseVideo");
 }
};

if (elements.youtubeBack5) {
 elements.youtubeBack5.addEventListener("click", () => {
  seekYouTubeBy(-5);
 });
}

if (elements.youtubeForward5) {
 elements.youtubeForward5.addEventListener("click", () => {
  seekYouTubeBy(5);
 });
}

if (elements.youtubeBack1) {
 elements.youtubeBack1.addEventListener("click", () => {
  if (autoscrollState.paused) return;
  jumpAutoscrollLine(-1);
  autoscrollState.lastSkipWasBack = true;
 });
}

if (elements.youtubeForward1) {
 elements.youtubeForward1.addEventListener("click", () => {
  if (autoscrollState.paused) return;
  jumpAutoscrollLine(1);
  autoscrollState.lastSkipWasBack = false;
 });
}

document.addEventListener("click", (event) => {
 if (event.target.closest("#youtubeBack1")) return;
 autoscrollState.lastSkipWasBack = false;
}, true);

if (elements.youtubeEmbed) {
 elements.youtubeEmbed.addEventListener("load", () => {
  requestYouTubeStateUpdates();
 });
}

if (elements.autoscrollPauseToggle) {
 elements.autoscrollPauseToggle.addEventListener("click", () => {
  if (!autoscrollState.active) return;
  if (autoscrollState.paused) {
   resumeAutoscroll("manual");
  } else {
   pauseAutoscroll("manual");
  }
 });
}

(() => {
 let lastTouchEnd = 0;
 document.addEventListener("touchend", (event) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
   event.preventDefault();
  }
  lastTouchEnd = now;
 }, { passive: false });
})();

const stopLyricsScrollPropagation = (button) => {
 if (!button) return;
 button.addEventListener("touchstart", (event) => {
  event.stopPropagation();
 }, { passive: true });
 button.addEventListener("touchend", (event) => {
  event.stopPropagation();
 }, { passive: true });
};

stopLyricsScrollPropagation(elements.youtubeBack1);
stopLyricsScrollPropagation(elements.youtubeForward1);
stopLyricsScrollPropagation(elements.autoscrollPauseToggle);

window.addEventListener("message", (event) => {
 if (
  event.origin !== "https://www.youtube.com" &&
  event.origin !== "https://www.youtube-nocookie.com"
 ) {
  return;
 }
 let data = event.data;
 if (typeof data === "string") {
  try {
   data = JSON.parse(data);
  } catch (error) {
   return;
  }
 }
 if (!data) return;
 let nextState = null;
 if (data.event === "onStateChange") {
  nextState = Number(data.info);
 } else if (data.event === "infoDelivery") {
  nextState = Number(data.info?.playerState);
  if (typeof data.info?.currentTime === "number") {
   youtubeEmbedState.currentTime = data.info.currentTime;
  }
 }
 if (nextState === null || Number.isNaN(nextState)) return;
 if (nextState === 1) {
  youtubeEmbedState.isPlaying = true;
  youtubeEmbedState.hasStarted = true;
  setYouTubeToggleState(true, true);
  setYouTubeSkipState(true);
 } else if (nextState === 2 || nextState === 0) {
  youtubeEmbedState.isPlaying = false;
  setYouTubeToggleState(true, false);
  if (youtubeEmbedState.hasStarted) {
   setYouTubeSkipState(true);
  } else {
   setYouTubeSkipState(false);
  }
 }
});

if (elements.autoscrollSpeed) {
 const initialSpeed = Number(elements.autoscrollSpeed.value);
 if (!Number.isNaN(initialSpeed) && initialSpeed > 0) {
  autoscrollState.speed = initialSpeed;
 }
 elements.autoscrollSpeed.addEventListener("input", () => {
  const nextSpeed = Number(elements.autoscrollSpeed.value);
  if (Number.isNaN(nextSpeed)) return;
  autoscrollState.speed = Math.max(20, nextSpeed);
 });
}

if (elements.autoscrollToggle) {
 elements.autoscrollToggle.addEventListener("click", () => {
  if (autoscrollState.active) {
   stopAutoscroll();
   return;
  }
  startAutoscroll({ startFromTop: true, forcePlay: true });
 });
 updateAutoscrollControls();
}

const getPreviewEntry = (event) =>
 event.target.closest(".song-preview");

const maybeStartPreview = (entry) => {
 if (!entry) return;
 const query = entry.dataset.previewQuery || "";
 if (!query) return;
 if (previewState.activeEntry === entry) return;
 const cached = previewCache.get(query);
 if (cached) {
  startPreviewPlaybackFromIds(query, cached);
 } else {
  startPreviewPlayback(query);
 }
 previewState.activeEntry = entry;
 entry.classList.add("is-previewing");
 if (
  entry.classList.contains("suggestion-item") ||
  (entry.classList.contains("song-card") && !entry.classList.contains("is-fallback"))
 ) {
  enableTrendingPreviews();
 }
};

document.addEventListener("pointerover", (event) => {
 if (event.pointerType && event.pointerType !== "mouse") return;
 const preview = getPreviewEntry(event);
 if (!preview) return;
 const entry = preview.closest(".song-card, .suggestion-item");
 if (!entry) return;
 maybeStartPreview(entry);
});

document.addEventListener("pointerout", (event) => {
 if (event.pointerType && event.pointerType !== "mouse") return;
 const preview = getPreviewEntry(event);
 if (!preview) return;
 if (preview.contains(event.relatedTarget)) return;
 stopPreviewPlayback();
});

document.addEventListener("pointerdown", (event) => {
 if (event.pointerType && event.pointerType !== "touch") return;
 const preview = getPreviewEntry(event);
 if (!preview) return;
 const entry = preview.closest(".song-card, .suggestion-item");
 if (!entry) return;
 maybeStartPreview(entry);
});

document.addEventListener("pointerup", (event) => {
 if (event.pointerType && event.pointerType !== "touch") return;
 stopPreviewPlayback();
});

document.addEventListener("pointercancel", (event) => {
 if (event.pointerType && event.pointerType !== "touch") return;
 stopPreviewPlayback();
});

document.addEventListener("touchstart", (event) => {
 const entry = getPreviewEntry(event);
 if (!entry) return;
 maybeStartPreview(entry);
}, { passive: true });

document.addEventListener("touchend", () => {
 stopPreviewPlayback();
}, { passive: true });

document.addEventListener("touchcancel", () => {
 stopPreviewPlayback();
}, { passive: true });

if (elements.lyricsLines) {
 let scrollStopTimer = null;
 const holdStart = () => {
  if (!autoscrollState.active) return;
  autoscrollState.userHold = true;
  if (!autoscrollState.paused) {
   pauseAutoscroll("scroll");
  }
 };
 const holdEnd = () => {
  if (!autoscrollState.active) return;
  autoscrollState.userHold = false;
  autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
  if (scrollStopTimer) {
   clearTimeout(scrollStopTimer);
  }
  scrollStopTimer = window.setTimeout(() => {
   if (!autoscrollState.active) return;
   if (autoscrollState.paused && !autoscrollState.manualPaused) {
    resumeAutoscroll("scroll");
   }
  }, 140);
 };
 elements.lyricsLines.addEventListener("touchstart", holdStart, { passive: true });
 elements.lyricsLines.addEventListener("touchend", holdEnd, { passive: true });
 elements.lyricsLines.addEventListener("touchcancel", holdEnd, { passive: true });
 elements.lyricsLines.addEventListener("wheel", () => {
  if (!autoscrollState.active) return;
  if (!autoscrollState.paused) {
   pauseAutoscroll("scroll");
  }
  autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
  if (scrollStopTimer) {
   clearTimeout(scrollStopTimer);
  }
  scrollStopTimer = window.setTimeout(() => {
   if (!autoscrollState.active) return;
   if (autoscrollState.paused && !autoscrollState.manualPaused) {
    resumeAutoscroll("scroll");
   }
  }, 140);
 }, { passive: true });
 elements.lyricsLines.addEventListener("touchmove", () => {
  if (!autoscrollState.active) return;
  autoscrollState.userHold = true;
  autoscrollState.scrollPos = elements.lyricsLines.scrollTop;
 }, { passive: true });
}


if (elements.searchHelpToggle && elements.sectionHelp) {
 elements.searchHelpToggle.addEventListener("click", () => {
   const isHidden = elements.sectionHelp.style.display === "none";
   elements.sectionHelp.style.display = isHidden ? "block" : "none";
   elements.searchHelpToggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
 });
}

if (elements.learnMoreToggle && elements.learnMore) {
 const setLearnMoreState = (isOpen) => {
   elements.learnMore.classList.toggle("is-collapsed", !isOpen);
   elements.learnMoreToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
   const label = isOpen ? "Close" : "Learn more";
   const textEl = elements.learnMoreToggle.querySelector(".learn-more-text");
   if (textEl) {
     textEl.textContent = label;
   } else {
     elements.learnMoreToggle.textContent = label;
   }
 };
 setLearnMoreState(true);
 elements.learnMoreToggle.addEventListener("click", () => {
   const isCollapsed = elements.learnMore.classList.contains("is-collapsed");
   setLearnMoreState(isCollapsed);
 });
}

if (elements.curatedToggle && elements.suggestionsPane) {
 const setCuratedState = (isOpen) => {
   const currentScroll = window.scrollY;
   elements.suggestionsPane.classList.toggle("is-collapsed", !isOpen);
   elements.curatedToggle.setAttribute("aria-pressed", isOpen ? "true" : "false");
   elements.curatedToggle.textContent = isOpen
     ? "Hide lists"
     : "Show lists";
   if (isOpen && !state.songsLoaded) {
    setCuratedListsLoading(true);
    ensureSongsLoaded().then((loaded) => {
     setCuratedListsLoading(false);
     if (loaded) {
      refreshDisplay({ skipAlbumUpdate: true });
     }
    });
   }
   window.requestAnimationFrame(() => {
     window.scrollTo({ top: currentScroll, left: 0, behavior: "auto" });
   });
 };
 setCuratedState(false);
 elements.curatedToggle.addEventListener("click", () => {
   const isCollapsed = elements.suggestionsPane.classList.contains("is-collapsed");
   setCuratedState(isCollapsed);
 });
}

if (elements.faqPanel) {
 elements.faqPanel.classList.add("is-open");
 elements.faqPanel.setAttribute("aria-hidden", "false");
 if (elements.faqToggle) {
  elements.faqToggle.setAttribute("aria-expanded", "true");
 }
}

if (elements.listenSettings && elements.listenSettings.length) {
 setListenMode(state.listenMode);
 elements.listenSettings.forEach((button) => {
   button.addEventListener("click", () => {
     const mode = button.dataset.choice || "app";
     setListenMode(mode);
     ["spotify", "youtube", "apple"].forEach((service) => {
       setOpenPref(service, mode);
       setOpenSession(service);
     });
   });
 });
}

if (elements.listenToggle && elements.listenPanel) {
 elements.listenToggle.addEventListener("click", () => {
   const isOpen = elements.listenToggle.getAttribute("aria-expanded") === "true";
   elements.listenToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
   elements.listenPanel.classList.toggle("is-collapsed", isOpen);
 });
}

const listenLinkHandler = (event) => {
 const link = event.currentTarget;
 if (!link || link.classList.contains("is-disabled")) return;
 const mode = state.listenMode || "app";
 const targetHref = mode === "app" ? link.dataset.appHref : link.dataset.webHref;
 if (!targetHref) return;
 event.preventDefault();
 if (mode === "app") {
   window.location.href = targetHref;
 } else {
   window.open(targetHref, "_blank", "noopener");
 }
};

if (elements.spotifyLink) {
 elements.spotifyLink.addEventListener("click", listenLinkHandler);
}
if (elements.youtubeLink) {
 elements.youtubeLink.addEventListener("click", listenLinkHandler);
}
if (elements.appleMusicLink) {
 elements.appleMusicLink.addEventListener("click", listenLinkHandler);
}



if (elements.searchBtn) {
 elements.searchBtn.addEventListener("click", () => {
   runSearch(elements.searchInput.value);
 });
}

if (elements.searchInput) {
 elements.searchInput.addEventListener("input", () => {
  scheduleSearch(elements.searchInput.value);
 });
 elements.searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  if (searchState.debounceId) {
   clearTimeout(searchState.debounceId);
  }
  runSearch(elements.searchInput.value);
 });
}


elements.clearBtn.addEventListener("click", () => {
 elements.searchInput.value = "";
 state.filtered = [];
 renderResults(state.filtered);
 elements.resultsEmpty.style.display = "none";
 elements.resultsCount.textContent = "";
 elements.resultsTitle.textContent = "Search Artist / Song";
 updateResultsLabel("");
 if (elements.resultsList) {
  elements.resultsList.scrollTop = 0;
 }
});


elements.resultsList.addEventListener("click", (event) => {
  const loadButton = event.target.closest("#loadCatalogButton");
  if (loadButton) {
   setIntroLoading(true);
   ensureSongsLoaded().then((loaded) => {
    setIntroLoading(false);
    if (loaded) {
     const query = elements.searchInput?.value || "";
     filterSongs(query);
    }
   });
   return;
  }
  const card = event.target.closest(".song-card");
  if (!card) return;
  const songId = card.dataset.id || "";
 if (songId) {
   setActiveSong(songId);
   setLastSection(elements.resultsList);
   if (elements.lyricsSection) {
     elements.lyricsSection.scrollIntoView({ behavior: "auto", block: "start" });
     window.scrollBy({ top: -10, left: 0, behavior: "auto" });
   }
   return;
 }
 const fallbackTitle = card.dataset.title || "";
 if (!fallbackTitle) return;
 const query = formatSearchQuery(fallbackTitle);
 elements.searchInput.value = query;
 filterSongs(query);
 setLastSection(elements.resultsList);
});

document.addEventListener("keydown", (event) => {
 const target = event.target;
 if (!target || !target.classList) {
   return;
 }
 if (event.key !== "Enter" && event.key !== " ") return;
});


if (elements.songList) {
 elements.songList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const item = event.target.closest("[data-song-id]");
   if (!item) return;
   const song = state.songs.find((songEntry) => songEntry.id === item.dataset.songId);
   if (!song) return;
   setActiveSong(song.id);
   setLastSection(elements.songList);
   scrollToLyrics();
 });
}


if (elements.featuredList) {
 elements.featuredList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const artistItem = event.target.closest("[data-artist]");
   if (artistItem) {
     const artist = artistItem.dataset.artist;
     const query = formatSearchQuery(artist);
     if (elements.searchInput) {
      elements.searchInput.value = query;
      elements.searchInput.focus();
      elements.searchInput.click();
     }
     runSearch(query);
     setLastSection(elements.featuredList);
     scrollWithOffset(elements.searchSection, 10);
     return;
    }
  });
}


if (elements.popularSongsList) {
 elements.popularSongsList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const item = event.target.closest("[data-song-id]");
   if (!item) return;
   const song = state.songs.find((songEntry) => songEntry.id === item.dataset.songId);
   if (!song) return;
   setActiveSong(song.id);
   setLastSection(elements.popularSongsList);
   scrollToLyrics();
 });
}


if (elements.randomSongsList) {
 elements.randomSongsList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const item = event.target.closest("[data-song-id]");
   if (!item) return;
   const song = state.songs.find((songEntry) => songEntry.id === item.dataset.songId);
   if (!song) return;
   setActiveSong(song.id);
   setLastSection(elements.randomSongsList);
   scrollToLyrics();
 });
}


if (elements.randomRefresh) {
 elements.randomRefresh.addEventListener("click", () => {
   state.randomSongs = pickRandomSongs(state.songs, 25);
   renderRandomSongsList(state.randomSongs);
 });
}

if (elements.trendingSongsList) {
 elements.trendingSongsList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const item = event.target.closest("[data-song-id], [data-title]");
   if (!item) return;
   const songId = item.dataset.songId || "";
   if (songId) {
     const song = state.songs.find((songEntry) => songEntry.id === songId);
     if (!song) return;
     setActiveSong(song.id);
     setLastSection(elements.trendingSongsList);
     scrollToLyrics();
     return;
   }
   const fallbackTitle = item.dataset.title || "";
   if (!fallbackTitle) return;
   ensureTrendingSeedReady().then(() => {
    const fallbackKey = toneStrip(fallbackTitle);
    const match = state.songs.find((songEntry) => {
     const titleCn = songEntry.titleCn || songEntry.title || "";
     if (titleCn === fallbackTitle) return true;
     const titlePy = songEntry.titlePy || toPinyin(titleCn);
     return fallbackKey && toneStrip(titlePy) === fallbackKey;
    });
    if (match) {
     setActiveSong(match.id);
     setLastSection(elements.trendingSongsList);
     scrollToLyrics();
     return;
    }
    const query = formatSearchQuery(fallbackTitle);
    elements.searchInput.value = query;
    filterSongs(query);
    setLastSection(elements.trendingSongsList);
    if (state.filtered.length) {
     scrollToLyrics();
    }
   });
 });
}


if (elements.memeSongsList) {
 elements.memeSongsList.addEventListener("click", (event) => {
   if (handleSpotifyMiniAction(event) || handleYouTubeMiniAction(event) || handleAppleMiniAction(event)) return;
   const item = event.target.closest("[data-song-id]");
   if (!item) return;
   const song = state.songs.find((songEntry) => songEntry.id === item.dataset.songId);
   if (!song) return;
   setActiveSong(song.id);
   setLastSection(elements.memeSongsList);
   scrollToLyrics();
 });
}


if (elements.backToSection) {
 elements.backToSection.addEventListener("click", () => {
   if (!state.lastSection) return;
   scrollWithOffset(state.lastSection, 40);
 });
}

if (elements.lyricsTop) {
 elements.lyricsTop.addEventListener("click", () => {
  if (!elements.lyricsLines) return;
  const scrollToTop = () => {
   if (typeof elements.lyricsLines.scrollTo === "function") {
    elements.lyricsLines.scrollTo({ top: 0, behavior: "smooth" });
    return;
   }
   elements.lyricsLines.scrollTop = 0;
  };
  if (autoscrollState.active) {
   initAutoscrollLines({ alignToLine: false });
   autoscrollState.lineIndex = 0;
   setAutoscrollActiveLine(0);
   clearAutoscrollLineRead(autoscrollState.activeLine);
   autoscrollState.lines.forEach((line) => {
    if (line !== autoscrollState.activeLine) {
     line.classList.remove("is-autoscroll-read");
     line.style.removeProperty("--line-progress");
    }
   });
   scrollToTop();
   autoscrollState.scrollPos = 0;
   autoscrollState.phase = "pause";
   autoscrollState.lineStartTs = 0;
   autoscrollState.burstStartTs = 0;
   autoscrollState.lastTs = 0;
   if (!autoscrollState.rafId) {
    autoscrollState.rafId = requestAnimationFrame(stepAutoscroll);
   }
   return;
  }
  scrollToTop();
  autoscrollState.scrollPos = 0;
  autoscrollState.lastTs = 0;
 });
}

if (elements.lyricsLines) {
 elements.lyricsLines.addEventListener("scroll", updateLyricsTopVisibility);
 updateLyricsTopVisibility();
}
