from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from openai import OpenAI
import os

app = FastAPI()

# 挂载静态文件目录
app.mount("/static", StaticFiles(directory="static"), name="static")

# 初始化OpenAI客户端（使用DeepSeek API）
client = OpenAI(
    api_key=os.getenv("DEEPSEEK_API_KEY", ""),
    base_url="https://api.deepseek.com"
)

class CodeRequest(BaseModel):
    description: str

class CodeResponse(BaseModel):
    code: str
    error: str = None

@app.get("/", response_class=HTMLResponse)
async def read_root():
    """返回主页HTML"""
    with open("templates/index.html", "r", encoding="utf-8") as f:
        return f.read()

@app.post("/generate", response_model=CodeResponse)
async def generate_code(request: CodeRequest):
    """调用DeepSeek API生成Python代码"""
    try:
        if not client.api_key:
            raise HTTPException(status_code=500, detail="DEEPSEEK_API_KEY未设置")
        
        # 构建提示词
        prompt = f"""你是一个Python代码生成助手。根据用户的需求描述，生成简洁、高质量的Python代码。

用户需求：{request.description}

请只返回Python代码，不要包含任何解释或markdown标记。代码应该：
1. 简洁易懂
2. 包含必要的注释
3. 遵循Python最佳实践
4. 可以直接运行"""

        # 调用DeepSeek API
        response = client.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {"role": "system", "content": "你是一个专业的Python代码生成助手。"},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=2000
        )
        
        # 提取生成的代码
        generated_code = response.choices[0].message.content.strip()
        
        # 清理可能的markdown代码块标记
        if generated_code.startswith("```python"):
            generated_code = generated_code[9:]
        if generated_code.startswith("```"):
            generated_code = generated_code[3:]
        if generated_code.endswith("```"):
            generated_code = generated_code[:-3]
        generated_code = generated_code.strip()
        
        return CodeResponse(code=generated_code)
    
    except Exception as e:
        return CodeResponse(code="", error=f"生成代码时出错: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
