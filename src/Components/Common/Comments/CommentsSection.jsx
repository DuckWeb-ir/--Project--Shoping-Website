import React from 'react'
import AICommentSummary from './AICommentSummary'
import CommentCard from './CommentCard'
import RatingSummary from './RatingSummary'

function CommentsSection() {
    return (
        <div>
            {/* AI */}
            <AICommentSummary />
            {/* Coments */}
            <div className="grid md:grid-cols-9 gap-3 mt-3">
                <div className="col-span-1 md:col-span-3 space-y-3">
                   <RatingSummary />
                    <div className="box-style"></div>
                </div>
                <div className="col-span-1 md:col-span-6 space-y-3">
                    <CommentCard/>
                    <CommentCard/>
                    <CommentCard/>
                    <CommentCard/>
                    <CommentCard/>
             </div>

            </div>



        </div>
    )
}

export default CommentsSection