# 用透明 iframe 覆盖页面诱导用户点击

# 预防方案
1. 设置安全响应头（推荐）
    X-Frame-Options
    res.setHeader('X-Frame-Options', 'DENY');
        DENY → 任何网站都不能嵌入
        SAMEORIGIN → 只有同源页面能嵌入
        ALLOW-FROM https://example.com → 允许指定网站（⚠️ 只部分浏览器支持）

    Nginx 示例：
    add_header X-Frame-Options "DENY";

    新标准，比 X-Frame-Options 更灵活。
    res.setHeader('Content-Security-Policy', "frame-ancestors 'none'");
        frame-ancestors 'none' → 完全禁止
        frame-ancestors 'self' → 仅允许自己
        frame-ancestors https://example.com → 允许指定站点

2. JS 防御（辅助手段）
    可以检测页面是否被嵌入到 iframe 中，如果是，则跳出：
    try {
        if (window.top !== window.self) {
            window.top.location = window.location;
        }
    } catch (e) {
        // 跨域时这里会抛 SecurityError，不要紧，
        // 真正的拦截已经靠 HTTP 头来做了
    }
    
3. 双击确认 / 二次验证
    比如转账操作，要求输入密码或验证码，避免被“蒙版”覆盖直接点按钮。

