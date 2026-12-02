import React from 'react'
import HeroContent from './Fragments/HeroContent'
import HeroSlider from './Fragments/‌HeroSlider'

function HeroSection() {
    return (
        <section className="mt-2.5 overflow-hidden rounded-3xl bg-linear-to-b from-secondary-500 via-secondary-700 to-secondary-900 md:relative md:aspect-video 2xl:aspect-auto 2xl:h-150">            {/* slider */}
            <div className="aspect-video md:absolute md:inset-0 md:aspect-auto">
                <HeroSlider />
            </div>

            {/* overlay, */}
            <div className="hidden md:block md:absolute md:inset-y-0 md:right-0 md:z-5 md:w-[65%] md:bg-linear-to-l md:from-black/60 md:via-black/35 md:to-transparent md:pointer-events-none" />

            {/* content */}
            <div className="md:absolute md:inset-y-0 md:right-0 md:z-10 md:w-1/2 md:overflow-hidden md:pointer-events-none">
                <HeroContent />
            </div>
        </section>
    )
}

export default HeroSection