const PageLabel = ({ label }) => {
    return (
        <div
            className="w-full before:mx-auto h-px flex text-muted-foreground items-center justify-center  primary-border relative mt-5"
        >
            <span className="absolute px-14 bg-background text-lg border-border font-bold  border-r-5 border-l-5 ">{label}</span>
        </div>
    );
};

export default PageLabel;
