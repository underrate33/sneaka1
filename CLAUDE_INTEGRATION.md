Integration notes: Anthropic Claude proxy

- Add your Claude API key to `.env.local` (do NOT commit):

  CLAUDE_API_KEY=sk-...your-key...

- Server route available at: `POST /api/claude`
  - Body: `{ "prompt": "...", "model": "claude-2.1", "max_tokens": 500 }`
  - Response: JSON from Anthropic API (proxied)

- Client usage example (browser):

```js
import { callClaude } from '@/lib/claudeClient';

async function ask() {
  const result = await callClaude('สรุปหัวข้อนี้สั้น ๆ: ...', { max_tokens: 300 });
  console.log(result);
}
```

- Security: rotate your key if you accidentally shared it. Keep the key in server env only.
