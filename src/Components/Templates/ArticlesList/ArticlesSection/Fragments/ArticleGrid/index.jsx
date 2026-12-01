
import React from 'react'
import ArticleCard from '../../../../../Common/Cards/ArticleCard/index'

import articles from '../../../../../../lib/articles'

function ArticleGrid() {

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 ">
            {articles.map(article => (

                <ArticleCard
                    key={article.id}
                    article={article}
                />

            ))}
        </div>
    )
}

export default ArticleGrid
