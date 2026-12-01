import React from 'react'
import Slider from '../../../Common/Slider'
import SectionTitle from '../../../Common/SectionTitle'
import { Newspaper } from 'lucide-react'
import articles from '../../../../lib/articles'
import ArticleCard from '../../../Common/Cards/ArticleCard'

function BestArticles() {
    return (
        <div>
            <SectionTitle text="پربازدید ترین مقالات ماه" btn={'مشاهده همه مقالات'} />
            <Slider>
                {articles.map(article => (
                    <div key={article.id} className="w-100">
                        <ArticleCard article={article} />
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default BestArticles