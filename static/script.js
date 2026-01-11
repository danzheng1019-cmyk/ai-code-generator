// 生成代码函数
async function generateCode() {
    const description = document.getElementById('description').value.trim();
    const generateBtn = document.getElementById('generateBtn');
    const btnText = document.getElementById('btnText');
    const btnLoading = document.getElementById('btnLoading');
    const outputSection = document.getElementById('outputSection');
    const errorSection = document.getElementById('errorSection');
    const codeOutput = document.getElementById('codeOutput');
    const errorMessage = document.getElementById('errorMessage');

    // 验证输入
    if (!description) {
        alert('请输入需求描述！');
        return;
    }

    // 隐藏之前的输出和错误
    outputSection.style.display = 'none';
    errorSection.style.display = 'none';

    // 显示加载状态
    generateBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    try {
        // 调用后端API
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ description: description })
        });

        const data = await response.json();

        if (data.error) {
            // 显示错误
            errorMessage.textContent = data.error;
            errorSection.style.display = 'block';
        } else if (data.code) {
            // 显示生成的代码
            codeOutput.textContent = data.code;
            // 应用语法高亮
            hljs.highlightElement(codeOutput);
            outputSection.style.display = 'block';
        }
    } catch (error) {
        // 显示网络错误
        errorMessage.textContent = `网络错误: ${error.message}`;
        errorSection.style.display = 'block';
    } finally {
        // 恢复按钮状态
        generateBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// 复制代码函数
function copyCode() {
    const codeOutput = document.getElementById('codeOutput');
    const code = codeOutput.textContent;

    // 使用Clipboard API复制
    navigator.clipboard.writeText(code).then(() => {
        // 显示复制成功提示
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ 已复制！';
        copyBtn.style.background = '#2196F3';

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#4caf50';
        }, 2000);
    }).catch(err => {
        alert('复制失败，请手动复制代码');
        console.error('复制失败:', err);
    });
}

// 支持Enter键快捷提交（Ctrl+Enter或Cmd+Enter）
document.getElementById('description').addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        generateCode();
    }
});
