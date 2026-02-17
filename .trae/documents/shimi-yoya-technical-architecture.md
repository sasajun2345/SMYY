## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[B站API服务]
    B --> D[Supabase后端服务]
    
    subgraph "前端层"
        B --> E[UI组件库]
        B --> F[状态管理]
        B --> G[API客户端]
    end
    
    subgraph "外部服务"
        C --> H[B站直播间API]
        C --> I[B站视频API]
        D --> J[Supabase数据库]
        D --> K[Supabase存储]
    end
```

## 2. 技术描述
- **前端框架**：React@18 + TypeScript@5 + Vite@5
- **初始化工具**：vite-init
- **UI框架**：TailwindCSS@3 + Framer Motion@10（动画）
- **状态管理**：Zustand@4
- **HTTP客户端**：Axios@1
- **图标库**：Lucide React@0.3
- **后端服务**：Supabase（用于数据存储和缓存）
- **部署平台**：Vercel/Netlify

## 3. 路由定义
| 路由路径 | 页面用途 |
|----------|----------|
| / | 首页，展示主播形象、简介、直播状态 |
| /videos | 视频作品页，展示B站投稿视频列表 |
| /live | 直播间跳转页，显示直播状态和跳转按钮 |
| /about | 关于页面，详细介绍主播信息 |

## 4. API定义

### 4.1 B站直播间状态API
```
GET https://api.live.bilibili.com/room/v1/Room/get_info?room_id=1226214
```

响应数据结构：
```typescript
interface LiveRoomInfo {
  code: number;
  msg: string;
  data: {
    room_id: number;
    uid: number;
    title: string;
    live_status: number; // 1=直播中, 0=离线
    online: number; // 观看人数
    live_time: string;
  };
}
```

### 4.2 B站用户投稿API
```
GET https://api.bilibili.com/x/space/arc/search?mid=521885&ps=30&tid=0&pn=1
```

响应数据结构：
```typescript
interface VideoItem {
  aid: number;
  bvid: string;
  title: string;
  pic: string; // 封面图URL
  play: number; // 播放量
  video_review: number; // 弹幕数
  created: number; // 发布时间戳
  length: string; // 视频时长
  description: string;
}

interface VideoListResponse {
  code: number;
  data: {
    list: {
      vlist: VideoItem[];
    };
    page: {
      pn: number;
      ps: number;
      count: number;
    };
  };
}
```

### 4.3 本地缓存API（Supabase）
```
POST /api/cache/video
GET /api/cache/video/:bvid
```

用于缓存B站API数据，减少频繁调用：
```typescript
interface CachedVideo {
  bvid: string;
  title: string;
  cover_url: string;
  play_count: number;
  danmaku_count: number;
  category: string;
  cached_at: string;
}
```

## 5. 数据模型

### 5.1 数据库设计
```mermaid
erDiagram
    CACHE_DATA {
        string key PK
        json data
        timestamp cached_at
        timestamp expires_at
    }
    
    ANALYTICS {
        uuid id PK
        string page_path
        string user_agent
        string ip_address
        json interaction_data
        timestamp created_at
    }
    
    CONFIG {
        string key PK
        string value
        string description
        timestamp updated_at
    }
```

### 5.2 数据定义语言
```sql
-- 缓存数据表
create table cache_data (
    key text primary key,
    data jsonb not null,
    cached_at timestamp with time zone default now(),
    expires_at timestamp with time zone default now() + interval '1 hour'
);

-- 访问统计表
create table analytics (
    id uuid primary key default gen_random_uuid(),
    page_path text not null,
    user_agent text,
    ip_address inet,
    interaction_data jsonb,
    created_at timestamp with time zone default now()
);

-- 配置表
create table config (
    key text primary key,
    value text not null,
    description text,
    updated_at timestamp with time zone default now()
);

-- 创建索引
create index idx_cache_data_expires_at on cache_data(expires_at);
create index idx_analytics_created_at on analytics(created_at desc);
create index idx_analytics_page_path on analytics(page_path);

-- 初始配置数据
insert into config (key, value, description) values
('bilibili_uid', '521885', 'B站用户ID'),
('live_room_id', '1226214', '直播间ID'),
('fan_group_id', '1108648146', '粉丝群号'),
('cache_duration', '3600', '缓存时长(秒)');
```

## 6. 组件架构

### 6.1 核心组件结构
```
src/
├── components/
│   ├── common/
│   │   ├── Header.tsx          # 顶部导航
│   │   ├── Footer.tsx          # 底部信息
│   │   ├── Loading.tsx         # 加载动画
│   │   └── ErrorBoundary.tsx   # 错误边界
│   ├── home/
│   │   ├── HeroBanner.tsx      # 顶部横幅
│   │   ├── VtuberProfile.tsx   # 主播形象展示
│   │   ├── LiveStatus.tsx      # 直播状态模块
│   │   └── FanGroup.tsx        # 粉丝群入口
│   ├── videos/
│   │   ├── VideoCard.tsx       # 视频卡片
│   │   ├── VideoGrid.tsx       # 视频网格
│   │   └── CategoryFilter.tsx  # 分类筛选
│   └── ui/
│       ├── Button.tsx          # 自定义按钮
│       ├── Card.tsx            # 卡片容器
│       └── ParticleBackground.tsx # 粒子背景
├── hooks/
│   ├── useBilibiliApi.ts       # B站API封装
│   ├── useCache.ts             # 缓存管理
│   └── useAnalytics.ts         # 数据统计
├── utils/
│   ├── api.ts                  # API工具函数
│   ├── animation.ts            # 动画配置
│   └── constants.ts            # 常量定义
└── types/
    ├── bilibili.ts             # B站API类型
    └── app.ts                  # 应用自定义类型
```

### 6.2 性能优化策略
- **图片优化**：使用WebP格式，懒加载，CDN加速
- **代码分割**：按路由拆分代码，减少初始加载体积
- **缓存策略**：API数据本地缓存1小时，减少B站API调用
- **预加载**：预加载关键资源，提升用户体验
- **压缩优化**：启用Gzip压缩，优化打包体积

## 7. 部署配置

### 7.1 环境变量
```env
VITE_BILIBILI_UID=521885
VITE_LIVE_ROOM_ID=1226214
VITE_FAN_GROUP_ID=1108648146
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 7.2 构建配置
```json
{
  "build": {
    "target": "esnext",
    "minify": "terser",
    "terserOptions": {
      "compress": {
        "drop_console": true,
        "drop_debugger": true
      }
    }
  }
}
```

### 7.3 监控与统计
- **访问统计**：记录页面访问、用户行为数据
- **性能监控**：监控页面加载时间、API响应时间
- **错误追踪**：收集运行时错误，便于问题定位
- **SEO优化**：生成sitemap，配置meta标签，提升搜索排名