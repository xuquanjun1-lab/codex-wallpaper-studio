const STYLE_HINTS: Record<string, string> = {
  cinematic: "photorealistic cinematic lighting, sophisticated color grading, premium production design",
  concept: "high-end environment concept art, painterly realism, rich atmospheric depth",
  minimal: "minimal atmospheric composition, restrained palette, elegant negative space",
  anime: "cinematic anime background art, detailed environment, refined lighting",
};

const ALLOWED_QUALITIES = new Set(["low", "medium", "high"]);
const MAX_REFERENCE_BYTES = 12 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const apiKey = request.headers.get("x-openai-key")?.trim();
    if (!apiKey || !apiKey.startsWith("sk-")) {
      return Response.json({ error: "请提供有效的 OpenAI API Key。" }, { status: 401 });
    }

    const incoming = await request.formData();
    const prompt = String(incoming.get("prompt") || "").trim();
    const style = String(incoming.get("style") || "cinematic");
    const quality = String(incoming.get("quality") || "medium");
    const reference = incoming.get("reference");

    if (!prompt || prompt.length > 1200) {
      return Response.json({ error: "提示词长度需要在 1 到 1200 字之间。" }, { status: 400 });
    }
    if (!ALLOWED_QUALITIES.has(quality)) {
      return Response.json({ error: "不支持的输出质量。" }, { status: 400 });
    }

    const wallpaperPrompt = [
      "Create a standalone desktop wallpaper for a Codex coding application.",
      "Landscape 3:2 composition. Keep the left 48 percent low-detail and dark enough for readable navigation.",
      "Place the main visual interest on the right. Keep the lower center calm for a text composer.",
      "No interface, no windows, no readable text, no logos, no watermark, no border.",
      STYLE_HINTS[style] || STYLE_HINTS.cinematic,
      `User direction: ${prompt}`,
    ].join("\n");

    let openAIResponse: Response;
    if (reference instanceof File && reference.size > 0) {
      if (!reference.type.startsWith("image/") || reference.size > MAX_REFERENCE_BYTES) {
        return Response.json({ error: "参考图必须是小于 12 MB 的图片。" }, { status: 400 });
      }
      const body = new FormData();
      body.set("model", "gpt-image-2");
      body.set("prompt", wallpaperPrompt);
      body.set("size", "1536x1024");
      body.set("quality", quality);
      body.set("output_format", "jpeg");
      body.set("output_compression", "88");
      body.append("image[]", reference, reference.name || "reference.png");
      openAIResponse = await fetch("https://api.openai.com/v1/images/edits", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}` },
        body,
      });
    } else {
      openAIResponse = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-image-2",
          prompt: wallpaperPrompt,
          size: "1536x1024",
          quality,
          output_format: "jpeg",
          output_compression: 88,
        }),
      });
    }

    const result = await openAIResponse.json() as {
      data?: Array<{ b64_json?: string }>;
      error?: { message?: string; code?: string };
    };
    if (!openAIResponse.ok) {
      const detail = result.error?.message || "OpenAI 图像服务暂时不可用。";
      return Response.json({ error: detail }, { status: openAIResponse.status });
    }
    const base64 = result.data?.[0]?.b64_json;
    if (!base64) return Response.json({ error: "图像服务没有返回图片。" }, { status: 502 });
    return Response.json({ image: `data:image/jpeg;base64,${base64}` });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "生成过程中出现未知错误。" },
      { status: 500 },
    );
  }
}
