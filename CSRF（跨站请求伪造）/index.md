# CSRF 的核心在于 利用用户已登录状态，在用户不知情的情况下，让浏览器发送伪造请求到目标网站。

1. 假设场景
    用户 A 登录了银行网站 bank.com，浏览器保存了 Cookie（用于认证）。
    攻击者在自己的网站 evil.com 上写了一个恶意页面。
    目标：让用户 A 不知情地给攻击者转账。

2. 攻击操作示例
攻击者在自己的网站上写了一个隐藏的表单：
<!-- evil.com -->
<form action="https://bank.com/transfer" method="POST">
    <input type="hidden" name="to" value="attacker">
    <input type="hidden" name="amount" value="1000">
</form>
<script>
    document.forms[0].submit(); // 自动提交
</script>
用户 A 打开 evil.com 页面

浏览器看到 <form> 提交到 https://bank.com/transfer

浏览器会 自动带上 bank.com 的 Cookie（用户已登录）

银行服务器收到请求，验证 Cookie：认为是用户本人操作

转账成功 → 用户根本不知道发生了转账

注意：用户并没有在银行网站点击任何按钮，攻击就完成了。

3. 攻击原理总结
    CSRF 利用的是 浏览器自动带 Cookie 的特性
    服务器只凭 Cookie 验证身份
    攻击者通过第三方网站或邮件诱导用户发起请求