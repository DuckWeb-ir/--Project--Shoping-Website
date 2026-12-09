import React from 'react'
import { CalendarDays, Eye, Feather, MousePointer2 } from 'lucide-react'
import Button from '../../../Ui/Btn'

function ArticleCard({ article }) {
    return (
        <article className="group overflow-hidden w-full bg-white transition-all duration-300 md:hover:-translate-y-1 hover:shadow-lg rounded-2xl shadow-card-md border border-secondary-200/80">

            {/* Image */}
            <div className="relative aspect-video sm:aspect-16/10 lg:h-55 lg:aspect-auto overflow-hidden m-3 sm:m-4 rounded-xl sm:rounded-2xl">
                <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 sm:top-5 sm:right-5 rounded-md bg-primary-50 px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs text-primary-600">
                    {article.category}
                </span>
            </div>

            {/* Content */}
            <div className="space-y-2 sm:space-y-3 p-3 sm:p-4 pt-0 sm:pt-0">

                <h3 className="flex items-start gap-2 line-clamp-2 min-h-12 sm:min-h-14 text-sm font-bold leading-6 sm:leading-7 text-gray-800">
                    <div className="text-primary-600 shrink-0 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                        <Feather />
                    </div>
                    {article.title}
                </h3>

                <p className="line-clamp-2 text-[11px] sm:text-xs leading-5 sm:leading-6 text-gray-500">
                    {article.description}
                </p>

                {/* Footer */}
                <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-3 border-t border-secondary-200 pt-3 text-xs text-gray-400">

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <div className="flex items-center gap-1">
                            <Eye size={17} className="text-primary-600 shrink-0" />
                            <span>{article.view}</span>
                        </div>

                        <p className="flex items-center gap-1 text-xs text-gray-400">
                            <CalendarDays size={14} className="text-primary-600 shrink-0" />
                            {article.date}
                        </p>
                    </div>

                    <Button
                        icon={<MousePointer2 />}
                        iconPosition="left"
                        iconSize="md"
                        size="responsive"
                        className="w-full min-[420px]:w-auto justify-center shrink-0"
                    >
                        مطالعه
                    </Button>

                </div>
            </div>
        </article>
    )
}

export default ArticleCard