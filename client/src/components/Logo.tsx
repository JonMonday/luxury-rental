'use client'

import React from 'react'
import Link from 'next/link'

interface LogoProps {
    className?: string
    light?: boolean
}

export default function Logo({ className = '', light = true }: LogoProps) {
    return (
        <Link href="/" className={`flex items-center gap-3 group ${className}`}>
            {/* Left Section: LR */}
            <div className={`
                flex items-center justify-center 
                w-16 h-16 rounded-full border-2 
                ${light ? 'border-white/20 bg-white/5' : 'border-black/10 bg-black/5'} 
                transition-all duration-700 group-hover:bg-[#25D366]/10 group-hover:border-[#25D366]/30
            `}>
                <span className={`
                    text-3xl font-serif italic tracking-tighter 
                    ${light ? 'text-white' : 'text-black'}
                `}>
                    LR
                </span>
            </div>

            {/* Right Section: LUXURY RENTAL */}
            <div className="flex flex-col justify-center">
                <span className={`
                    text-2xl font-bold tracking-[0.1em] uppercase leading-none
                    ${light ? 'text-white' : 'text-black'}
                `}>
                    Luxury
                </span>
                <span className={`
                    text-[12px] font-light tracking-[0.4em] uppercase mt-2 leading-none
                    ${light ? 'text-[#25D366]' : 'text-[#1a9a4b]'}
                `}>
                    Rentals
                </span>
            </div>
        </Link>
    )
}
