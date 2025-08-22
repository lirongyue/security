# 在前端安全中，CSP（Content Security Policy，内容安全策略） 
是防止 XSS 攻击的重要手段，它通过浏览器限制页面加载和执行的资源来源，
从而降低注入恶意脚本的风险。

# CSP 基础概念
CSP 是通过 HTTP 响应头或者 <meta> 标签设置的策略，常用指令包括：
| 指令                         | 作用                |
| -------------------------- | ----------------- |
| `default-src`              | 默认资源加载源           |
| `script-src`               | JS 脚本来源           |
| `style-src`                | CSS 样式来源          |
| `img-src`                  | 图片来源              |
| `connect-src`              | Ajax/WebSocket 来源 |
| `frame-src`                | iframe 来源         |
| `object-src`               | 插件或 Flash 来源      |
| `report-uri` / `report-to` | 报告违规请求            |

常用值：
'self' → 当前域名
'unsafe-inline' → 允许 inline script/style（不安全，不推荐）
'unsafe-eval' → 允许 eval()（不安全）
URL 列表 → 指定可信域

# node后端配置
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", 
    "default-src 'self'; 
     script-src 'self'; 
     style-src 'self' 
     https://cdn.jsdelivr.net;
     img-src 'self' data:; connect-src 'self';"
  );
  next();
});

# 通过 <meta> 标签（静态 HTML 页面）
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' https://cdn.jsdelivr.net;">

