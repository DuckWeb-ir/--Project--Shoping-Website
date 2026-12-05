import React from "react";
import SectionTitle from "../Components/Common/SectionTitle";
import { LOREM_TEXT } from "../lib/constants.js";
import Accordion from "../Components/Common/Accordion";
import { Link } from "react-router";
import { FaExternalLinkAlt } from "react-icons/fa";
import { MessageCircleQuestionMark, Phone } from "lucide-react";
import faqData from "../lib/faqData.js";
import Header from "../Components/Templates/AboutUS/Header/index.jsx";
import Button from "../Components/Ui/Btn.jsx";

const AboutUSPage = () => {
    return (
        <main id="about-us" className="container my-10  ">
            {/* Header */}
            <Header />
            <div className="w-full mt-10 flex flex-col-reverse lg:flex-row gap-10 justify-between items-center">
                {/* FAQ Section */}
                <div className="">
                    <Accordion
                        options={faqData}
                        title={"سوالات متداول برای کاربران"}
                        titleIcon={<MessageCircleQuestionMark
                        />}
                    />
                </div>
                <div>
                    <img src="assets\static\QaA.png" />
                </div>
            </div>
            {/* Contact Section */}
            <div className="mb-4 mt-10">
                <SectionTitle text="پاسخ خود را پیدا نکردید؟" />
                <p className="mb-4">
                    شما می‌توانید
                    <Link
                        className="inline-block px-1 font-bold underline text-blue-500"
                        to="/contact-us"
                    >
                        از طریق این صفحه
                    </Link>
                    با ما تماس بگیرید و سوال خود را از تیم فنی شاپینو بپرسید !
                </p>

                <Button
                    to={"/contact-us"}
                    variant="dark"
                    icon={<Phone />}
                >

                    <span>صفحه تماس با ما </span>
                </Button>
            </div>
        </main>
    );
};

export default AboutUSPage;
