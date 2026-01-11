# 部署指南

本文档提供多种永久部署方案，您可以根据需求选择合适的平台。

## 方案一：Railway（推荐）

Railway是一个现代化的部署平台，支持自动部署和免费额度。

### 部署步骤

1. **访问Railway官网**
   - 打开 https://railway.app/
   - 使用GitHub账号登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择仓库：`danzheng1019-cmyk/ai-code-generator`

3. **配置环境变量**
   - 在项目设置中添加环境变量：
   - `DEEPSEEK_API_KEY` = 您的DeepSeek API密钥

4. **部署完成**
   - Railway会自动检测Procfile并部署
   - 部署完成后会提供公网访问URL

### Railway特点
- ✅ 免费额度：每月$5美元额度
- ✅ 自动部署：Git推送后自动重新部署
- ✅ 自定义域名：支持绑定自己的域名
- ✅ HTTPS支持：自动配置SSL证书

---

## 方案二：Render

Render是另一个优秀的部署平台，提供免费套餐。

### 部署步骤

1. **访问Render官网**
   - 打开 https://render.com/
   - 使用GitHub账号登录

2. **创建Web Service**
   - 点击 "New +" → "Web Service"
   - 连接GitHub仓库：`danzheng1019-cmyk/ai-code-generator`

3. **配置服务**
   - Name: `ai-code-generator`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

4. **添加环境变量**
   - 在 "Environment" 标签页添加：
   - `DEEPSEEK_API_KEY` = 您的DeepSeek API密钥

5. **部署**
   - 点击 "Create Web Service"
   - 等待部署完成

### Render特点
- ✅ 免费套餐：永久免费（有限制）
- ✅ 自动部署：Git推送后自动更新
- ✅ 自定义域名：支持
- ⚠️ 注意：免费套餐会在15分钟无活动后休眠

---

## 方案三：Vercel（需要调整）

Vercel主要用于静态网站和Serverless函数，需要将FastAPI改为Serverless架构。

### 部署步骤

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

### Vercel特点
- ✅ 免费额度：慷慨的免费套餐
- ✅ 全球CDN：访问速度快
- ⚠️ 需要调整：需要将FastAPI改为Serverless函数

---

## 方案四：Heroku（付费）

Heroku是老牌PaaS平台，但已取消免费套餐。

### 部署步骤

1. **安装Heroku CLI**
   ```bash
   curl https://cli-assets.heroku.com/install.sh | sh
   ```

2. **登录Heroku**
   ```bash
   heroku login
   ```

3. **创建应用**
   ```bash
   cd ai-code-generator
   heroku create ai-code-generator-app
   ```

4. **设置环境变量**
   ```bash
   heroku config:set DEEPSEEK_API_KEY=your_api_key_here
   ```

5. **部署**
   ```bash
   git push heroku master
   ```

### Heroku特点
- ✅ 稳定可靠：企业级平台
- ✅ 丰富插件：数据库、监控等
- ❌ 付费：最低$5/月

---

## 方案五：自托管（VPS）

如果您有自己的服务器，可以使用Docker或直接部署。

### 使用Docker部署

1. **创建Dockerfile**（已包含在项目中）

2. **构建镜像**
   ```bash
   docker build -t ai-code-generator .
   ```

3. **运行容器**
   ```bash
   docker run -d -p 8000:8000 \
     -e DEEPSEEK_API_KEY=your_api_key_here \
     --name ai-code-generator \
     ai-code-generator
   ```

### 使用Systemd服务

1. **创建服务文件**
   ```bash
   sudo nano /etc/systemd/system/ai-code-generator.service
   ```

2. **配置服务**
   ```ini
   [Unit]
   Description=AI Code Generator
   After=network.target

   [Service]
   Type=simple
   User=ubuntu
   WorkingDirectory=/path/to/ai-code-generator
   Environment="DEEPSEEK_API_KEY=your_api_key_here"
   ExecStart=/usr/bin/python3 main.py
   Restart=always

   [Install]
   WantedBy=multi-user.target
   ```

3. **启动服务**
   ```bash
   sudo systemctl enable ai-code-generator
   sudo systemctl start ai-code-generator
   ```

---

## 推荐方案对比

| 平台 | 免费额度 | 自动部署 | 自定义域名 | 难度 | 推荐度 |
|------|---------|---------|-----------|------|--------|
| Railway | ✅ $5/月 | ✅ | ✅ | ⭐ | ⭐⭐⭐⭐⭐ |
| Render | ✅ 永久免费 | ✅ | ✅ | ⭐ | ⭐⭐⭐⭐ |
| Vercel | ✅ 慷慨 | ✅ | ✅ | ⭐⭐ | ⭐⭐⭐ |
| Heroku | ❌ 付费 | ✅ | ✅ | ⭐ | ⭐⭐ |
| VPS | 💰 服务器费用 | ❌ | ✅ | ⭐⭐⭐ | ⭐⭐⭐ |

---

## 获取DeepSeek API密钥

无论选择哪种部署方案，都需要DeepSeek API密钥：

1. 访问 https://platform.deepseek.com/
2. 注册/登录账号
3. 进入API Keys页面
4. 创建新的API密钥
5. 复制密钥并妥善保存

---

## 注意事项

1. **API密钥安全**：不要将API密钥提交到Git仓库
2. **环境变量**：务必在部署平台配置DEEPSEEK_API_KEY环境变量
3. **费用控制**：注意API调用费用，建议设置使用限额
4. **监控日志**：定期查看应用日志，确保正常运行

---

## 故障排查

### 应用无法启动
- 检查环境变量是否正确配置
- 查看部署平台的日志输出
- 确认requirements.txt中的依赖版本

### API调用失败
- 验证DEEPSEEK_API_KEY是否有效
- 检查API余额是否充足
- 确认网络连接正常

### 页面无法访问
- 检查端口配置（使用$PORT环境变量）
- 确认防火墙设置
- 验证域名DNS解析

---

## 技术支持

如有问题，请访问：
- GitHub仓库：https://github.com/danzheng1019-cmyk/ai-code-generator
- DeepSeek文档：https://platform.deepseek.com/docs
