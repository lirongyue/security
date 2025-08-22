# CSRF Token
    服务器生成随机 token，每次请求都必须带上
    攻击者无法知道 token，伪造请求必失败
<form action="/transfer" method="POST">
  <input type="hidden" name="csrfToken" value="随机生成的token">
</form>

服务器验证 token：
if (req.body.csrfToken !== req.session.csrfToken) {
  return res.status(403).send('CSRF验证失败');
}


# SameSite Cookie
Set-Cookie: sessionid=abc123; SameSite=Strict; Secure

浏览器不会在跨站请求时带 Cookie → 攻击失败

# 双重验证

对敏感操作要求额外验证（短信、密码）