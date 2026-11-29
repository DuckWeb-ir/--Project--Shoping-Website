import React from 'react'
import RatingStars from './Fragments/RatingStars'
import Button from '../../Ui/‌Btn'
import { MessageSquarePlus } from 'lucide-react'

function RatingSummary() {

    const rate = 3.5
    return (
        <div className='sticky top-20 box-style'>
            <div className="flex flex-col justify-center items-center m-auto gap-2">
                {/* rate */}
                <div className="">
                    <div className="flex items-end gap-1.5 justify-center">
                        <p className='text-6xl font-bold'>{rate}</p>
                        <p className='text-lg pb-3'>از 5</p>
                    </div>
                    <p className='text-sm text-center '>(از مجموع 15 نظر)</p>
                </div>
                {/* Star */}
                <RatingStars size={30} rating={rate} />
                {/* Add Commet Btn */}
                <Button
                    className={"w-full"}
                    icon={<MessageSquarePlus />}
                >
                    ثبت دیدگاه جدید
                </Button>
            </div>
        </div>
    )
}

export default RatingSummary