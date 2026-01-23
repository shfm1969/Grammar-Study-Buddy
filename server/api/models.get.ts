export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const apiKey = query.apiKey as string

    if (!apiKey) {
        throw createError({
            statusCode: 400,
            statusMessage: 'API Key is required'
        })
    }

    try {
        const response = await $fetch<{ models: any[] }>(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)

        // Filter for models that support generateContent
        return (response.models || []).filter(m =>
            m.supportedGenerationMethods &&
            m.supportedGenerationMethods.includes('generateContent') &&
            m.name.includes('gemini')
        ).map(m => ({
            name: m.name,
            displayName: m.displayName
        }))

    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.message || 'Failed to fetch models'
        })
    }
})
