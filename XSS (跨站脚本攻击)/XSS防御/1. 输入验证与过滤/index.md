# 输入验证与过滤
1.    白名单验证：只允许预定义的合法字符通过
2.    黑名单过滤：过滤<, >, ", ', &, /等特殊字符
3.    正则表达式校验：对邮箱、电话等格式化输入进行严格校验

# 输出编码
1.  HTML实体编码：将特殊字符转换为HTML实体
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

2.  DOMPurify - 最流行的HTML清理库
    import DOMPurify from 'dompurify';
    const clean = DOMPurify.sanitize(dirtyInput);

# 安全DOM操作
    禁止使用 innerHTML / outerHTML / document.write / eval / new Function
    避免使用：
    element.innerHTML = userInput;
    document.write(userInput);

    推荐使用：
    element.textContent = userInput;
    element.setAttribute('data-value', userInput);

# URL 参数（URL Context）
    场景：URL 查询参数、路径，如：
    <a href="/search?q=用户输入">搜索</a>
    风险：如果输入中带 &redirect=evil.com，可能导致跳转攻击
    编码方式：使用 encodeURIComponent 进行 URL 编码
    function encodeURL(str) {
        return encodeURIComponent(str);
    }

# Cookie 安全
设置 Cookie 时加上 HttpOnly，防止 JS 读取：
Set-Cookie: token=abc123; HttpOnly; Secure; SameSite=Strict

