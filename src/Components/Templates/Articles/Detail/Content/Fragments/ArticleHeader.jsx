import React from 'react'
import Button from '../../../../../Ui/Btn'
import { Heart, MessageCircle, Share2 } from 'lucide-react'
import ArticleActions from './ArticleActions'

function ArticleHeader({ src, name, date }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Author */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="size-12 shrink-0 overflow-hidden rounded-full border-2 border-primary-500 sm:size-16 md:size-18 md:border-3">
                    <img src={src} alt={name} className="size-full object-cover" />
                </div>
                <div className="flex min-w-0 flex-col gap-1 sm:gap-1.5">
                    <p className="truncate text-sm font-black sm:text-base">{name}</p>
                    <p className="text-xs sm:text-sm">{date}</p>
                </div>
            </div>

            {/* Actions */}
            <ArticleActions title={"hpln"} likes={24} comments={8} />
        </div>
    )
}

export default ArticleHeader