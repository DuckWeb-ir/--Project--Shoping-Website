const Content = ({ title, text }) => {
    return (
        <article className="px-4 sm:px-5">
            {/* title */}
            <h1 className="pb-3 text-lg font-black! leading-8 sm:pb-4 sm:text-xl md:pb-5 md:text-2xl md:leading-10">
                {title}
            </h1>

            {/* blogText */}
            <div className="wrap-break-word text-sm leading-7 tracking-wide text-slate-800 sm:text-base sm:leading-8 md:text-justify">
                {text || "درحال بارگذاری..."}
            </div>
        </article>
    );
};

export default Content;