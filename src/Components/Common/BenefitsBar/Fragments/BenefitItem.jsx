import React from 'react'

function BenefitItem({ title, description, icon: Icon }) {

    return (
        <div className="flex items-center justify-center gap-4 w-full">
            <Icon
                className="size-9 xl:size-11  text-primary-500"
                strokeWidth={1.6}
            />

            <div className="flex flex-col gap-1">
                <h1 className='font-bold'>{title}</h1>
                <p className='text-xs'>{description}</p>
            </div>
        </div>
    )
}

export default BenefitItem