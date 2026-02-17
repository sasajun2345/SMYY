export interface Video {
  bvid: string;        // B站视频ID (如 BV1SV6iBDE4U)
  title: string;       // 视频标题
  cover: string;       // 封面图片URL (本地路径或网络链接)
  playCount: number;   // 播放量
  danmakuCount: number;// 弹幕数
  duration: string;    // 时长 (如 "04:20")
  publishDate: string; // 发布日期 (如 "2023-10-24")
}

// 在这里手动配置你的视频列表
export const MOCK_VIDEOS: Video[] = [
  {
    bvid: 'BV1pfrsB5Eka', 
    title: '【3D原创PV】「私は雨/我是雨」',
    cover: '/我是雨.jpg',
    playCount: 1574,
    danmakuCount: 1,
    duration: '03:41',
    publishDate: '2026-1-16'
  },
  {
    bvid: 'BV1NLmpBtE2o', 
    title: '𝕹𝖔𝖇𝖚𝖉𝖞 𝕭𝖚𝖙 𝕸𝖊 『 非我莫属 』【翻唱】',
    cover: '/NOBODY BUT ME.jpg',
    playCount: 2900,
    danmakuCount: 2,
    duration: '03:48',
    publishDate: '2023-12-12'
  },
  {
    bvid: 'BV1tTYxzJE5W',
    title: '【世弥Yoya/模型展示】ハート111／Heart111',
    cover: '/HEART111.jpg',
    playCount: 1400,
    danmakuCount: 1,
    duration: '01:52',
    publishDate: '2025-08-18'
  },
  {
    bvid: 'BV1kKPte7EpH',
    title: '背后发生案件却持续肯恰那叮叮叮叮',
    cover: '/肯恰那.jpg',
    playCount: 2348,
    danmakuCount: 0,
    duration: '00:11',
    publishDate: '2025-02-25'
  },
  {
    bvid: 'BV1BippziEjQ',
    title: '描改手书✦超萌御翻唱！†天天天国地獄国†//灰音Haine&世弥Yoya',
    cover: '/天天天国地狱国.jpg',
    playCount: 12000,
    danmakuCount: 16,
    duration: '03:51',
    publishDate: '2025-09-14'
  },
  {
    bvid: 'BV1peuJzPEWx',
    title: '【SOW人狼部】砂之惑星',
    cover: '/砂之惑星.jpg',
    playCount: 19000,
    danmakuCount: 10,
    duration: '03:56',
    publishDate: '2025-07-15'
  },
   {
    bvid: 'BV1VPT2zQEhb',
    title: '【世弥Yoya&秋凛子Rinco】少女レイ',
    cover: '/少女レイ.jpg',
    playCount: 8678,
    danmakuCount: 7,
    duration: '04:51',
    publishDate: '2025-06-08'
  },
   {
    bvid: 'BV1VCHvz4EN9',
    title: '和姐妹出去玩就这样拍视频',
    cover: '/姐妹.jpg',
    playCount: 17000,
    danmakuCount: 0,
    duration: '00:06',
    publishDate: '2025-09-11'
  },
  // 你可以在这里继续添加新的视频对象
  // 复制上面的结构，修改 bvid, title, cover 等字段即可
];
