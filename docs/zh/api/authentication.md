# API 身份认证

TokenPro Asia 使用 API Key 对 API 请求进行身份认证。

## 1. 获取 API Key

1. 登录 TokenPro Asia 管理后台。
2. 进入 API Key 管理页面。
3. 创建新的 API Key。
4. 复制并妥善保存 API Key。

请注意：API Key 通常只在创建时完整显示一次。

## 2. 请求认证方式

对于 OpenAI 兼容接口，通常使用 HTTP Bearer Token 方式认证。

请求头示例：

```http
Authorization: Bearer YOUR_API_KEY