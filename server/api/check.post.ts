export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { apiKey, model, text } = body

    if (!apiKey || !model || !text) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing required fields: apiKey, model, or text'
        })
    }

    const prompt = `Please check the grammar of the following sentence. If there are errors, provide the corrected sentence and a brief explanation. If it is correct, simply state that it is correct. IMPORTANT: You must reply in Traditional Chinese (正體中文) only.\n\nSentence: "${text}"`;

    try {
        const response = await $fetch<any>(`https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            body: {
                contents: [{
                    parts: [{ text: prompt }]
                }]
            }
        })

        if (response.candidates && response.candidates[0] && response.candidates[0].content) {
            const resultText = response.candidates[0].content.parts.map((p: any) => p.text).join('')
            return { result: resultText }
        } else {
            throw createError({
                statusCode: 502,
                statusMessage: 'Invalid response from AI provider'
            })
        }

    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.message || 'Grammar check failed'
        })
    }
})
