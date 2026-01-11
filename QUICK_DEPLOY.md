# 🚀 快速部署指南

本指南将帮助您在5分钟内完成永久部署。

## 方案一：Railway（最推荐）⭐⭐⭐⭐⭐

### 第一步：登录Railway

1. 访问 https://railway.app/
2. 点击右上角 **"Sign in"**
3. 使用GitHub账号登录（推荐）

### 第二步：部署项目

1. 登录后，点击 **"New Project"**
2. 选择 **"Deploy from GitHub repo"**
3. 在仓库列表中找到并选择：**`danzheng1019-cmyk/ai-code-generator`**
4. Railway会自动开始部署

### 第三步：配置环境变量

1. 在项目页面，点击你的服务（service）
2. 切换到 **"Variables"** 标签
3. 点击 **"New Variable"**
4. 添加以下环境变量：
   - **变量名**: `DEEPSEEK_API_KEY`
   - **变量值**: 你的DeepSeek API密钥
5. 点击 **"Add"** 保存

### 第四步：获取访问URL

1. 在服务页面，切换到 **"Settings"** 标签
2. 找到 **"Domains"** 部分
3. 点击 **"Generate Domain"**
4. Railway会自动生成一个公网访问地址，例如：
   - `https://ai-code-generator-production.up.railway.app`

### 完成！🎉

现在你的应用已经永久部署完成，可以通过生成的URL访问。

---

## 方案二：Render（免费永久）⭐⭐⭐⭐

### 第一步：登录Render

1. 访问 https://render.com/
2. 点击 **"Get Started"** 或 **"Sign In"**
3. 使用GitHub账号登录

### 第二步：创建Web Service

1. 点击右上角 **"New +"**
2. 选择 **"Web Service"**
3. 点击 **"Connect account"** 连接GitHub（如果还没连接）
4. 在仓库列表中找到：**`danzheng1019-cmyk/ai-code-generator`**
5. 点击 **"Connect"**

### 第三步：配置服务

填写以下信息：

- **Name**: `ai-code-generator`（或任何你喜欢的名字）
- **Region**: 选择离你最近的区域
- **Branch**: `master`
- **Root Directory**: 留空
- **Runtime**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### 第四步：选择套餐

- 选择 **"Free"** 套餐（完全免费）
- 注意：免费套餐会在15分钟无活动后休眠

### 第五步：添加环境变量

1. 在配置页面向下滚动到 **"Environment Variables"**
2. 点击 **"Add Environment Variable"**
3. 添加：
   - **Key**: `DEEPSEEK_API_KEY`
   - **Value**: 你的DeepSeek API密钥

### 第六步：部署

1. 点击页面底部的 **"Create Web Service"**
2. 等待部署完成（约2-3分钟）
3. 部署成功后，Render会提供一个URL，例如：
   - `https://ai-code-generator.onrender.com`

### 完成！🎉

---

## 方案三：Vercel（需要调整代码）⭐⭐⭐

Vercel主要用于静态网站和Serverless函数，需要调整代码结构。

### 使用Vercel CLI部署

1. **安装Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   cd ai-code-generator
   vercel
   ```

4. **配置环境变量**
   ```bash
   vercel env add DEEPSEEK_API_KEY
   ```
   然后输入你的DeepSeek API密钥

5. **生产环境部署**
   ```bash
   vercel --prod
   ```

---

## 获取DeepSeek API密钥

### 步骤：

1. 访问 https://platform.deepseek.com/
2. 注册/登录账号
3. 进入 **"API Keys"** 页面
4. 点击 **"Create API Key"**
5. 复制生成的密钥（格式类似：`sk-xxxxxxxxxxxxx`）
6. 妥善保存密钥（不要分享给他人）

### 费用说明：

- DeepSeek API采用按量计费
- 新用户通常有免费额度
- 建议在控制台设置使用限额

---

## 部署后验证

### 检查应用是否正常运行：

1. 访问你的部署URL
2. 应该看到AI代码生成器的界面
3. 输入测试需求，例如："编写一个函数计算两个数的和"
4. 点击"生成代码"
5. 如果成功生成代码，说明部署完成！

### 如果遇到问题：

1. **页面无法访问**
   - 检查部署状态是否完成
   - 查看部署平台的日志

2. **API调用失败**
   - 确认DEEPSEEK_API_KEY环境变量已正确配置
   - 检查API密钥是否有效
   - 确认API余额是否充足

3. **应用启动失败**
   - 查看部署日志中的错误信息
   - 确认requirements.txt中的依赖是否正确安装

---

## 项目信息

- **GitHub仓库**: https://github.com/danzheng1019-cmyk/ai-code-generator
- **技术栈**: FastAPI + HTML/CSS/JS + DeepSeek AI
- **部署配置**: 已包含Procfile、Dockerfile、docker-compose.yml

---

## 自定义域名（可选）

部署完成后，你可以绑定自己的域名：

### Railway:
1. 在项目设置中找到 "Domains"
2. 点击 "Custom Domain"
3. 输入你的域名并按照提示配置DNS

### Render:
1. 在服务设置中找到 "Custom Domains"
2. 点击 "Add Custom Domain"
3. 输入域名并配置DNS记录

---

## 监控和维护

### 查看日志：
- Railway: 在项目页面点击 "Logs"
- Render: 在服务页面点击 "Logs"

### 更新应用：
- 只需将代码推送到GitHub
- 部署平台会自动重新部署

### 设置使用限额：
- 在DeepSeek控制台设置API使用限额
- 在部署平台设置资源使用限额

---

## 需要帮助？

如有问题，请查看：
- 完整部署文档：`DEPLOYMENT.md`
- 项目README：`README.md`
- DeepSeek文档：https://platform.deepseek.com/docs

祝部署顺利！🚀
