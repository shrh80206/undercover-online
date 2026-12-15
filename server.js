const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true }));

const WORD_BANK = [
  { cat: '美食飲料', a: '蔥油餅', b: '蛋餅' },
  { cat: '美食飲料', a: '雞排', b: '炸雞' },
  { cat: '美食飲料', a: '豆花', b: '布丁' },
  { cat: '美食飲料', a: '紅豆餅', b: '鯛魚燒' },
  { cat: '美食飲料', a: '義大利麵', b: '燉飯' },
  { cat: '美食飲料', a: '壽司', b: '飯糰' },
  { cat: '美食飲料', a: '肉圓', b: '碗粿' },
  { cat: '美食飲料', a: '麻糬', b: '湯圓' },
  { cat: '美食飲料', a: '鐵板燒', b: '牛排' },
  { cat: '美食飲料', a: '滷味', b: '鹽水雞' },
  { cat: '美食飲料', a: '牛肉麵', b: '陽春麵' },
  { cat: '美食飲料', a: '麵包', b: '蛋糕' },
  { cat: '美食飲料', a: '冰淇淋', b: '刨冰' },
  { cat: '美食飲料', a: '可樂', b: '雪碧' },
  { cat: '美食飲料', a: '豆漿', b: '米漿' },
  { cat: '美食飲料', a: '抹茶', b: '綠茶' },
  { cat: '美食飲料', a: '芒果', b: '鳳梨' },
  { cat: '美食飲料', a: '西瓜', b: '哈密瓜' },
  { cat: '美食飲料', a: '草莓', b: '櫻桃' },
  { cat: '美食飲料', a: '巧克力', b: '焦糖' },
  { cat: '美食飲料', a: '爆米花', b: '棉花糖' },
  { cat: '美食飲料', a: '吐司', b: '貝果' },
  { cat: '美食飲料', a: '咖哩飯', b: '燴飯' },
  { cat: '美食飲料', a: '胡椒餅', b: '水煎包' },
  { cat: '美食飲料', a: '蚵仔煎', b: '章魚燒' },
  { cat: '美食飲料', a: '涼麵', b: '乾麵' },
  { cat: '美食飲料', a: '貢丸湯', b: '魚丸湯' },
  { cat: '美食飲料', a: '雞蛋糕', b: '鬆餅' },
  { cat: '美食飲料', a: '啤酒', b: '調酒' },
  { cat: '美食飲料', a: '養樂多', b: '優酪乳' },
  { cat: '生活日常', a: '電風扇', b: '冷氣' },
  { cat: '生活日常', a: '吹風機', b: '離子夾' },
  { cat: '生活日常', a: '洗髮精', b: '沐浴乳' },
  { cat: '生活日常', a: '洗衣機', b: '烘衣機' },
  { cat: '生活日常', a: '冰箱', b: '冷凍庫' },
  { cat: '生活日常', a: '微波爐', b: '烤箱' },
  { cat: '生活日常', a: '吸塵器', b: '掃地機器人' },
  { cat: '生活日常', a: '鑰匙', b: '磁扣' },
  { cat: '生活日常', a: '錢包', b: '卡夾' },
  { cat: '生活日常', a: '拖鞋', b: '涼鞋' },
  { cat: '生活日常', a: '球鞋', b: '皮鞋' },
  { cat: '生活日常', a: '外套', b: '帽T' },
  { cat: '生活日常', a: '牛仔褲', b: '運動褲' },
  { cat: '生活日常', a: '衛生紙', b: '濕紙巾' },
  { cat: '生活日常', a: '剪刀', b: '美工刀' },
  { cat: '生活日常', a: '膠帶', b: '膠水' },
  { cat: '生活日常', a: '鉛筆', b: '原子筆' },
  { cat: '生活日常', a: '筆記本', b: '便條紙' },
  { cat: '生活日常', a: '充電器', b: '行動電源' },
  { cat: '生活日常', a: '耳機', b: '喇叭' },
  { cat: '生活日常', a: '滑鼠', b: '觸控板' },
  { cat: '生活日常', a: '鍵盤', b: '手把' },
  { cat: '生活日常', a: '電視', b: '投影機' },
  { cat: '生活日常', a: '沙發', b: '懶骨頭' },
  { cat: '生活日常', a: '窗簾', b: '百葉窗' },
  { cat: '生活日常', a: '鏡子', b: '放大鏡' },
  { cat: '生活日常', a: '體重計', b: '皮尺' },
  { cat: '生活日常', a: '指甲剪', b: '鑷子' },
  { cat: '生活日常', a: '蚊香', b: '電蚊拍' },
  { cat: '生活日常', a: '提款機', b: '販賣機' },
  { cat: '動物自然', a: '恐龍', b: '鱷魚' },
  { cat: '動物自然', a: '獅子', b: '老虎' },
  { cat: '動物自然', a: '熊貓', b: '無尾熊' },
  { cat: '動物自然', a: '長頸鹿', b: '駱駝' },
  { cat: '動物自然', a: '大象', b: '犀牛' },
  { cat: '動物自然', a: '河馬', b: '水牛' },
  { cat: '動物自然', a: '兔子', b: '倉鼠' },
  { cat: '動物自然', a: '松鼠', b: '刺蝟' },
  { cat: '動物自然', a: '老鷹', b: '貓頭鷹' },
  { cat: '動物自然', a: '烏鴉', b: '麻雀' },
  { cat: '動物自然', a: '孔雀', b: '火鶴' },
  { cat: '動物自然', a: '天鵝', b: '鴨子' },
  { cat: '動物自然', a: '鯊魚', b: '鯨魚' },
  { cat: '動物自然', a: '海豚', b: '海豹' },
  { cat: '動物自然', a: '章魚', b: '烏賊' },
  { cat: '動物自然', a: '螃蟹', b: '龍蝦' },
  { cat: '動物自然', a: '青蛙', b: '蟾蜍' },
  { cat: '動物自然', a: '烏龜', b: '穿山甲' },
  { cat: '動物自然', a: '蛇', b: '蜥蜴' },
  { cat: '動物自然', a: '螞蟻', b: '蟑螂' },
  { cat: '動物自然', a: '蚊子', b: '蒼蠅' },
  { cat: '動物自然', a: '蜘蛛', b: '蠍子' },
  { cat: '動物自然', a: '彩虹', b: '極光' },
  { cat: '動物自然', a: '颱風', b: '龍捲風' },
  { cat: '動物自然', a: '地震', b: '海嘯' },
  { cat: '動物自然', a: '火山', b: '溫泉' },
  { cat: '動物自然', a: '沙漠', b: '草原' },
  { cat: '動物自然', a: '瀑布', b: '河流' },
  { cat: '動物自然', a: '冰山', b: '雪人' },
  { cat: '動物自然', a: '森林', b: '公園' },
  { cat: '動漫遊戲', a: '寶可夢', b: '數碼寶貝' },
  { cat: '動漫遊戲', a: '瑪利歐', b: '音速小子' },
  { cat: '動漫遊戲', a: '鬼滅之刃', b: '咒術迴戰' },
  { cat: '動漫遊戲', a: '航海王', b: '火影忍者' },
  { cat: '動漫遊戲', a: '英雄聯盟', b: '傳說對決' },
  { cat: '動漫遊戲', a: '麥塊', b: '羅布樂思' },
  { cat: '動漫遊戲', a: '柯南', b: '金田一' },
  { cat: '動漫遊戲', a: '哆啦A夢', b: '蠟筆小新' },
  { cat: '動漫遊戲', a: '進擊的巨人', b: '東京喰種' },
  { cat: '動漫遊戲', a: '薩爾達', b: '原神' },
  { cat: '動漫遊戲', a: '七龍珠', b: '死神' },
  { cat: '動漫遊戲', a: '排球少年', b: '灌籃高手' },
  { cat: '動漫遊戲', a: '間諜家家酒', b: '暗殺教室' },
  { cat: '動漫遊戲', a: '葬送的芙莉蓮', b: '藥師少女的獨語' },
  { cat: '動漫遊戲', a: '鏈鋸人', b: '東京復仇者' },
  { cat: '動漫遊戲', a: '刀劍神域', b: '遊戲王' },
  { cat: '動漫遊戲', a: '俄羅斯方塊', b: '貪食蛇' },
  { cat: '動漫遊戲', a: '動物森友會', b: '星露谷物語' },
  { cat: '動漫遊戲', a: '艾爾登法環', b: '隻狼' },
  { cat: '動漫遊戲', a: '魔物獵人', b: '黑神話悟空' },
  { cat: '動漫遊戲', a: '特戰英豪', b: 'CS2' },
  { cat: '動漫遊戲', a: '絕地求生', b: 'Apex英雄' },
  { cat: '動漫遊戲', a: '糖豆人', b: '太空狼人殺' },
  { cat: '動漫遊戲', a: 'Switch', b: 'PS5' },
  { cat: '動漫遊戲', a: '皮卡丘', b: '伊布' },
  { cat: '動漫遊戲', a: '史萊姆', b: '哥布林' },
  { cat: '動漫遊戲', a: '勇者', b: '魔王' },
  { cat: '動漫遊戲', a: '抽卡', b: '課金' },
  { cat: '動漫遊戲', a: '外掛', b: '代打' },
  { cat: '動漫遊戲', a: '破關', b: '卡關' },
  { cat: '職場校園', a: '薪水小偷', b: '慣老闆' },
  { cat: '職場校園', a: '翹課', b: '請假' },
  { cat: '職場校園', a: '期中考', b: '期末考' },
  { cat: '職場校園', a: '實習生', b: '工讀生' },
  { cat: '職場校園', a: '報告', b: '論文' },
  { cat: '職場校園', a: '老師', b: '教授' },
  { cat: '職場校園', a: '加班', b: '熬夜' },
  { cat: '職場校園', a: '履歷', b: '自傳' },
  { cat: '職場校園', a: '面試', b: '筆試' },
  { cat: '職場校園', a: '離職', b: '被資遣' },
  { cat: '職場校園', a: '年終獎金', b: '三節禮金' },
  { cat: '職場校園', a: '尾牙', b: '春酒' },
  { cat: '職場校園', a: '團建', b: '聚餐' },
  { cat: '職場校園', a: '打卡', b: '簽到' },
  { cat: '職場校園', a: '會議', b: '簡報' },
  { cat: '職場校園', a: '學霸', b: '學渣' },
  { cat: '職場校園', a: '班長', b: '股長' },
  { cat: '職場校園', a: '宿舍', b: '租屋' },
  { cat: '職場校園', a: '營養午餐', b: '便當' },
  { cat: '職場校園', a: '畢業典禮', b: '開學典禮' },
  { cat: '職場校園', a: '補習班', b: '安親班' },
  { cat: '職場校園', a: '獎學金', b: '助學貸款' },
  { cat: '職場校園', a: '社團', b: '系學會' },
  { cat: '職場校園', a: '暑假', b: '寒假' },
  { cat: '職場校園', a: '遲到', b: '早退' },
  { cat: '職場校園', a: '調薪', b: '升職' },
  { cat: '職場校園', a: '遠距上班', b: '出差' },
  { cat: '職場校園', a: '實習', b: '打工' },
  { cat: '職場校園', a: '筆記', b: '小抄' },
  { cat: '職場校園', a: '考試', b: '測驗' },
  { cat: '感情社交', a: '暈船', b: '戀愛腦' },
  { cat: '感情社交', a: '工具人', b: '備胎' },
  { cat: '感情社交', a: '已讀不回', b: '不讀不回' },
  { cat: '感情社交', a: '曖昧', b: '暗戀' },
  { cat: '感情社交', a: '前任', b: '初戀' },
  { cat: '感情社交', a: '渣男', b: '海王' },
  { cat: '感情社交', a: '情勒', b: 'PUA' },
  { cat: '感情社交', a: '網戀', b: '相親' },
  { cat: '感情社交', a: '告白', b: '求婚' },
  { cat: '感情社交', a: '分手', b: '冷戰' },
  { cat: '感情社交', a: '吃醋', b: '生氣' },
  { cat: '感情社交', a: '撒嬌', b: '裝可愛' },
  { cat: '感情社交', a: '閃婚', b: '試婚' },
  { cat: '感情社交', a: '遠距離', b: '異地戀' },
  { cat: '感情社交', a: '閨蜜', b: '損友' },
  { cat: '感情社交', a: '網友', b: '筆友' },
  { cat: '感情社交', a: '社交恐懼', b: '內向' },
  { cat: '感情社交', a: '句點王', b: '尬聊' },
  { cat: '感情社交', a: '放閃', b: '曬恩愛' },
  { cat: '感情社交', a: '單身狗', b: '萬年單身' },
  { cat: '感情社交', a: '戀愛軍師', b: '月老' },
  { cat: '感情社交', a: '聯誼', b: '交友軟體' },
  { cat: '感情社交', a: '假裝沒看到', b: '裝忙' },
  { cat: '感情社交', a: '敷衍', b: '客套' },
  { cat: '感情社交', a: '塑膠', b: '放鳥' },
  { cat: '感情社交', a: '封鎖', b: '刪除好友' },
  { cat: '感情社交', a: '偷看手機', b: '查勤' },
  { cat: '感情社交', a: '紀念日', b: '情人節' },
  { cat: '感情社交', a: '約會', b: '逛街' },
  { cat: '感情社交', a: '牽手', b: '擁抱' },
  { cat: '爆笑雷霆', a: '禿頭', b: '光頭' },
  { cat: '爆笑雷霆', a: '放屁', b: '打嗝' },
  { cat: '爆笑雷霆', a: '便秘', b: '拉肚子' },
  { cat: '爆笑雷霆', a: '社死', b: '出糗' },
  { cat: '爆笑雷霆', a: '挖鼻孔', b: '剔牙' },
  { cat: '爆笑雷霆', a: '狐臭', b: '腳臭' },
  { cat: '爆笑雷霆', a: '鬼壓床', b: '作惡夢' },
  { cat: '爆笑雷霆', a: '發酒瘋', b: '斷片' },
  { cat: '爆笑雷霆', a: '月光族', b: '啃老族' },
  { cat: '爆笑雷霆', a: '智商稅', b: '割韭菜' },
  { cat: '爆笑雷霆', a: '賴床', b: '睡過頭' },
  { cat: '爆笑雷霆', a: '忘記拉拉鍊', b: '衣服穿反' },
  { cat: '爆笑雷霆', a: '踩到狗屎', b: '鳥屎滴到頭' },
  { cat: '爆笑雷霆', a: '講錯話', b: '叫錯名字' },
  { cat: '爆笑雷霆', a: '傳錯訊息', b: '收回訊息' },
  { cat: '爆笑雷霆', a: '腳麻', b: '抽筋' },
  { cat: '爆笑雷霆', a: '打呼', b: '磨牙' },
  { cat: '爆笑雷霆', a: '流口水', b: '說夢話' },
  { cat: '爆笑雷霆', a: '雙下巴', b: '啤酒肚' },
  { cat: '爆笑雷霆', a: '皺紋', b: '白頭髮' },
  { cat: '爆笑雷霆', a: '掉手機', b: '摔破螢幕' },
  { cat: '爆笑雷霆', a: '迷路', b: '坐過站' },
  { cat: '爆笑雷霆', a: '忘帶錢包', b: '手機沒電' },
  { cat: '爆笑雷霆', a: '密碼忘記', b: '帳號被盜' },
  { cat: '爆笑雷霆', a: '裝病', b: '裝睡' },
  { cat: '爆笑雷霆', a: '炫富', b: '裝窮' },
  { cat: '爆笑雷霆', a: '吹牛', b: '畫大餅' },
  { cat: '爆笑雷霆', a: '擺爛', b: '躺平' },
  { cat: '爆笑雷霆', a: '暴飲暴食', b: '節食失敗' },
  { cat: '爆笑雷霆', a: '報復性熬夜', b: '午睡睡到晚上' },
  { cat: '影視娛樂', a: '哈利波特', b: '魔戒' },
  { cat: '影視娛樂', a: '演唱會', b: '音樂祭' },
  { cat: '影視娛樂', a: '魔術師', b: '小丑' },
  { cat: '影視娛樂', a: '恐怖片', b: '懸疑片' },
  { cat: '影視娛樂', a: '電影', b: '影集' },
  { cat: '影視娛樂', a: '韓劇', b: '日劇' },
  { cat: '影視娛樂', a: '綜藝節目', b: '脫口秀' },
  { cat: '影視娛樂', a: '偶像劇', b: '八點檔' },
  { cat: '影視娛樂', a: '紀錄片', b: '新聞' },
  { cat: '影視娛樂', a: '預告片', b: '彩蛋' },
  { cat: '影視娛樂', a: '暴雷', b: '劇透' },
  { cat: '影視娛樂', a: '追星', b: '粉絲' },
  { cat: '影視娛樂', a: '網紅', b: 'YouTuber' },
  { cat: '影視娛樂', a: '直播主', b: 'Podcast' },
  { cat: '影視娛樂', a: '抖音', b: 'IG限動' },
  { cat: '影視娛樂', a: '梗圖', b: '貼圖' },
  { cat: '影視娛樂', a: '桌遊', b: '密室逃脫' },
  { cat: '影視娛樂', a: '劇本殺', b: '狼人殺' },
  { cat: '影視娛樂', a: '麻將', b: '撲克牌' },
  { cat: '影視娛樂', a: '夾娃娃機', b: '扭蛋機' },
  { cat: '影視娛樂', a: '遊樂園', b: '夜市' },
  { cat: '影視娛樂', a: '摩天輪', b: '雲霄飛車' },
  { cat: '影視娛樂', a: '鬼屋', b: '迷宮' },
  { cat: '影視娛樂', a: '漫畫', b: '小說' },
  { cat: '影視娛樂', a: '鋼琴', b: '小提琴' },
  { cat: '影視娛樂', a: '爵士鼓', b: '電吉他' },
  { cat: '影視娛樂', a: '唱歌', b: '跳舞' },
  { cat: '影視娛樂', a: '饒舌', b: '搖滾' },
  { cat: '影視娛樂', a: '魔術方塊', b: '拼圖' },
  { cat: '影視娛樂', a: '攝影', b: '修圖' },
  { cat: '運動旅遊', a: '足球', b: '橄欖球' },
  { cat: '運動旅遊', a: '棒球', b: '壘球' },
  { cat: '運動旅遊', a: '羽球', b: '網球' },
  { cat: '運動旅遊', a: '桌球', b: '撞球' },
  { cat: '運動旅遊', a: '游泳', b: '潛水' },
  { cat: '運動旅遊', a: '衝浪', b: '泛舟' },
  { cat: '運動旅遊', a: '滑雪', b: '溜冰' },
  { cat: '運動旅遊', a: '爬山', b: '露營' },
  { cat: '運動旅遊', a: '慢跑', b: '馬拉松' },
  { cat: '運動旅遊', a: '瑜珈', b: '重訓' },
  { cat: '運動旅遊', a: '拳擊', b: '跆拳道' },
  { cat: '運動旅遊', a: '射箭', b: '飛鏢' },
  { cat: '運動旅遊', a: '保齡球', b: '高爾夫' },
  { cat: '運動旅遊', a: '跳繩', b: '呼拉圈' },
  { cat: '運動旅遊', a: '自由行', b: '跟團' },
  { cat: '運動旅遊', a: '飯店', b: '民宿' },
  { cat: '運動旅遊', a: '青年旅館', b: '露營車' },
  { cat: '運動旅遊', a: '護照', b: '簽證' },
  { cat: '運動旅遊', a: '登機證', b: '車票' },
  { cat: '運動旅遊', a: '飛機', b: '郵輪' },
  { cat: '運動旅遊', a: '免稅店', b: '伴手禮' },
  { cat: '運動旅遊', a: '紀念品', b: '明信片' },
  { cat: '運動旅遊', a: '地圖', b: '導航' },
  { cat: '運動旅遊', a: '泡湯', b: '三溫暖' },
  { cat: '運動旅遊', a: '動物園', b: '水族館' },
  { cat: '運動旅遊', a: '博物館', b: '美術館' },
  { cat: '運動旅遊', a: '老街', b: '百貨公司' },
  { cat: '運動旅遊', a: '打卡景點', b: '秘境' },
  { cat: '運動旅遊', a: '時差', b: '暈車' },
  { cat: '運動旅遊', a: '轉機', b: '誤點' },
  { cat: '科技奇幻', a: '人工智慧', b: '機器人' },
  { cat: '科技奇幻', a: '虛擬實境VR', b: '擴增實境AR' },
  { cat: '科技奇幻', a: '藍牙', b: 'Wi-Fi' },
  { cat: '科技奇幻', a: '雲端硬碟', b: '隨身碟' },
  { cat: '科技奇幻', a: '截圖', b: '錄影' },
  { cat: '科技奇幻', a: '密碼', b: '指紋辨識' },
  { cat: '科技奇幻', a: '臉部辨識', b: '虹膜辨識' },
  { cat: '科技奇幻', a: '電腦病毒', b: '駭客' },
  { cat: '科技奇幻', a: '演算法', b: '大數據' },
  { cat: '科技奇幻', a: '程式碼', b: 'Bug' },
  { cat: '科技奇幻', a: '太空人', b: '外星人' },
  { cat: '科技奇幻', a: '飛碟', b: '火箭' },
  { cat: '科技奇幻', a: '衛星', b: '太空站' },
  { cat: '科技奇幻', a: '黑洞', b: '蟲洞' },
  { cat: '科技奇幻', a: '平行宇宙', b: '時光機' },
  { cat: '科技奇幻', a: '吸血鬼', b: '狼人' },
  { cat: '科技奇幻', a: '殭屍', b: '木乃伊' },
  { cat: '科技奇幻', a: '精靈', b: '矮人' },
  { cat: '科技奇幻', a: '巫師', b: '女巫' },
  { cat: '科技奇幻', a: '龍', b: '鳳凰' },
  { cat: '科技奇幻', a: '獨角獸', b: '飛馬' },
  { cat: '科技奇幻', a: '美人魚', b: '海妖' },
  { cat: '科技奇幻', a: '天使', b: '惡魔' },
  { cat: '科技奇幻', a: '幽靈', b: '妖怪' },
  { cat: '科技奇幻', a: '超能力', b: '魔法' },
  { cat: '科技奇幻', a: '隱形斗篷', b: '任意門' },
  { cat: '科技奇幻', a: '預知未來', b: '讀心術' },
  { cat: '科技奇幻', a: '瞬移', b: '飛行' },
  { cat: '科技奇幻', a: '變身', b: '分身' },
  { cat: '科技奇幻', a: '復活', b: '永生' }
];

const AVATARS = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🦉', '🐰', '🐻', '🐙', '🦄', '🐯'];
const rooms = new Map();

function roleName(r) {
  return r === 'civilian' ? '平民' : r === 'undercover' ? '臥底' : '白板';
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSpeakingOrder(alivePlayers, allowUndercoverFirst) {
  const order = shuffle(alivePlayers.map(p => p.id));
  if (!allowUndercoverFirst && order.length > 1) {
    const first = alivePlayers.find(p => p.id === order[0]);
    if (first && first.role === 'undercover') {
      const idx = order.findIndex(id => {
        const pl = alivePlayers.find(p => p.id === id);
        return pl && pl.role !== 'undercover';
      });
      if (idx > 0) [order[0], order[idx]] = [order[idx], order[0]];
    }
  }
  return order;
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    code = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function pickWord(room) {
  const cfg = room.config;
  if (cfg.customMode && cfg.customCiv.trim() && cfg.customUnd.trim()) {
    return { cat: '自訂題目', civWord: cfg.customCiv.trim(), undWord: cfg.customUnd.trim() };
  }
  let pool = WORD_BANK.map((w, idx) => ({ ...w, idx }));
  if (cfg.category && cfg.category !== '全部隨機') {
    pool = pool.filter(w => w.cat === cfg.category);
  }
  let fresh = pool.filter(w => !room.usedWords.includes(w.idx));
  if (fresh.length === 0) {
    room.usedWords = [];
    fresh = pool;
  }
  const chosen = fresh[Math.floor(Math.random() * fresh.length)];
  room.usedWords.push(chosen.idx);
  return Math.random() < 0.5
    ? { cat: chosen.cat, civWord: chosen.a, undWord: chosen.b }
    : { cat: chosen.cat, civWord: chosen.b, undWord: chosen.a };
}

function checkWinCondition(players) {
  const hadSpecial = players.some(p => p.role !== 'civilian');
  const alive = players.filter(p => p.alive);
  const aliveCiv = alive.filter(p => p.role === 'civilian').length;
  const aliveUnd = alive.filter(p => p.role === 'undercover').length;
  const aliveWb = alive.filter(p => p.role === 'whiteboard').length;

  if (!hadSpecial) {
    if (alive.length <= 2) {
      return { winner: 'civilian', reason: '這局沒有臥底也沒有白板，全員其實都是平民！' };
    }
    return null;
  }
  if (aliveUnd === 0 && aliveWb === 0) {
    return { winner: 'civilian', reason: '所有臥底與白板皆已被揪出！' };
  }
  if (aliveUnd > 0 && (aliveUnd >= aliveCiv || alive.length <= 2)) {
    return { winner: 'undercover', reason: '臥底成功潛伏到最後，人數壓制平民！' };
  }
  if (aliveUnd === 0 && aliveWb > 0 && (aliveWb >= aliveCiv || alive.length <= 2)) {
    return { winner: 'whiteboard', reason: '白板成功存活到最後，完美偽裝獲勝！' };
  }
  return null;
}

function clearRoomTimer(room) {
  if (room.turnTimeout) {
    clearTimeout(room.turnTimeout);
    room.turnTimeout = null;
  }
  if (room.game) room.game.turnDeadline = null;
}

function scheduleTurnTimeout(room) {
  clearRoomTimer(room);
  const g = room.game;
  if (!g || g.phase !== 'speaking' || !room.config.enableTimer) return;
  const secs = Math.max(10, Number(room.config.timerSeconds) || 45);
  g.turnDeadline = Date.now() + secs * 1000;
  room.turnTimeout = setTimeout(() => {
    if (!room.game || room.game.phase !== 'speaking') return;
    const aliveOrder = room.game.speakingOrder.filter(id => room.players.find(p => p.id === id && p.alive));
    const currId = aliveOrder[room.game.turnIdx];
    if (!currId) return;
    room.game.clues.push({ round: room.game.round, playerId: currId, text: '（超時跳過發言）' });
    room.game.turnIdx++;
    if (room.game.turnIdx >= aliveOrder.length) {
      room.game.phase = 'voting';
      room.game.votes = {};
      clearRoomTimer(room);
    } else {
      scheduleTurnTimeout(room);
    }
    broadcastRoom(room);
  }, secs * 1000);
}

function finishGame(room, winner, reason) {
  clearRoomTimer(room);
  const g = room.game;
  g.winner = winner;
  g.winReason = reason;
  g.answerChallenge = null;
  g.scoreGains = {};
  if (room.config.enableScoring) {
    const pts = winner === 'civilian' ? 2 : 3;
    room.players.forEach(p => {
      if (p.role === winner) {
        p.score = (p.score || 0) + pts;
        g.scoreGains[p.id] = pts;
      } else {
        g.scoreGains[p.id] = 0;
      }
    });
  }
  g.phase = 'gameover';
}

function serializeForPlayer(room, viewerId) {
  const g = room.game;
  const isOver = g && g.phase === 'gameover';
  return {
    code: room.code,
    hostId: room.hostId,
    matchCount: room.matchCount,
    config: room.config,
    meId: viewerId,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      score: p.score || 0,
      alive: g ? p.alive : true,
      connected: p.connected,
      role: (isOver || (g && !p.alive)) ? p.role : (p.id === viewerId && p.role === 'whiteboard' ? 'whiteboard' : null),
      word: p.id === viewerId ? (p.word || '') : ''
    })),
    game: g ? {
      phase: g.phase,
      round: g.round,
      category: g.wordData.cat,
      speakingOrder: g.speakingOrder,
      turnIdx: g.turnIdx,
      turnDeadline: g.turnDeadline || null,
      clues: g.clues,
      votedIds: Object.keys(g.votes),
      myVote: g.votes[viewerId] || null,
      lastVoteSummary: g.lastVoteSummary,
      pendingWbPlayerId: g.pendingWbPlayerId,
      answerChallenge: g.answerChallenge ? {
        challengerId: g.answerChallenge.challengerId,
        answer: g.answerChallenge.answer,
        votedIds: Object.keys(g.answerChallenge.votes),
        myDecision: g.answerChallenge.votes[viewerId] || null
      } : null,
      winner: g.winner,
      winReason: g.winReason,
      scoreGains: g.scoreGains || {},
      civWord: isOver ? g.wordData.civWord : null,
      undWord: isOver ? g.wordData.undWord : null
    } : null
  };
}

function broadcastRoom(room) {
  room.players.forEach(p => {
    if (p.connected) {
      io.to(p.id).emit('room:state', serializeForPlayer(room, p.id));
    }
  });
}

function startMatch(room, requesterSocket) {
  const total = room.players.length;
  if (total < 3) {
    requesterSocket.emit('room:error', '至少需要 3 位玩家才能開始遊戲！');
    return;
  }
  const { undercoverCount, whiteboardCount, customMode, customCiv, customUnd } = room.config;
  if (undercoverCount + whiteboardCount >= Math.ceil(total / 2)) {
    requesterSocket.emit('room:error', '臥底與白板總數需少於總人數的一半！');
    return;
  }
  if (customMode && (!customCiv.trim() || !customUnd.trim() || customCiv.trim() === customUnd.trim())) {
    requesterSocket.emit('room:error', '請輸入兩個不同的自訂詞語！');
    return;
  }

  clearRoomTimer(room);
  const wordData = pickWord(room);
  let roles = [];
  for (let i = 0; i < undercoverCount; i++) roles.push('undercover');
  for (let i = 0; i < whiteboardCount; i++) roles.push('whiteboard');
  while (roles.length < total) roles.push('civilian');
  roles = shuffle(roles);

  room.players.forEach((p, idx) => {
    p.role = roles[idx];
    p.word = p.role === 'civilian' ? wordData.civWord : p.role === 'undercover' ? wordData.undWord : '';
    p.alive = true;
  });

  room.matchCount++;
  room.game = {
    wordData,
    phase: 'speaking',
    round: 1,
    speakingOrder: buildSpeakingOrder(room.players, room.config.allowUndercoverFirst),
    turnIdx: 0,
    turnDeadline: null,
    clues: [],
    votes: {},
    lastVoteSummary: null,
    pendingWbPlayerId: null,
    answerChallenge: null,
    winner: null,
    winReason: '',
    scoreGains: {}
  };
  scheduleTurnTimeout(room);
  broadcastRoom(room);
}

io.on('connection', socket => {
  let currentRoomCode = null;

  socket.on('room:create', ({ name }) => {
    const cleanName = String(name || '').trim().slice(0, 12) || '房主';
    const code = generateRoomCode();
    const room = {
      code,
      hostId: socket.id,
      matchCount: 0,
      turnTimeout: null,
      usedWords: [],
      config: {
        undercoverCount: 1,
        whiteboardCount: 0,
        category: '全部隨機',
        customMode: false,
        customCiv: '',
        customUnd: '',
        allowWhiteboardGuess: true,
        enableScoring: true,
        enableTimer: false,
        timerSeconds: 45,
        allowUndercoverFirst: false
      },
      players: [{
        id: socket.id,
        name: cleanName,
        avatar: AVATARS[0],
        score: 0,
        role: null,
        word: '',
        alive: true,
        connected: true
      }],
      game: null
    };
    rooms.set(code, room);
    currentRoomCode = code;
    socket.join(code);
    broadcastRoom(room);
  });

  socket.on('room:join', ({ code, name }) => {
    const cleanCode = String(code || '').trim().toUpperCase();
    const cleanName = String(name || '').trim().slice(0, 12) || '玩家';
    const room = rooms.get(cleanCode);
    if (!room) {
      socket.emit('room:error', '找不到這個房間代碼，請確認是否輸入正確！');
      return;
    }
    if (room.game && room.game.phase !== 'gameover') {
      socket.emit('room:error', '該房間正在遊戲中，請等本局結束後再加入！');
      return;
    }
    if (room.players.length >= 12) {
      socket.emit('room:error', '房間人數已滿（上限 12 人）！');
      return;
    }
    const avatar = AVATARS[room.players.length % AVATARS.length];
    room.players.push({
      id: socket.id,
      name: cleanName,
      avatar,
      score: 0,
      role: null,
      word: '',
      alive: true,
      connected: true
    });
    currentRoomCode = cleanCode;
    socket.join(cleanCode);
    broadcastRoom(room);
  });

  socket.on('room:updateConfig', patch => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    room.config = { ...room.config, ...patch };
    room.config.undercoverCount = Math.max(0, Math.min(3, Number(room.config.undercoverCount) || 0));
    room.config.whiteboardCount = Math.max(0, Math.min(2, Number(room.config.whiteboardCount) || 0));
    room.config.timerSeconds = [30, 45, 60].includes(Number(room.config.timerSeconds)) ? Number(room.config.timerSeconds) : 45;
    broadcastRoom(room);
  });

  socket.on('room:resetScores', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    room.players.forEach(p => { p.score = 0; });
    broadcastRoom(room);
  });

  socket.on('game:start', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    startMatch(room, socket);
  });

  socket.on('game:submitClue', ({ text }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'speaking') return;
    const g = room.game;
    const aliveOrder = g.speakingOrder.filter(id => room.players.find(p => p.id === id && p.alive));
    if (aliveOrder[g.turnIdx] !== socket.id) return;

    const player = room.players.find(p => p.id === socket.id);
    const clean = String(text || '').trim().slice(0, 45);
    if (!clean) return;
    if (player.word && clean.includes(player.word)) {
      socket.emit('room:error', '不能直接說出自己的詞語喔！');
      return;
    }

    g.clues.push({ round: g.round, playerId: player.id, text: clean });
    g.turnIdx++;
    if (g.turnIdx >= aliveOrder.length) {
      g.phase = 'voting';
      g.votes = {};
      clearRoomTimer(room);
    } else {
      scheduleTurnTimeout(room);
    }
    broadcastRoom(room);
  });

  socket.on('game:undercoverAnswer', ({ answer }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game) return;
    const g = room.game;
    if (g.phase !== 'speaking' && g.phase !== 'voting') return;
    const challenger = room.players.find(p => p.id === socket.id && p.alive);
    if (!challenger) return;
    const clean = String(answer || '').trim().slice(0, 24);
    if (!clean) {
      socket.emit('room:error', '請輸入你要搶答的平民詞！');
      return;
    }
    clearRoomTimer(room);
    g.answerChallenge = { challengerId: socket.id, answer: clean, votes: {} };
    g.phase = 'answer-review';
    broadcastRoom(room);
  });

  socket.on('game:reviewAnswer', ({ decision }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'answer-review' || !room.game.answerChallenge) return;
    const g = room.game;
    const ch = g.answerChallenge;
    if (socket.id === ch.challengerId) return;
    const voter = room.players.find(p => p.id === socket.id && p.alive);
    if (!voter) return;
    if (decision !== 'approve' && decision !== 'reject') return;

    ch.votes[socket.id] = decision;
    const eligible = room.players.filter(p => p.alive && p.id !== ch.challengerId);
    if (Object.keys(ch.votes).length >= eligible.length) {
      const approveCount = Object.values(ch.votes).filter(v => v === 'approve').length;
      const rejectCount = Object.values(ch.votes).filter(v => v === 'reject').length;
      const passed = approveCount > rejectCount;
      const challenger = room.players.find(p => p.id === ch.challengerId);

      if (passed && (challenger.role === 'undercover' || challenger.role === 'whiteboard')) {
        const label = challenger.role === 'undercover' ? '臥底' : '白板';
        finishGame(room, challenger.role, `${label} ${challenger.name} 搶答「${ch.answer}」獲眾人表決通過（${approveCount} 通過 / ${rejectCount} 不通過），直接獲勝！`);
      } else {
        challenger.alive = false;
        g.lastVoteSummary = {
          isAnswerReview: true,
          passed: false,
          headline: passed
            ? `😅 烏龍自曝！${challenger.avatar} ${challenger.name} 其實是平民，搶答「${ch.answer}」後直接出局！`
            : `❌ ${challenger.avatar} ${challenger.name} 搶答「${ch.answer}」未獲通過（${approveCount} 通過 / ${rejectCount} 不通過），直接出局（身分：${roleName(challenger.role)}）！`,
          reviewVotes: { ...ch.votes },
          approveCount,
          rejectCount
        };
        g.answerChallenge = null;
        const win = checkWinCondition(room.players);
        if (win) finishGame(room, win.winner, win.reason);
        else g.phase = 'vote-result';
      }
    }
    broadcastRoom(room);
  });

  socket.on('game:vote', ({ targetId }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'voting') return;
    const g = room.game;
    const voter = room.players.find(p => p.id === socket.id && p.alive);
    const target = room.players.find(p => p.id === targetId && p.alive);
    if (!voter || !target || voter.id === target.id) return;

    g.votes[voter.id] = target.id;
    const alivePlayers = room.players.filter(p => p.alive);

    if (Object.keys(g.votes).length >= alivePlayers.length) {
      const tally = {};
      alivePlayers.forEach(p => { tally[p.id] = 0; });
      Object.values(g.votes).forEach(tId => { tally[tId] = (tally[tId] || 0) + 1; });
      const maxVotes = Math.max(...Object.values(tally));
      const topIds = Object.keys(tally).filter(id => tally[id] === maxVotes);

      if (topIds.length > 1) {
        g.lastVoteSummary = { votes: { ...g.votes }, tally, tie: true, eliminatedId: null };
        g.phase = 'vote-result';
      } else {
        const elimId = topIds[0];
        const elimPlayer = room.players.find(p => p.id === elimId);
        elimPlayer.alive = false;
        g.lastVoteSummary = { votes: { ...g.votes }, tally, tie: false, eliminatedId: elimId };

        if (elimPlayer.role === 'whiteboard' && room.config.allowWhiteboardGuess) {
          g.pendingWbPlayerId = elimId;
          g.phase = 'wb-guess';
        } else {
          const win = checkWinCondition(room.players);
          if (win) finishGame(room, win.winner, win.reason);
          else g.phase = 'vote-result';
        }
      }
    }
    broadcastRoom(room);
  });

  socket.on('game:wbGuess', ({ guess }) => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'wb-guess') return;
    const g = room.game;
    if (g.pendingWbPlayerId !== socket.id) return;
    const wb = room.players.find(p => p.id === socket.id);
    const clean = String(guess || '').trim();
    if (!clean) return;

    g.pendingWbPlayerId = null;
    if (clean === g.wordData.civWord) {
      finishGame(room, 'whiteboard', `白板 ${wb.name} 猜中平民詞「${g.wordData.civWord}」，奇蹟逆轉獲勝！`);
    } else {
      const win = checkWinCondition(room.players);
      if (win) finishGame(room, win.winner, win.reason);
      else g.phase = 'vote-result';
    }
    broadcastRoom(room);
  });

  socket.on('game:nextRound', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || !room.game || room.game.phase !== 'vote-result') return;
    if (room.hostId !== socket.id) return;
    const g = room.game;
    g.round++;
    g.phase = 'speaking';
    const alive = room.players.filter(p => p.alive);
    g.speakingOrder = buildSpeakingOrder(alive, room.config.allowUndercoverFirst);
    g.turnIdx = 0;
    g.votes = {};
    scheduleTurnTimeout(room);
    broadcastRoom(room);
  });

  socket.on('game:backToLobby', () => {
    const room = rooms.get(currentRoomCode);
    if (!room || room.hostId !== socket.id) return;
    clearRoomTimer(room);
    room.game = null;
    room.players.forEach(p => { p.role = null; p.word = ''; p.alive = true; });
    broadcastRoom(room);
  });

  socket.on('disconnect', () => {
    if (!currentRoomCode) return;
    const room = rooms.get(currentRoomCode);
    if (!room) return;
    if (!room.game || room.game.phase === 'gameover') {
      room.players = room.players.filter(p => p.id !== socket.id);
    } else {
      const p = room.players.find(x => x.id === socket.id);
      if (p) p.connected = false;
    }
    if (room.players.filter(p => p.connected).length === 0) {
      clearRoomTimer(room);
      rooms.delete(currentRoomCode);
      return;
    }
    if (room.hostId === socket.id) {
      const nextHost = room.players.find(p => p.connected);
      if (nextHost) room.hostId = nextHost.id;
    }
    broadcastRoom(room);
  });
});

server.listen(PORT, () => {
  console.log(`Undercover Online server listening on http://localhost:${PORT}`);
});
