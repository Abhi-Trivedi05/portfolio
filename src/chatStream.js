// Network chunks can split a JSON line or even a single UTF-8 character.
export async function streamAnswer(payload, signal, update) {
  const response = await fetch("/api/chat", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), signal
  });
  if (!response.ok || !response.headers.get("content-type")?.includes("text/event-stream"))
    throw new Error("Chat unavailable");
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "", text = "", truncated = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) throw new Error("Incomplete stream");
      const lines = (buffer + value).split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]" && text.trim() && !truncated) return;
        if (!data) continue;
        const choice = JSON.parse(data).choices?.[0];
        if (choice?.finish_reason === "length") truncated = true;
        if (choice?.delta?.content) {
          text += choice.delta.content;
          update(text);
        }
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}
