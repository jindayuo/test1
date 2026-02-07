# Vercel 部署指南

本项目已配置为在 Vercel 上部署，包含前端 React 应用和后端 Serverless Functions。

## 项目结构

```
petpals/
├── api/                    # Vercel Serverless Functions
│   ├── _supabase.js       # Supabase 客户端配置
│   ├── pets.js            # 宠物列表 API
│   ├── pets/[id].js       # 宠物详情 API
│   ├── users/[id].js      # 用户 API
│   ├── favorites/[userId].js  # 收藏 API
│   ├── messages/[userId].js    # 消息 API
│   ├── messages/[id]/read.js   # 消息已读 API
│   └── applications/      # 领养申请 API
├── pages/                 # React 页面
├── components/            # React 组件
├── services/             # API 服务
└── vercel.json           # Vercel 配置
```

## 部署步骤

### 1. 推送代码到 GitHub

首先将代码推送到 GitHub 仓库：

```bash
git add .
git commit -m "Add Vercel deployment configuration"
git push origin main
```

### 2. 在 Vercel 上部署

#### 方法一：通过 Vercel Dashboard

1. 访问 [vercel.com](https://vercel.com) 并登录
2. 点击 "Add New Project"
3. 导入你的 GitHub 仓库 `jindayuo/test1`
4. 配置环境变量：
   - `SUPABASE_URL`: 你的 Supabase 项目 URL
   - `SUPABASE_ANON_KEY`: 你的 Supabase 匿名密钥
5. 点击 "Deploy"

#### 方法二：通过 Vercel CLI

1. 安装 Vercel CLI：
```bash
npm install -g vercel
```

2. 登录 Vercel：
```bash
vercel login
```

3. 部署项目：
```bash
vercel
```

4. 按照提示配置项目，添加环境变量后完成部署

### 3. 配置环境变量

在 Vercel 项目设置中添加以下环境变量：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `SUPABASE_URL` | Supabase 项目 URL | `https://deodpjhctgnppmlrpjpa.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase 匿名密钥 | `sb_publishable_w46v_zxFaJb0gZvUHtQNFQ_OAFkYlPQ` |

### 4. 验证部署

部署完成后，Vercel 会提供一个 URL（如 `https://petpals.vercel.app`）。访问该 URL 验证应用是否正常运行。

## API 端点

部署后，API 端点将自动映射到以下路径：

- `GET /api/pets` - 获取宠物列表
- `GET /api/pets/:id` - 获取宠物详情
- `GET /api/users/:id` - 获取用户信息
- `POST /api/users` - 创建用户
- `PUT /api/users/:id` - 更新用户
- `GET /api/favorites/:userId` - 获取收藏列表
- `POST /api/favorites` - 切换收藏状态
- `DELETE /api/favorites` - 删除收藏
- `GET /api/messages/:userId` - 获取消息列表
- `POST /api/messages` - 创建消息
- `PUT /api/messages/:id/read` - 标记消息已读
- `GET /api/applications/:userId` - 获取申请列表
- `GET /api/applications/:userId/:petId` - 获取特定申请
- `POST /api/applications` - 创建申请
- `PUT /api/applications/:id` - 更新申请状态

## 本地开发

### 前端开发

```bash
npm run dev
```

前端将运行在 `http://localhost:3000`

### 后端开发（本地）

```bash
cd backend
npm run dev
```

后端将运行在 `http://localhost:3001`

### 使用 Vercel 本地开发

```bash
vercel dev
```

这将同时运行前端和 Serverless Functions。

## 故障排除

### 1. API 请求失败

检查环境变量是否正确配置：
- 在 Vercel Dashboard 的项目设置中确认环境变量
- 确保使用的是正确的 Supabase URL 和密钥

### 2. 构建失败

检查 `vercel.json` 配置是否正确，确保所有依赖都在 `package.json` 中。

### 3. 数据库连接问题

确保 Supabase 项目正常运行，并且 RLS 策略允许访问。

## 技术栈

- **前端**: React 19 + TypeScript + Vite
- **后端**: Vercel Serverless Functions (Node.js)
- **数据库**: Supabase (PostgreSQL)
- **部署**: Vercel

## 许可证

MIT
