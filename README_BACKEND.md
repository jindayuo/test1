# PetPals - 宠物领养应用

一个完整的前后端一体化的宠物领养应用，使用 React + TypeScript 构建前端，Node.js + Express 构建后端 API，Supabase 作为数据库。

## 项目结构

```
petpals/
├── backend/                 # 后端 API 服务
│   ├── routes/             # API 路由
│   │   ├── pets.js         # 宠物相关 API
│   │   ├── users.js        # 用户相关 API
│   │   ├── favorites.js    # 收藏功能 API
│   │   ├── messages.js     # 消息功能 API
│   │   └── applications.js # 领养申请 API
│   ├── server.js           # 服务器入口
│   ├── package.json
│   └── .env.example       # 环境变量示例
├── supabase/              # Supabase 数据库配置
│   ├── schema.sql          # 数据库表结构
│   └── seed.sql           # 示例数据
├── components/            # React 组件
├── context/               # React Context
├── pages/                 # 页面组件
├── services/              # API 服务层
│   └── api.ts            # API 客户端
├── App.tsx
├── types.ts
├── constants.ts
└── package.json
```

## 功能特性

### 前端功能
- 🐕 宠物浏览和筛选（按类别：狗/猫）
- ❤️ 收藏功能
- 📝 领养申请表单
- 💬 消息通知系统
- 👤 个人资料管理
- 🌙 深色模式支持

### 后端 API
- RESTful API 设计
- 宠物 CRUD 操作
- 用户管理
- 收藏管理
- 消息系统
- 领养申请管理

## 快速开始

### 1. 设置 Supabase 数据库

1. 访问 [Supabase](https://supabase.com/) 并创建一个新项目
2. 在 Supabase 项目的 SQL Editor 中执行以下文件：
   - 首先执行 `supabase/schema.sql` 创建表结构
   - 然后执行 `supabase/seed.sql` 插入示例数据

3. 获取你的 Supabase 凭证：
   - Project URL
   - anon/public key

### 2. 配置后端环境变量

```bash
cd backend
cp .env.example .env
```

编辑 `.env` 文件：

```env
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 3. 安装依赖并启动后端

```bash
cd backend
npm install
npm run dev
```

后端服务将在 `http://localhost:3001` 启动

### 4. 配置前端环境变量

在项目根目录创建 `.env` 文件：

```env
VITE_API_URL=http://localhost:3001
```

### 5. 安装前端依赖并启动

```bash
npm install
npm run dev
```

前端应用将在 `http://localhost:5173` 启动

## API 端点

### 宠物相关
- `GET /api/pets` - 获取所有宠物（支持查询参数：category, search）
- `GET /api/pets/:id` - 获取单个宠物详情

### 用户相关
- `GET /api/users/:id` - 获取用户信息
- `POST /api/users` - 创建新用户
- `PUT /api/users/:id` - 更新用户信息

### 收藏相关
- `GET /api/favorites/:userId` - 获取用户收藏列表
- `POST /api/favorites` - 添加/移除收藏
- `DELETE /api/favorites` - 移除收藏

### 消息相关
- `GET /api/messages/:userId` - 获取用户消息列表
- `PUT /api/messages/:id/read` - 标记消息为已读
- `POST /api/messages` - 创建新消息

### 领养申请相关
- `GET /api/applications/:userId` - 获取用户申请列表
- `GET /api/applications/:userId/:petId` - 获取特定申请
- `POST /api/applications` - 提交领养申请
- `PUT /api/applications/:id` - 更新申请状态

## 数据库表结构

### 主要表
- `shelters` - 收容所信息
- `pets` - 宠物信息
- `pet_traits` - 宠物特征（多对多关系）
- `users` - 用户信息
- `favorites` - 用户收藏
- `messages` - 消息通知
- `adoption_applications` - 领养申请

## 技术栈

### 前端
- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS

### 后端
- Node.js
- Express
- Supabase Client
- CORS

### 数据库
- PostgreSQL (通过 Supabase)

## 部署

### 前端部署

1. 构建生产版本：
```bash
npm run build
```

2. 将 `dist` 目录部署到静态托管服务（如 Vercel、Netlify）

### 后端部署

1. 推荐使用 Render、Railway 或 Heroku 等 Node.js 托管服务
2. 设置环境变量
3. 部署后更新前端 `VITE_API_URL` 为生产环境 URL

## 开发说明

### 添加新的 API 端点

1. 在 `backend/routes/` 创建新的路由文件
2. 在 `backend/server.js` 中注册路由
3. 在 `services/api.ts` 中添加对应的客户端方法

### 数据库迁移

使用 Supabase 的 SQL Editor 执行迁移脚本，或使用 Supabase CLI 进行版本控制。

## 许可证

MIT License
