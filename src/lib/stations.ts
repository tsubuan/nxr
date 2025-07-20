const stations = [
  {
    "id": 1,
    "code": "HBC",
    "name": "HBCラジオ",
    "area": "JP1",
    "banner": "http://radiko.jp/res/banner/HBC/20160908091323.png",
    "href": "https://www.hbc.co.jp"
  },
  {
    "id": 2,
    "code": "STV",
    "name": "STVラジオ",
    "area": "JP1",
    "banner": "http://radiko.jp/res/banner/STV/20230731112934.jpg",
    "href": "https://www.stv.jp"
  },
  {
    "id": 3,
    "code": "AIR-G",
    "name": "AIR-G'(FM北海道)",
    "area": "JP1",
    "banner": "http://radiko.jp/res/banner/AIR-G/20200828145049.png",
    "href": "https://www.air-g.co.jp/"
  },
  {
    "id": 4,
    "code": "NORTHWAVE",
    "name": "FM NORTH WAVE",
    "area": "JP1",
    "banner": "http://radiko.jp/res/banner/NORTHWAVE/20150731161543.png",
    "href": "https://www.fmnorth.co.jp/"
  },
  {
    "id": 5,
    "code": "RAB",
    "name": "RAB青森放送",
    "area": "JP2",
    "banner": "http://radiko.jp/res/banner/RAB/20140916175044.png",
    "href": "https://www.rab.co.jp/"
  },
  {
    "id": 6,
    "code": "AFB",
    "name": "エフエム青森",
    "area": "JP2",
    "banner": "http://radiko.jp/res/banner/AFB/20170313163943.png",
    "href": "https://www.afb.co.jp/"
  },
  {
    "id": 7,
    "code": "IBC",
    "name": "IBCラジオ",
    "area": "JP3",
    "banner": "http://radiko.jp/res/banner/IBC/20180405204944.png",
    "href": "https://www.ibc.co.jp/radio/"
  },
  {
    "id": 8,
    "code": "FMI",
    "name": "エフエム岩手",
    "area": "JP3",
    "banner": "http://radiko.jp/res/banner/FMI/20160928162653.png",
    "href": "http://www.fmii.co.jp/"
  },
  {
    "id": 9,
    "code": "TBC",
    "name": "TBCラジオ",
    "area": "JP4",
    "banner": "http://radiko.jp/res/banner/TBC/20210121115531.jpg",
    "href": "http://www.tbc-sendai.co.jp/02radio/"
  },
  {
    "id": 10,
    "code": "DATEFM",
    "name": "Date fm エフエム仙台",
    "area": "JP4",
    "banner": "http://radiko.jp/res/banner/DATEFM/20200423150841.jpg",
    "href": "http://www.datefm.co.jp/"
  },
  {
    "id": 11,
    "code": "ABS",
    "name": "ABSラジオ",
    "area": "JP5",
    "banner": "http://radiko.jp/res/banner/ABS/20170523122815.png",
    "href": "https://www.akita-abs.co.jp/"
  },
  {
    "id": 12,
    "code": "AFM",
    "name": "エフエム秋田",
    "area": "JP5",
    "banner": "http://radiko.jp/res/banner/AFM/banner.png",
    "href": "http://www.fm-akita.co.jp/"
  },
  {
    "id": 13,
    "code": "YBC",
    "name": "YBC山形放送",
    "area": "JP6",
    "banner": "http://radiko.jp/res/banner/YBC/20191220163403.png",
    "href": "https://www.ybc.co.jp/"
  },
  {
    "id": 14,
    "code": "RFM",
    "name": "Rhythm Station エフエム山形",
    "area": "JP6",
    "banner": "http://radiko.jp/res/banner/RFM/20200401145756.png",
    "href": "http://www.rfm.co.jp/"
  },
  {
    "id": 15,
    "code": "RFC",
    "name": "RFCラジオ福島",
    "area": "JP7",
    "banner": "http://radiko.jp/res/banner/RFC/banner.png",
    "href": "http://www.rfc.jp/"
  },
  {
    "id": 16,
    "code": "FMF",
    "name": "ふくしまFM",
    "area": "JP7",
    "banner": "http://radiko.jp/res/banner/FMF/20201001013302.JPEG",
    "href": "http://www.fmf.co.jp/"
  },
  {
    "id": 17,
    "code": "JOIK",
    "name": "NHKラジオ第1(札幌)",
    "area": "JP1",
    "banner": "http://radiko.jp/res/banner/JOIK/20180412101601.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 18,
    "code": "JOHK",
    "name": "NHKラジオ第1(仙台)",
    "area": "JP4",
    "banner": "http://radiko.jp/res/banner/JOHK/20170922183913.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 19,
    "code": "TBS",
    "name": "TBSラジオ",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/TBS/20200331114320.jpg",
    "href": "https://www.tbsradio.jp/"
  },
  {
    "id": 20,
    "code": "QRR",
    "name": "文化放送",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/QRR/20240423144553.png",
    "href": "http://www.joqr.co.jp/"
  },
  {
    "id": 21,
    "code": "LFR",
    "name": "ニッポン放送",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/LFR/20200423102824.jpg",
    "href": "http://www.1242.com/"
  },
  {
    "id": 22,
    "code": "INT",
    "name": "interfm",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/INT/20220401035523.jpg",
    "href": "https://www.interfm.co.jp/"
  },
  {
    "id": 23,
    "code": "FMT",
    "name": "TOKYO FM",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/FMT/20220512162447.jpg",
    "href": "https://www.tfm.co.jp/"
  },
  {
    "id": 24,
    "code": "FMJ",
    "name": "J-WAVE",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/FMJ/20150403151103.jpg",
    "href": "https://www.j-wave.co.jp/"
  },
  {
    "id": 25,
    "code": "JORF",
    "name": "ラジオ日本",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/JORF/20210226162543.png",
    "href": "http://www.jorf.co.jp/"
  },
  {
    "id": 26,
    "code": "BAYFM78",
    "name": "BAYFM78",
    "area": "JP12",
    "banner": "http://radiko.jp/res/banner/BAYFM78/20240314013642.jpeg",
    "href": "http://www.bayfm.co.jp/"
  },
  {
    "id": 27,
    "code": "NACK5",
    "name": "NACK5",
    "area": "JP11",
    "banner": "http://radiko.jp/res/banner/NACK5/20160929170327.jpg",
    "href": "https://www.nack5.co.jp/"
  },
  {
    "id": 28,
    "code": "YFM",
    "name": "FMヨコハマ",
    "area": "JP14",
    "banner": "http://radiko.jp/res/banner/YFM/20110922163525.png",
    "href": "https://www.fmyokohama.co.jp/"
  },
  {
    "id": 29,
    "code": "IBS",
    "name": "LuckyFM 茨城放送",
    "area": "JP8",
    "banner": "http://radiko.jp/res/banner/IBS/20220111154553.jpg",
    "href": "https://www.ibs-radio.com/"
  },
  {
    "id": 30,
    "code": "CRT",
    "name": "CRT栃木放送",
    "area": "JP9",
    "banner": "http://radiko.jp/res/banner/CRT/20161012200917.png",
    "href": "http://www.crt-radio.co.jp/"
  },
  {
    "id": 31,
    "code": "RADIOBERRY",
    "name": "RADIO BERRY",
    "area": "JP9",
    "banner": "http://radiko.jp/res/banner/RADIOBERRY/20110922162932.png",
    "href": "http://www.berry.co.jp/"
  },
  {
    "id": 32,
    "code": "FMGUNMA",
    "name": "FM GUNMA",
    "area": "JP10",
    "banner": "http://radiko.jp/res/banner/FMGUNMA/20170413110757.png",
    "href": "https://www.fmgunma.com"
  },
  {
    "id": 33,
    "code": "JOAK",
    "name": "NHKラジオ第1(東京)",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/JOAK/20170922183839.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 34,
    "code": "BSN",
    "name": "BSNラジオ",
    "area": "JP15",
    "banner": "http://radiko.jp/res/banner/BSN/20220428163140.jpg",
    "href": "https://www.ohbsn.com/radio/"
  },
  {
    "id": 35,
    "code": "FMNIIGATA",
    "name": "FM NIIGATA",
    "area": "JP15",
    "banner": "http://radiko.jp/res/banner/FMNIIGATA/20181016121920.jpg",
    "href": "https://www.fmniigata.com/"
  },
  {
    "id": 36,
    "code": "KNB",
    "name": "KNBラジオ",
    "area": "JP16",
    "banner": "http://radiko.jp/res/banner/KNB/20230922095147.png",
    "href": "https://www.knb.ne.jp/radio/"
  },
  {
    "id": 37,
    "code": "FMTOYAMA",
    "name": "FMとやま",
    "area": "JP16",
    "banner": "http://radiko.jp/res/banner/FMTOYAMA/20190129155355.JPG",
    "href": "http://www.fmtoyama.co.jp/"
  },
  {
    "id": 38,
    "code": "MRO",
    "name": "MROラジオ",
    "area": "JP17",
    "banner": "http://radiko.jp/res/banner/MRO/20160909100655.jpg",
    "href": "https://www.mro.co.jp/radio/"
  },
  {
    "id": 39,
    "code": "HELLOFIVE",
    "name": "エフエム石川",
    "area": "JP17",
    "banner": "http://radiko.jp/res/banner/HELLOFIVE/20200130163346.png",
    "href": "https://hellofive.jp/"
  },
  {
    "id": 40,
    "code": "FBC",
    "name": "FBCラジオ",
    "area": "JP18",
    "banner": "http://radiko.jp/res/banner/FBC/20220314154127.jpg",
    "href": "http://www2.fbc.jp/radio/"
  },
  {
    "id": 41,
    "code": "FMFUKUI",
    "name": "FM福井",
    "area": "JP18",
    "banner": "http://radiko.jp/res/banner/FMFUKUI/20180416154531.png",
    "href": "https://www.fmfukui.jp"
  },
  {
    "id": 42,
    "code": "YBS",
    "name": "YBSラジオ",
    "area": "JP19",
    "banner": "http://radiko.jp/res/banner/YBS/20171005130706.png",
    "href": "https://www.ybs.jp/"
  },
  {
    "id": 43,
    "code": "FM-FUJI",
    "name": "FM FUJI",
    "area": "JP19",
    "banner": "http://radiko.jp/res/banner/FM-FUJI/20180328151203.jpg",
    "href": "http://www.fmfuji.jp/"
  },
  {
    "id": 44,
    "code": "SBC",
    "name": "SBCラジオ",
    "area": "JP20",
    "banner": "http://radiko.jp/res/banner/SBC/20161124154740.jpg",
    "href": "https://sbc21.co.jp/blogwp/radio/"
  },
  {
    "id": 45,
    "code": "FMN",
    "name": "FM長野",
    "area": "JP20",
    "banner": "http://radiko.jp/res/banner/FMN/20190401130254.jpg",
    "href": "http://www.fmnagano.co.jp/"
  },
  {
    "id": 46,
    "code": "CBC",
    "name": "CBCラジオ",
    "area": "JP23",
    "banner": "http://radiko.jp/res/banner/CBC/20240406065745.jpeg",
    "href": "https://hicbc.com/radio/"
  },
  {
    "id": 47,
    "code": "TOKAIRADIO",
    "name": "TOKAI RADIO",
    "area": "JP23",
    "banner": "http://radiko.jp/res/banner/TOKAIRADIO/20240327104747.png",
    "href": "https://www.tokairadio.co.jp/"
  },
  {
    "id": 48,
    "code": "GBS",
    "name": "ぎふチャン",
    "area": "JP21",
    "banner": "http://radiko.jp/res/banner/GBS/20200526170847.jpg",
    "href": "http://www.zf-web.com/"
  },
  {
    "id": 49,
    "code": "ZIP-FM",
    "name": "ZIP-FM",
    "area": "JP23",
    "banner": "http://radiko.jp/res/banner/ZIP-FM/20161011172934.png",
    "href": "https://zip-fm.co.jp/"
  },
  {
    "id": 50,
    "code": "FMAICHI",
    "name": "FM AICHI",
    "area": "JP23",
    "banner": "http://radiko.jp/res/banner/FMAICHI/20200107190742.png",
    "href": "https://fma.co.jp/"
  },
  {
    "id": 51,
    "code": "FMGIFU",
    "name": "FM GIFU",
    "area": "JP21",
    "banner": "http://radiko.jp/res/banner/FMGIFU/20160310171416.png",
    "href": "http://www.fmgifu.com/"
  },
  {
    "id": 52,
    "code": "SBS",
    "name": "SBSラジオ",
    "area": "JP22",
    "banner": "http://radiko.jp/res/banner/SBS/20161215152007.jpg",
    "href": "https://www.at-s.com/sbsradio/"
  },
  {
    "id": 53,
    "code": "K-MIX",
    "name": "K-MIX",
    "area": "JP22",
    "banner": "http://radiko.jp/res/banner/K-MIX/20240620101252.jpg",
    "href": "https://www.k-mix.co.jp/"
  },
  {
    "id": 54,
    "code": "FMMIE",
    "name": "レディオキューブ FM三重",
    "area": "JP24",
    "banner": "http://radiko.jp/res/banner/FMMIE/20161103035701.jpg",
    "href": "http://www.fmmie.jp/"
  },
  {
    "id": 55,
    "code": "JOCK",
    "name": "NHKラジオ第1(名古屋)",
    "area": "JP23",
    "banner": "http://radiko.jp/res/banner/JOCK/20180412101913.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 56,
    "code": "ABC",
    "name": "ABCラジオ",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/ABC/20211108183344.jpg",
    "href": "https://abcradio.asahi.co.jp/"
  },
  {
    "id": 57,
    "code": "MBS",
    "name": "MBSラジオ",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/MBS/20210419163706.png",
    "href": "https://www.mbs1179.com/"
  },
  {
    "id": 58,
    "code": "OBC",
    "name": "OBCラジオ大阪",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/OBC/20190117104010.jpg",
    "href": "http://www.obc1314.co.jp/"
  },
  {
    "id": 59,
    "code": "CCL",
    "name": "FM COCOLO",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/CCL/20161014144826.png",
    "href": "https://cocolo.jp"
  },
  {
    "id": 60,
    "code": "802",
    "name": "FM802",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/802/20161014144737.png",
    "href": "https://funky802.com/"
  },
  {
    "id": 61,
    "code": "FMO",
    "name": "FM大阪",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/FMO/20200528173851.png",
    "href": "http://fmosaka.net/"
  },
  {
    "id": 62,
    "code": "KISSFMKOBE",
    "name": "Kiss FM KOBE",
    "area": "JP28",
    "banner": "http://radiko.jp/res/banner/KISSFMKOBE/20210403105655.png",
    "href": "https://www.kiss-fm.co.jp/"
  },
  {
    "id": 63,
    "code": "CRK",
    "name": "ラジオ関西",
    "area": "JP28",
    "banner": "http://radiko.jp/res/banner/CRK/20160405140655.jpg",
    "href": "https://jocr.jp/"
  },
  {
    "id": 64,
    "code": "E-RADIO",
    "name": "e-radio FM滋賀",
    "area": "JP25",
    "banner": "http://radiko.jp/res/banner/E-RADIO/20171207140826.jpg",
    "href": "https://www.e-radio.co.jp/"
  },
  {
    "id": 65,
    "code": "KBS",
    "name": "KBS京都ラジオ",
    "area": "JP26",
    "banner": "http://radiko.jp/res/banner/KBS/20120228180921.png",
    "href": "https://www.kbs-kyoto.co.jp/"
  },
  {
    "id": 66,
    "code": "ALPHA-STATION",
    "name": "α-STATION FM KYOTO",
    "area": "JP26",
    "banner": "http://radiko.jp/res/banner/ALPHA-STATION/20110929130156.png",
    "href": "http://fm-kyoto.jp/"
  },
  {
    "id": 67,
    "code": "WBS",
    "name": "wbs和歌山放送",
    "area": "JP30",
    "banner": "http://radiko.jp/res/banner/WBS/20110930145435.png",
    "href": "https://www.wbs.co.jp/"
  },
  {
    "id": 68,
    "code": "JOBK",
    "name": "NHKラジオ第1(大阪)",
    "area": "JP27",
    "banner": "http://radiko.jp/res/banner/JOBK/20180412101432.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 69,
    "code": "BSS",
    "name": "BSSラジオ",
    "area": "JP31",
    "banner": "http://radiko.jp/res/banner/BSS/20240201114227.jpg",
    "href": "https://www.bss.jp/radio/"
  },
  {
    "id": 70,
    "code": "FM-SANIN",
    "name": "エフエム山陰",
    "area": "JP32",
    "banner": "http://radiko.jp/res/banner/FM-SANIN/20200406113750.png",
    "href": "http://www.fm-sanin.co.jp/"
  },
  {
    "id": 71,
    "code": "RSK",
    "name": "RSKラジオ",
    "area": "JP33",
    "banner": "http://radiko.jp/res/banner/RSK/20141120134411.png",
    "href": "http://www.rsk.co.jp/"
  },
  {
    "id": 72,
    "code": "FM-OKAYAMA",
    "name": "FM岡山",
    "area": "JP33",
    "banner": "http://radiko.jp/res/banner/FM-OKAYAMA/20200331123058.png",
    "href": "http://www.fm-okayama.co.jp/"
  },
  {
    "id": 73,
    "code": "RCC",
    "name": "RCCラジオ",
    "area": "JP34",
    "banner": "http://radiko.jp/res/banner/RCC/20211221164300.jpg",
    "href": "https://radio.rcc.jp/"
  },
  {
    "id": 74,
    "code": "HFM",
    "name": "広島FM",
    "area": "JP34",
    "banner": "http://radiko.jp/res/banner/HFM/20210415135403.png",
    "href": "http://www.hiroshima-fm.co.jp/"
  },
  {
    "id": 75,
    "code": "KRY",
    "name": "KRY山口放送",
    "area": "JP35",
    "banner": "http://radiko.jp/res/banner/KRY/20190327184458.jpg",
    "href": "http://kry.co.jp/"
  },
  {
    "id": 76,
    "code": "FMY",
    "name": "エフエム山口",
    "area": "JP35",
    "banner": "http://radiko.jp/res/banner/FMY/20180312123722.png",
    "href": "http://www.fmy.co.jp/"
  },
  {
    "id": 77,
    "code": "JRT",
    "name": "JRT四国放送",
    "area": "JP36",
    "banner": "http://radiko.jp/res/banner/JRT/20150317183505.png",
    "href": "http://www.jrt.co.jp/"
  },
  {
    "id": 78,
    "code": "FM807",
    "name": "FM徳島",
    "area": "JP36",
    "banner": "http://radiko.jp/res/banner/FM807/20200823021546.png",
    "href": "http://www.fm807.jp/"
  },
  {
    "id": 79,
    "code": "RNC",
    "name": "RNC西日本放送",
    "area": "JP37",
    "banner": "http://radiko.jp/res/banner/RNC/20230306104543.jpg",
    "href": "http://www.rnc.co.jp/"
  },
  {
    "id": 80,
    "code": "FMKAGAWA",
    "name": "エフエム香川",
    "area": "JP37",
    "banner": "http://radiko.jp/res/banner/FMKAGAWA/20210102120858.png",
    "href": "https://www.fmkagawa.co.jp/"
  },
  {
    "id": 81,
    "code": "RNB",
    "name": "RNB南海放送",
    "area": "JP38",
    "banner": "http://radiko.jp/res/banner/RNB/20170418144016.jpg",
    "href": "https://www.rnb.co.jp/"
  },
  {
    "id": 82,
    "code": "JOEU-FM",
    "name": "FM愛媛",
    "area": "JP38",
    "banner": "http://radiko.jp/res/banner/JOEU-FM/20170327223217.png",
    "href": "https://www.joeufm.co.jp/"
  },
  {
    "id": 83,
    "code": "RKC",
    "name": "RKC高知放送",
    "area": "JP39",
    "banner": "http://radiko.jp/res/banner/RKC/banner.png",
    "href": "http://www.rkc-kochi.co.jp/"
  },
  {
    "id": 84,
    "code": "HI-SIX",
    "name": "エフエム高知",
    "area": "JP39",
    "banner": "http://radiko.jp/res/banner/HI-SIX/20200228150708.png",
    "href": "http://www.fmkochi.com/"
  },
  {
    "id": 85,
    "code": "JOFK",
    "name": "NHKラジオ第1(広島)",
    "area": "JP34",
    "banner": "http://radiko.jp/res/banner/JOFK/20170922183935.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 86,
    "code": "JOZK",
    "name": "NHKラジオ第1(松山)",
    "area": "JP38",
    "banner": "http://radiko.jp/res/banner/JOZK/20170922183956.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 87,
    "code": "RKB",
    "name": "RKBラジオ",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/RKB/20170817143046.jpg",
    "href": "https://rkbr.jp/"
  },
  {
    "id": 88,
    "code": "KBC",
    "name": "KBCラジオ",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/KBC/20230519133822.jpg",
    "href": "https://kbc.co.jp/radio/"
  },
  {
    "id": 89,
    "code": "LOVEFM",
    "name": "LOVE FM",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/LOVEFM/20140715154132.jpg",
    "href": "https://www.lovefm.co.jp/"
  },
  {
    "id": 90,
    "code": "CROSSFM",
    "name": "CROSS FM",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/CROSSFM/20230924195103.jpg",
    "href": "http://www.crossfm.co.jp/"
  },
  {
    "id": 91,
    "code": "FMFUKUOKA",
    "name": "FM FUKUOKA",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/FMFUKUOKA/20210414154152.jpg",
    "href": "https://fmfukuoka.co.jp"
  },
  {
    "id": 92,
    "code": "FMS",
    "name": "エフエム佐賀",
    "area": "JP41",
    "banner": "http://radiko.jp/res/banner/FMS/20200408162952.png",
    "href": "http://www.fmsaga.co.jp/"
  },
  {
    "id": 93,
    "code": "NBC",
    "name": "NBCラジオ",
    "area": "JP42",
    "banner": "http://radiko.jp/res/banner/NBC/20240123194645.png",
    "href": "https://www.nbc-nagasaki.co.jp/radio/"
  },
  {
    "id": 94,
    "code": "FMNAGASAKI",
    "name": "FM長崎",
    "area": "JP42",
    "banner": "http://radiko.jp/res/banner/FMNAGASAKI/20150402112420.png",
    "href": "http://www.fmnagasaki.co.jp/"
  },
  {
    "id": 95,
    "code": "RKK",
    "name": "RKKラジオ",
    "area": "JP43",
    "banner": "http://radiko.jp/res/banner/RKK/20230401182340.jpg",
    "href": "http://rkk.jp/radio/"
  },
  {
    "id": 96,
    "code": "FMK",
    "name": "FMKエフエム熊本",
    "area": "JP43",
    "banner": "http://radiko.jp/res/banner/FMK/20201228121136.jpg",
    "href": "https://fmk.fm/"
  },
  {
    "id": 97,
    "code": "OBS",
    "name": "OBSラジオ",
    "area": "JP44",
    "banner": "http://radiko.jp/res/banner/OBS/20120326111515.png",
    "href": "https://1098.am/"
  },
  {
    "id": 98,
    "code": "FM_OITA",
    "name": "エフエム大分",
    "area": "JP44",
    "banner": "http://radiko.jp/res/banner/FM_OITA/20120326113616.png",
    "href": "http://www.fmoita.co.jp"
  },
  {
    "id": 99,
    "code": "MRT",
    "name": "宮崎放送",
    "area": "JP45",
    "banner": "http://radiko.jp/res/banner/MRT/20221014112245.jpeg",
    "href": "http://mrt.jp/radio/"
  },
  {
    "id": 100,
    "code": "JOYFM",
    "name": "エフエム宮崎",
    "area": "JP45",
    "banner": "http://radiko.jp/res/banner/JOYFM/20200326190840.png",
    "href": "https://joyfm.co.jp/"
  },
  {
    "id": 101,
    "code": "MBC",
    "name": "MBCラジオ",
    "area": "JP46",
    "banner": "http://radiko.jp/res/banner/MBC/20190926143408.jpg",
    "href": "https://www.mbc.co.jp/radio/"
  },
  {
    "id": 102,
    "code": "MYUFM",
    "name": "μFM",
    "area": "JP46",
    "banner": "http://radiko.jp/res/banner/MYUFM/20170418123313.png",
    "href": "http://www.myufm.jp/myufmjp/myufm/"
  },
  {
    "id": 103,
    "code": "RBC",
    "name": "RBCiラジオ",
    "area": "JP47",
    "banner": "http://radiko.jp/res/banner/RBC/20220526093324.jpg",
    "href": "https://www.rbc.co.jp/"
  },
  {
    "id": 104,
    "code": "ROK",
    "name": "ラジオ沖縄",
    "area": "JP47",
    "banner": "http://radiko.jp/res/banner/ROK/20220826183921.png",
    "href": "http://www.rokinawa.co.jp/"
  },
  {
    "id": 105,
    "code": "FM_OKINAWA",
    "name": "FM沖縄",
    "area": "JP47",
    "banner": "http://radiko.jp/res/banner/FM_OKINAWA/20170913105637.png",
    "href": "https://www.fmokinawa.co.jp/"
  },
  {
    "id": 106,
    "code": "JOLK",
    "name": "NHKラジオ第1(福岡)",
    "area": "JP40",
    "banner": "http://radiko.jp/res/banner/JOLK/20170922184021.png",
    "href": "https://www.nhk.or.jp/radio/"
  },
  {
    "id": 107,
    "code": "RN1",
    "name": "ラジオNIKKEI第1",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/RN1/20120802154152.png",
    "href": "http://www.radionikkei.jp/"
  },
  {
    "id": 108,
    "code": "RN2",
    "name": "ラジオNIKKEI第2",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/RN2/20190423111331.png",
    "href": "http://www.radionikkei.jp/ "
  },
  {
    "id": 109,
    "code": "JOAK-FM",
    "name": "NHK-FM(東京)",
    "area": "JP13",
    "banner": "http://radiko.jp/res/banner/JOAK-FM/20170922184116.png",
    "href": "https://www.nhk.or.jp/radio/"
  }
]

const stationOptions = stations.map((s) => {
  return { value: s.code, label: s.name }
})

export {
  stations,
  stationOptions,
}