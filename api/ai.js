export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ reply: "Method not allowed" });
    }

    const { message } = req.body;

    const API_URL = "https://ark.cn-beijing.volces.com/api/v3/chat/completions";
    const API_KEY = "5ace7707-6eb8-4d64-aa31-99174c09e212";
    const MODEL = "doubao-seed-2-0-lite-260215";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`,
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [{ role: "user", content: message }],
            }),
        });

        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || "无响应";
        res.status(200).json({ reply });
    } catch (err) {
        res.status(500).json({ reply: "AI 服务暂时不可用" });
    }
}