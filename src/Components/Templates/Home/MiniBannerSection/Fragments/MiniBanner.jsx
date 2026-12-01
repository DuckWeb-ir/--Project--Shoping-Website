import React from 'react'

function MiniBanner({ img }) {
    return (
        <div className="w-full rounded-2xl overflow-hidden">
            <img
                src={img}
                className='w-full h-full object-cover'
            />
        </div>
    )
}

export default MiniBanner