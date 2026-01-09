const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export const VehicleService = {
    // Get all vehicles with optional filters
    async getVehicles(filters?: { brand?: string; bodyType?: string; minPrice?: number; maxPrice?: number }) {
        const params = new URLSearchParams()
        if (filters?.brand) params.set('brand', filters.brand)
        if (filters?.maxPrice) params.set('maxPrice', filters.maxPrice.toString())

        // Note: bodyType filter logic would need to be added to API params if supported

        try {
            const res = await fetch(`${API_URL}/vehicles?${params.toString()}`, { cache: 'no-store' })
            if (!res.ok) throw new Error('Failed to fetch vehicles')
            return await res.json()
        } catch (e) {
            console.error(e)
            return []
        }
    },

    // Get single vehicle by ID
    async getVehicleById(id: string) {
        try {
            const res = await fetch(`${API_URL}/vehicles/${id}`, { cache: 'no-store' })
            if (!res.ok) return null
            return await res.json()
        } catch (e) {
            console.error(e)
            return null
        }
    },

    // Get all brands
    async getBrands() {
        // Temporary: fetching all vehicles to get brands
        const vehicles = await this.getVehicles()
        const brands = new Set(vehicles.map((v: any) => v.brand))
        return Array.from(brands).map(b => ({ brand: b as string }))
    }
}
