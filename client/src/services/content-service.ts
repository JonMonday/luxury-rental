const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export const ContentService = {
    // Get Home Page Content
    async getHomePageContent() {
        try {
            const res = await fetch(`${API_URL}/content/home`, { cache: 'no-store' })
            if (!res.ok) return { hero: null, brands: [], testimonials: [], faqs: [] }
            return await res.json()
        } catch (e) {
            console.error(e)
            return { hero: null, brands: [], testimonials: [], faqs: [] }
        }
    },

    // Get Content for any page by key
    async getPageContent(pageKey: string) {
        try {
            const res = await fetch(`${API_URL}/content/${pageKey}`, { cache: 'no-store' })
            if (!res.ok) return {}
            return await res.json()
        } catch (e) {
            console.error(e)
            return {}
        }
    },

    async getAllFAQs() {
        try {
            const res = await fetch(`${API_URL}/faqs`, { cache: 'no-store' })
            if (!res.ok) return []
            return await res.json()
        } catch (e) {
            console.error(e)
            return []
        }
    },

    async getSocialLinks() {
        // Placeholder until generic endpoint created
        return []
    }

}
