// Client helper to call the local proxy route at /api/claude
export async function callClaude(prompt: string, opts?: { model?: string; max_tokens?: number }) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, model: opts?.model, max_tokens: opts?.max_tokens }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error || `Claude proxy failed: ${res.status}`);
  }

  return res.json();
}
