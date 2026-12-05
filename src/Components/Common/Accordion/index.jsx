import React from "react";
import AccordionItem from "./Item";
import SectionTitle from "../SectionTitle";
import { MessageCircleQuestionMark } from "lucide-react";

const Accordion = ({ options, title, titleIcon }) => {
    return (
        <div className="box-style flex flex-col gap-1 overflow-hidden w-full mx-auto ">
            <div className="py-3">
                {title &&
                    <SectionTitle
                        text={title}
                        icon={titleIcon}
                    />
                }
            </div>
            {options.map((option) => {
                return <AccordionItem {...option} key={option.id} />;
            })}
        </div>
    );
};

export default Accordion;
