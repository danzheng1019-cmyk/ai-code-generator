# AI代码生成器

一个简洁的AI代码生成Web应用，使用DeepSeek API生成Python代码。

## 功能特性

- 🤖 基于DeepSeek AI模型生成高质量Python代码
- 🎨 现代化的用户界面设计
- 💡 实时代码语法高亮显示
- 📋 一键复制生成的代码
- ⚡ 快速响应，简洁易用

## 技术栈

- **后端**: FastAPI
- **前端**: 原生HTML + CSS + JavaScript
- **AI模型**: DeepSeek API（OpenAI兼容接口）
- **代码高亮**: Highlight.js

## 安装步骤

### 1. 安装依赖

```bash
pip install -r requirements.txt
```

### 2. 配置API密钥

设置DeepSeek API密钥环境变量：

**Linux/Mac:**
```bash
export DEEPSEEK_API_KEY="your_api_key_here"
```

**Windows (CMD):**
```cmd
set DEEPSEEK_API_KEY=your_api_key_here
```

**Windows (PowerShell):**
```powershell
$env:DEEPSEEK_API_KEY="your_api_key_here"
```

### 3. 启动应用

```bash
python main.py
```

或使用uvicorn直接启动：

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 4. 访问应用

在浏览器中打开：`http://localhost:8000`

## 使用方法

1. 在文本框中输入您的需求描述
   - 例如："编写一个函数，计算斐波那契数列的第n项"
   - 例如："创建一个类来管理学生信息，包括添加、删除和查询功能"

2. 点击"生成代码"按钮

3. 等待AI生成代码（通常需要几秒钟）

4. 查看生成的代码，可以点击"复制代码"按钮复制到剪贴板

## 快捷键

- **Ctrl + Enter** (或 **Cmd + Enter**): 快速生成代码

## 项目结构

```
ai-code-generator/
├── main.py              # FastAPI后端主文件
├── requirements.txt     # Python依赖
├── README.md           # 项目说明文档
├── static/             # 静态文件目录
│   ├── style.css       # 样式文件
│   └── script.js       # JavaScript交互文件
└── templates/          # HTML模板目录
    └── index.html      # 主页面
```

## API接口

### POST /generate

生成Python代码

**请求体:**
```json
{
  "description": "用户需求描述"
}
```

**响应:**
```json
{
  "code": "生成的Python代码",
  "error": null
}
```

## 注意事项

1. 需要有效的DeepSeek API密钥才能使用
2. 确保网络连接正常，能够访问DeepSeek API
3. 生成的代码仅供参考，请根据实际需求进行调整和测试
4. 本应用适合本地运行和开发使用

## 获取DeepSeek API密钥

访问 [DeepSeek官网](https://platform.deepseek.com/) 注册账号并获取API密钥。

## 许可证

MIT License
