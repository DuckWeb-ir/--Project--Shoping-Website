import { ChevronLeft, Radar } from "lucide-react";
import Button from "../Ui/Btn";

const SectionTitle = ({ text, description, btn = false, btnText = 'مشاهده همه ', icon = <Radar />, children }) => {

    return (
        <div className="flex items-center justify-between gap-2 sm:gap-4 group mb-3">
            {/* Title */}
            <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-1.5 sm:gap-2">

                    <div className="shrink-0 text-primary-500 transition-transform group-hover:scale-110 [&>svg]:size-5 sm:[&>svg]:size-6">
                        {icon}
                    </div>
                    <div className="flex flex-center min-w-0 gap-1.5 sm:gap-2">
                        <h2 className="truncate text-base sm:text-lg lg:text-xl font-extrabold">{text}</h2>
                        <h1>{children}</h1>
                    </div>

                </div>

                {String(description).length ? (
                    <p className="max-w-2xl text-xs sm:text-sm text-slate-400 line-clamp-2">{description}</p>
                ) : null}
            </div>
            {/* Btn */}
            {btn ?
                <div className="shrink-0 text-xs sm:text-sm">
                    <Button
                        icon={<ChevronLeft />}
                        iconPosition="left"
                        iconHover="translate"
                        size="responsive"
                    >
                        {typeof btn === "string" ? btn : "مشاهده همه"}
                    </Button>
                </div>
                : null
            }
        </div>
    );
};

export default SectionTitle;