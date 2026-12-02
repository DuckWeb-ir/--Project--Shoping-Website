import { useNavigate } from "react-router";

const ErrorPageLayout = ({ title, highlight, description, imgSrc, children }) => {


    return (
        <main className="container w-full flex items-center justify-center ">
            {/* Main Content */}
            <div className="flex flex-col-reverse lg:flex-row items-center justify-around gap-5 lg:gap-2 text-center box-style my-10 lg:my-40 bg-linear-to-br from-primary-50 via-white to-primary-100/60">
                {/* Error Message & Actions */}
                <div className="lg:w-1/3 flex flex-col items-center justify-center gap-6 ">
                    {/* Title */}
                    <div className="flex flex-col gap-3 lg:gap-5 font-extrabold">
                        <h2 className="text-4xl lg:text-5xl  font text-secondary-800 leading-15">
                            {title}
                        </h2>
                        <h2 className="text-6xl lg:text-7xl  text-primary-700 ">
                            {highlight}
                        </h2>
                    </div>

                    <p className=" leading-8 text-secondary-500">
                        {description}
                    </p>

                    {/* Navigation Actions */}
                    <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                        {children}
                    </div>
                </div>

                {/* Error Illustration */}
                <div className="lg:w-1/2  h-64 sm:h-72 lg:h-96 xl:h-112 ">
                    <img
                        src={imgSrc}
                        alt="Error image"
                        className="size-full object-contain"
                    />
                </div>
            </div>
        </main>
    );
};

export default ErrorPageLayout;