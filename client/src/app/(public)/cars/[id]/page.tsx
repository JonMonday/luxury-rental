import { VehicleService } from '@/services/vehicle-service'
import BookingWidget from '@/components/BookingWidget'

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const vehicle = await VehicleService.getVehicleById(id)

    if (!vehicle) return <div className="text-center py-40">Vehicle not found</div>

    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left Column: Gallery & Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Main Image */}
                        <div className="aspect-video bg-gray-200 rounded-3xl overflow-hidden">
                            <img
                                src={vehicle.images[0]?.url || 'https://via.placeholder.com/800x600'}
                                alt={vehicle.model}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Gallery Thumbnails (Static Placeholder for demo if >1 image) */}
                        {vehicle.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {vehicle.images.slice(1).map(((img: any, i: number) => (
                                    <div key={i} className="aspect-video rounded-xl overflow-hidden bg-gray-100 cursor-pointer">
                                        <img src={img.url} className="w-full h-full object-cover hover:opacity-80 transition-opacity" />
                                    </div>
                                )))}
                            </div>
                        )}

                        {/* Info */}
                        <div>
                            <span className="text-[#25D366] font-bold tracking-widest uppercase text-sm mb-2 block">{vehicle.brand}</span>
                            <h1 className="text-5xl font-bold mb-6">{vehicle.model} <span className="text-gray-300 ml-2">{vehicle.year}</span></h1>

                            <div className="flex flex-wrap gap-4 mb-8">
                                <Badge label={`${vehicle.seats} Seats`} />
                                <Badge label={vehicle.transmission} />
                                <Badge label={vehicle.fuelType} />
                                <Badge label={vehicle.bodyType} />
                                <Badge label={vehicle.color || 'Standard'} />
                            </div>

                            <h3 className="text-2xl font-bold mb-4">DESCRIPTION</h3>
                            <p className="text-gray-500 leading-relaxed text-lg mb-8">
                                {vehicle.description || 'Experience luxury with this premium vehicle. Perfect for business meetings, special events, or just cruising the city.'}
                            </p>

                            <h3 className="text-2xl font-bold mb-4">BOOKED PERIODS</h3>
                            <BookedPeriods bookings={vehicle.bookings || []} blocks={vehicle.blocks || []} />
                        </div>
                    </div>

                    {/* Right Column: Booking Widget */}
                    <div className="lg:col-span-1">
                        <BookingWidget vehicle={vehicle} />
                    </div>
                </div>
            </div>
        </div>
    )
}

function Badge({ label }: { label: string }) {
    return (
        <span className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-bold border border-gray-200">
            {label}
        </span>
    )
}

function BookedPeriods({ bookings = [], blocks = [] }: { bookings: any[], blocks: any[] }) {
    // Combine and sort (Simplified visual list)
    if (bookings.length === 0 && blocks.length === 0) {
        return <p className="text-gray-400 italic">This vehicle is fully available for the upcoming month.</p>
    }

    // Quick demo list
    return (
        <ul className="space-y-2 bg-gray-50 p-6 rounded-xl border border-gray-100">
            <li className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Unavailable Dates</li>
            {/* Mock logic since explicit dates might not be in seed or fetched yet */}
            {bookings.map((b, i) => (
                <li key={i} className="text-red-500 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    {new Date(b.startAt).toLocaleDateString()} — {new Date(b.endAt).toLocaleDateString()} (Booked)
                </li>
            ))}
            {blocks.map((b, i) => (
                <li key={i} className="text-orange-500 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    {new Date(b.startAt).toLocaleDateString()} — {new Date(b.endAt).toLocaleDateString()} (Maintenance)
                </li>
            ))}
        </ul>
    )
}
