'use client'

import React from 'react'
import Image from 'next/image'

interface Brand {
    name: string
    file: string
}

interface BrandCarouselProps {
    brands: Brand[]
}

export default function BrandCarousel({ brands }: BrandCarouselProps) {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <h2 className="text-3xl md:text-5xl font-light text-black">
                    Rent Your <span className="font-bold">Favorite Luxury Brand</span>
                </h2>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden">
                {/* 
                     We need a continuous track. 
                     We'll create 2 sets of the brands to loop seamlesssly.
                     Animation will slide from 0 to -50% (width of one set).
                */}
                <div className="flex w-max animate-scroll">
                    {/* Set 1 */}
                    <div className="flex gap-6 px-3">
                        {brands.map((brand) => (
                            <BrandCard key={`set1-${brand.name}`} brand={brand} />
                        ))}
                    </div>
                    {/* Set 2 (Duplicate for loop) */}
                    <div className="flex gap-6 px-3">
                        {brands.map((brand) => (
                            <BrandCard key={`set2-${brand.name}`} brand={brand} />
                        ))}
                    </div>
                </div>

                {/* Fade Gradients for focus */}
                <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none" />
            </div>

            <style jsx>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scroll 30s linear infinite;
                }
                .animate-scroll:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    )
}

function BrandCard({ brand }: { brand: { name: string, file: string } }) {
    return (
        <div className="w-[140px] h-[140px] md:w-[160px] md:h-[160px] flex-shrink-0 bg-white border border-gray-200 rounded-[20px] flex items-center justify-center p-6 hover:shadow-lg hover:border-black transition-all duration-300 cursor-pointer group">
            <div className="relative w-full h-full flex items-center justify-center">
                <Image
                    src={`/brands/${brand.file}`}
                    alt={brand.name}
                    width={100}
                    height={100}
                    className="object-contain max-w-full max-h-full group-hover:scale-110 transition-transform duration-300"
                    style={{ width: 'auto', height: 'auto' }}
                />
            </div>
        </div>
    )
}
