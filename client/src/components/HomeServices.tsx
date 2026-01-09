'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ContentService } from '@/services/content-service'

export default function HomeServices() {
    const [content, setContent] = useState<any>(null)

    useEffect(() => {
        const fetchContent = async () => {
            const data = await ContentService.getPageContent('services')
            setContent(data)
        }
        fetchContent()
    }, [])

    if (!content) return null

    const services = [
        {
            id: 'rental',
            title: content.rental?.subtitle || 'Luxury Car Rental Services',
            description: content.rental?.description || 'Find the best Luxury Car Rentals in Gambia with Luxury Rentals.',
            image: content.rental?.image || 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=800&q=80',
            link: '/services#rental'
        },
        {
            id: 'chauffeur',
            title: content.chauffeur?.subtitle || 'Luxury Chauffeur Services',
            description: content.chauffeur?.description || 'Ride in style and elegance with our luxury chauffeur services in Gambia.',
            image: content.chauffeur?.image || 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=800&q=80',
            link: '/services#chauffeur'
        },
        {
            id: 'vip',
            title: content.vip?.subtitle || 'Drive Like a VIP',
            description: content.vip?.description || 'Rent Cars with VIP number plates in Gambia, unique Luxury symbols.',
            image: content.vip?.image || 'https://images.unsplash.com/photo-1631295868223-632658513171?auto=format&fit=crop&w=800&q=80',
            link: '/services#vip'
        }
    ]

    return (
        <section className="relative bg-white pb-32">
            {/* Dark Header part */}
            <div className="relative bg-black rounded-[40px] mx-4 md:mx-10 py-24 md:py-32 overflow-hidden">
                {/* Background Image of a car */}
                <div className="absolute inset-0 opacity-40">
                    <Image
                        src="/home/home-service.webp"
                        alt="Hero background"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black z-0" />

                <div className="relative z-10 container mx-auto px-6 text-center text-white">
                    <h5 className="text-sm font-bold uppercase tracking-[0.2em] mb-6">Our Rental Services</h5>
                    <h2 className="text-4xl md:text-6xl font-light mb-8 max-w-4xl mx-auto leading-tight">
                        {content.intro?.title || 'That Redefines Luxury Travel'}
                    </h2>
                    <p className="text-gray-300 max-w-2xl mx-auto mb-10 font-light text-lg">
                        {content.intro?.summary || 'We specialize in Luxury Car hire across Gambia, creating complete Luxury experiences.'}
                    </p>
                    <Link
                        href="/services"
                        className="inline-block border border-white/30 px-10 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 font-bold uppercase text-sm"
                    >
                        View All
                    </Link>
                </div>
            </div>

            {/* Service Cards Container */}
            <div className="container mx-auto px-6 -mt-24 md:-mt-32 relative z-20 top-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div key={idx} className="bg-white rounded-[30px] p-4 shadow-2xl border border-gray-100 flex flex-col h-full group transition-transform duration-300 hover:-translate-y-2">
                            <div className="relative h-[250px] w-full mb-8 rounded-[24px] overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className="px-4 pb-4 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold mb-4 text-black group-hover:text-gray-700 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 mb-8 font-light leading-relaxed flex-grow">
                                    {service.description}
                                </p>
                                <Link
                                    href={service.link}
                                    className="text-black font-bold uppercase text-sm tracking-widest border-b border-black/10 pb-2 w-max hover:border-black transition-all"
                                >
                                    Know More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
