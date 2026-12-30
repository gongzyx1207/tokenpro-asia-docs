
# Authentication

TokenPro Asia uses API keys to authenticate requests to its API services.

## 1. Create an API Key

To access TokenPro API services:

1. Sign in to your TokenPro account.
2. Open the API key management section.
3. Create a new API key.
4. Copy and securely store your API key.

Keep your API key private. Do not share it publicly.

## 2. Authentication Method

For OpenAI-compatible API endpoints, include your API key in the HTTP Authorization header using the Bearer authentication scheme.

```http
Authorization: Bearer YOUR_API_KEY
```

## 3. Example Request

The following example demonstrates how to authenticate an API request using cURL.

```bash
curl -X GET "[YOUR_API_BASE_URL]/v1/models" \
  -H "Authorization: Bearer $TOKENPRO_API_KEY"
```

Replace the placeholder with your actual API Base URL.

The API key should be stored in an environment variable rather than written directly into your source code.

## 4. API Key Security

Follow these security recommendations:

- Never publish your API key in public repositories.
- Do not expose API keys in browser-side JavaScript.
- Store API keys in environment variables or a secure secrets manager.
- Avoid sharing API keys between unrelated applications.
- Revoke and replace any API key that may have been compromised.

## 5. Authentication Errors

If an API request fails with an authentication error, check:

- Whether the API key is correct.
- Whether the API key is active.
- Whether the Authorization header is correctly formatted.
- Whether the requested API endpoint supports the selected authentication method.

## 6. Protocol-Specific Authentication

Authentication requirements may differ between API protocols.

Please refer to the relevant API documentation when using OpenAI-compatible, Anthropic-compatible, or other supported interfaces.
