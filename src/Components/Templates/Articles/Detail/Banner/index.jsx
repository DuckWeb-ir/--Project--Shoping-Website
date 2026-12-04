import React from "react";

const BlogBanner = ({ imageSrc, alt }) => {
    return (
        <div className="w-full aspect-video overflow-hidden rounded-2xl">
            <img
                className="w-full h-full object-cover object-center"
                src={imageSrc}
                alt={alt}
            />
        </div>
    );
};

export default BlogBanner;