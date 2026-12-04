import React, { useState } from 'react'
import Button from '../../../../../Ui/Btn'
import { Heart, MessageCircle, Share2 } from 'lucide-react'

function ArticleActions({
    title,
    url,
    likes = 0,
    comments = 0,
    initialLiked = false,
    onLike,
    commentsTargetId = 'comments',
}) {
    const [liked, setLiked] = useState(initialLiked)
    const [likeCount, setLikeCount] = useState(likes)

    const handleShare = async () => {
        const shareUrl = url || window.location.href

        if (navigator.share) {
            try {
                await navigator.share({ title, url: shareUrl })
            } catch {
                // کاربر پنجره‌ی اشتراک‌گذاری را بست
            }
            return
        }

        try {
            await navigator.clipboard.writeText(shareUrl)
        } catch {
            // clipboard در دسترس نیست
        }
    }

    const handleComments = () => {
        document
            .getElementById(commentsTargetId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const handleLike = () => {
        const next = !liked
        setLiked(next)
        setLikeCount((c) => c + (next ? 1 : -1))
        onLike?.(next)
    }

    return (
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
                icon={<Share2 />}
                onClick={handleShare}
                aria-label="اشتراک‌گذاری"
                size='responsive'

            />

            <Button
                icon={<MessageCircle />}
                onClick={handleComments}
                aria-label="رفتن به نظرات"
                size='responsive'
            >
                <p className='md:text-lg pt-1'>
                    {comments > 0 && comments}
                </p>
            </Button>

            <Button
                icon={
                    <Heart
                        className={liked ? 'text-red-500' : ''}
                        fill={liked ? 'currentColor' : 'none'}
                    />
                }
                onClick={handleLike}
                aria-pressed={liked}
                aria-label={liked ? 'برداشتن لایک' : 'لایک'}
                size='responsive'

            >
                <p className='md:text-lg pt-1'>
                    {likeCount > 0 && likeCount}
                </p>
            </Button>
        </div>
    )
}

export default ArticleActions