import { ThumbsUp } from 'lucide-react'
import React from 'react'
import RatingStars from './Fragments/RatingStars'
import Avatar from '../../../../public/assets/static/Avatar.png'

function CommentCard() {
    return (
        <div className='box-style'>
            {/* Header */}
            <div className="flex ">
                {/* User info  */}
                <div className="w-full flex justify-between items-center  ">
                    <div className="flex gap-3">
                        {/* Avatar */}
                        <div className="bg-blue-500 size-12 rounded-full">
                            <img src={Avatar} alt="" className='object-cover'/>
                        </div>
                        <div className="flex flex-col justify-around text-sm ">
                            {/* name */}
                            <p className='font-bold'>احمد خمیس آبادی</p>
                            <RatingStars rating={4} />
                        </div>
                    </div>
                    <div className="text-sm">
                        {/* date */}
                        <p>1381/02/31</p>
                    </div>
                </div>
                {/* Action BTN */}
                <div className="">

                </div>
            </div>
            {/* Comment text */}
            <p className='pt-2 p-3 text-sm leading-6'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد کتابهای زیادی در شصت و سه درصد گذشته حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد</p>
        </div>
    )
}

export default CommentCard