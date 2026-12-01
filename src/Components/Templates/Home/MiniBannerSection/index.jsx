import React from 'react'
import MiniBanner from './Fragments/MiniBanner'

function MiniBannerSection() {
    return (
        <div>
            <div className="flex flex-col lg:flex-row gap-5  ">
                <MiniBanner img='assets/static/miniBanner/miniBanner1.png' />
                <MiniBanner img='assets/static/miniBanner/miniBanner2.png' />

            </div>
        </div>
    )
}

export default MiniBannerSection