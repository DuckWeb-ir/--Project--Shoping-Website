import React from "react";
import { useParams } from "react-router";
import BlogBanner from "../Components/Templates/Articles/Detail/Banner";
import Content from "../Components/Templates/Articles/Detail/Content";
import { LONG_TEXT } from "../lib/constants";
import RelatedBlogs from "../Components/Templates/Articles/Detail/RelatedArticles";
import CommentsSection from "../Components/Common/Comments/CommentsSection";
import Breadcrumbs from "../Components/Common/Breadcrumbs";
import BlogHeader from "../Components/Templates/Articles/Detail/Content/Fragments/ArticleHeader";
import NewsletterForm from "../Components/Common/NewsletterForm";
import Sidebar from "../Components/Templates/Articles/List/Sidebar";

const BlogPage = () => {
    const { blogID } = useParams();
    return (
        <main id="blog-page" className="relative grid grid-cols-1 xl:grid-cols-12 gap-5 my-10 container ">
            <div id="content" className="col-span-1 xl:col-span-9">
                <div className="mb-3">
                    <Breadcrumbs />
                </div>
                <BlogBanner
                    imageSrc="https://www.huaweicentral.com/wp-content/uploads/2026/08/Honor-Turbo.jpg"
                    alt="Honor Turbo"
                />

                <div className="relative z-10 space-y-10 pt-10 -mt-15 box-style w-[95%] m-auto">
                    <BlogHeader
                        name="امین سعیدی"
                        id="@this_peyman"
                        src="/assets/static/peyman-ahmadi.jpg"
                        date="1381/02/31"
                    />
                    <Content
                        text={LONG_TEXT}
                        title={"شیائومی ۱۷ اولترا و پشتیبانی از اتصال ماهواره ای!؟"}
                    />
                    <RelatedBlogs />
                    <CommentsSection />
                </div>
            </div>
            <div id="sidebar" className=" col-span-1 xl:col-span-3 ">
                <div className="">
                    <Sidebar />
                    <NewsletterForm sidebar="true" />
                </div>
            </div>
        </main>
    );
};

export default BlogPage;
