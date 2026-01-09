'use client'

import React, { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import VehicleCard, { Vehicle } from '@/components/VehicleCard'

interface FeaturedCarouselProps {
    vehicles: Vehicle[]
}

export default function FeaturedCarousel({ vehicles }: FeaturedCarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)

    // Auto-scroll logic
    useEffect(() => {
        const scrollContainer = scrollRef.current
        if (!scrollContainer) return

        let scrollAmount = 0
        const speed = 1 // Pixels per frame
        let animationId: number

        const scroll = () => {
            if (isHovered) {
                animationId = requestAnimationFrame(scroll)
                return
            }

            scrollAmount += speed
            // If we've scrolled past the first set of items (assuming infinite loop visual trick or just partial)
            // For simple implementation: just scroll until end then bounce or restart?
            // Let's implement a gentle continuous scroll that resets if possible, 
            // OR just standard auto-scroll that stops at the end. Use loop for "infinite" feel?
            // "Carousel" usually implies looping. 
            // For now, let's just do a simple linear scroll that goes back to 0 when it hits the end.

            if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                scrollContainer.scrollLeft = 0
            } else {
                scrollContainer.scrollLeft += speed
            }

            animationId = requestAnimationFrame(scroll)
        }

        animationId = requestAnimationFrame(scroll)

        return () => cancelAnimationFrame(animationId)
    }, [isHovered])

    const scrollManual = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 400 // Approx card width
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            })
        }
    }

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-4xl md:text-5xl font-normal text-black">
                        Our <span className="font-bold">Luxury Cars</span> for Rent
                    </h2>
                    <Link
                        href="/cars"
                        className="hidden md:flex items-center gap-2 px-8 py-3 rounded-full border border-black font-bold hover:bg-black hover:text-white transition-all"
                    >
                        View All
                    </Link>
                </div>

                {/* Carousel Container */}
                <div
                    className="relative group"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Scroll Buttons */}
                    <button
                        onClick={() => scrollManual('left')}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>

                    <button
                        onClick={() => scrollManual('right')}
                        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Scroll Area */}
                    <div
                        ref={scrollRef}
                        className="flex gap-4 md:gap-8 overflow-x-auto pb-12 hide-scrollbar scroll-smooth snap-x snap-mandatory items-stretch"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {vehicles.map((car) => (
                            <div key={car.id} className="min-w-full md:min-w-[auto] snap-center flex">
                                <VehicleCard vehicle={car} />
                            </div>
                        ))}
                    </div>

                    {/* Bottom Manual Controls (Visible on mobile/all) */}
                    <div className="flex justify-center gap-4 mt-8 md:hidden">
                        <button
                            onClick={() => scrollManual('left')}
                            className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:border-black transition-all"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scrollManual('right')}
                            className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:border-black transition-all"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link
                        href="/cars"
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-black font-bold hover:bg-black hover:text-white transition-all"
                    >
                        View All Cars
                    </Link>
                </div>
            </div>
        </section>
    )
}
