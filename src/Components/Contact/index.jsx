import { ChevronLeft, Clock, GlobeCheck, Mail, Map, MapPin, MapPinned, MessageCircle, MessageCircleMore, MessageCircleOff, MessageCircleQuestionMark, MessageSquareX, Navigation, Phone, Send, UserRound } from 'lucide-react'
import React from 'react'
import Input from '../Ui/Input'
import Textarea from '../Ui/Textarea'
import Button from '../Ui/Btn'
import SectionTitle from '../Common/SectionTitle'
import Maps from './Maps'

import contactusImg from '../../../public/assets/static/contactus.png'
import SectionHeader from '../Common/SectionHeader'
import { FaFacebook, FaInstagram, FaTelegramPlane, FaTwitter, FaYoutube } from 'react-icons/fa'

function Contact() {
    return (
        <div className='container mt-20 '>


            {/* Header */}
            <SectionHeader
                title="با ما در ارتباط باشید"
                description="تیم پشتيبانى تكنولند هميشه آماده پاسخگویی به سوالات و اریه بهترين راه حل ها براى شماست."
                img={contactusImg}
            />

            {/* Main  */}

            <div className="">
                {/* راه های ارتباط غیر حضوری */}
                <div className="flex flex-col xl:flex-row gap-5 xl:gap-10 mt-10">

                    {/* Message Form */}
                    <div className="xl:w-[40%] box-style p-7 xl:p-10">

                        {/* Form Header */}
                        <div className="flex-center flex-col gap-3">

                            <div className="flex-center gap-2">
                                <Send className='text-primary-500' />

                                <div className="font-bold text-lg text-center">
                                    پیام خود را همین جا برای ما ارسال کنید
                                </div>
                            </div>

                            <p className='text-sm max-w-105 text-secondary-500 text-center'>
                                سوال، پیشنهاد یا انتقاد دارید؟ پیام خود را ارسال کنید،
                                ما در سریع ترین زمان با شما تماس می گیریم.
                            </p>

                        </div>

                        {/* Form */}
                        <form className="flex flex-col mt-10 gap-4">

                            <div className="flex flex-col md:flex-row gap-2 w-full">

                                <Input
                                    name="name"
                                    label="نام و نام خانوادگی"
                                    placeholder="احمد خمیس آبادی"
                                    icon={<UserRound />}
                                />

                                <Input
                                    label="شماره موبایل"
                                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                                    icon={<Phone />}
                                    textAlign='left'
                                />

                            </div>

                            <Input
                                label="موضوع پیام"
                                placeholder="مثلا: مرجوع کردن کالا"
                                icon={<MessageCircleQuestionMark />}
                            />

                            <Textarea
                                label="متن پیام شما"
                                placeholder="محتوای پیام خود را مفصل شرح دهید ..."
                            />

                            {/* Submit / Cancel */}
                            <div className="flex flex-wrap gap-2">

                                <Button
                                    variant='dark'
                                    icon={<Send />}
                                    className="self-start"
                                >
                                    ارسال پیام
                                </Button>

                                <Button
                                    variant='cancel'
                                    icon={<MessageCircleOff />}
                                    className="self-start"
                                >
                                    لغو ارسال
                                </Button>

                            </div>

                        </form>

                    </div>

                    {/* Contact Ways */}
                    <div className="xl:w-[60%] rounded-2xl shadow-card-md p-7 xl:p-10 bg-white">

                        <div className="flex flex-col gap-6">

                            {/* Header */}
                            <div className="flex-center gap-1.5">

                                <GlobeCheck className='text-primary-500' />

                                <div className="font-bold text-lg">
                                    ارتباط غیرحضوری
                                </div>

                            </div>

                            {/* Contact Cards */}
                            <div className="w-full grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3">

                                {/* Phone */}
                                <div className="shadow-card-md border border-secondary-100 rounded-xl overflow-hidden flex flex-col">

                                    <div className="flex-center flex-col gap-2 p-2 flex-1">

                                        <div className="size-15 rounded-full flex-center bg-primary-50 text-primary-600">
                                            <Phone />
                                        </div>

                                        <h3 className='text-lg font-bold'>
                                            تماس تلفنی
                                        </h3>

                                        <h3 className='text-md font-bold text-primary-500'>
                                            ۰۲۱-۲۳۴۵۶۷۸
                                        </h3>

                                        <p className='text-xs text-secondary-500'>
                                            همه روزه از ۸ صبح تا ۱۸
                                        </p>

                                    </div>

                                    <div className="flex-center gap-1 w-full h-10 bg-primary-50 border border-primary-100 text-primary-500">
                                        <Phone size={12} />
                                        <p className='text-xs'>تماس بگیرید</p>
                                        <ChevronLeft size={15} />
                                    </div>

                                </div>

                                {/* Email */}
                                <div className="shadow-card-md border border-secondary-100 rounded-xl overflow-hidden flex flex-col">

                                    <div className="flex-center flex-col gap-2 p-2 flex-1">

                                        <div className="size-15 rounded-full flex-center bg-primary-50 text-primary-600">
                                            <Mail />
                                        </div>

                                        <h3 className='text-lg font-bold'>
                                            ایمیل
                                        </h3>

                                        <h3 className='text-md font-bold text-primary-500'>
                                            info@technoland.ir
                                        </h3>

                                        <p className='text-xs text-secondary-500'>
                                            پاسخگو در کمتر از ۲۴ ساعت
                                        </p>

                                    </div>

                                    <div className="flex-center gap-1 w-full h-10 bg-primary-50 border border-primary-100 text-primary-500">
                                        <Mail size={12} />
                                        <p className='text-xs'>ارسال ایمیل</p>
                                        <ChevronLeft size={15} />
                                    </div>

                                </div>

                                {/* WhatsApp */}
                                <div className="shadow-card-md border border-secondary-100 rounded-xl overflow-hidden flex flex-col">

                                    <div className="flex-center flex-col gap-2 p-2 flex-1">

                                        <div className="size-15 rounded-full flex-center bg-primary-50 text-primary-600">
                                            <MessageCircle />
                                        </div>

                                        <h3 className='text-lg font-bold'>
                                            واتساپ
                                        </h3>

                                        <h3 className='text-md font-bold text-primary-500'>
                                            0912 123 4567
                                        </h3>

                                        <p className='text-xs text-secondary-500'>
                                            پاسخگویی سریع در واتساپ
                                        </p>

                                    </div>

                                    <div className="flex-center gap-1 w-full h-10 bg-primary-50 border border-primary-100 text-primary-500">
                                        <MessageCircle size={12} />
                                        <p className='text-xs'>چت در واتساپ</p>
                                        <ChevronLeft size={15} />
                                    </div>

                                </div>

                                {/* Online Chat */}
                                <div className="shadow-card-md border border-secondary-100 rounded-xl overflow-hidden flex flex-col">

                                    <div className="flex-center flex-col gap-2 p-2 flex-1">

                                        <div className="size-15 rounded-full flex-center bg-primary-50 text-primary-600">
                                            <MessageCircleMore />
                                        </div>

                                        <h3 className='text-lg font-bold'>
                                            چت آنلاین
                                        </h3>

                                        <h3 className='text-md font-bold text-primary-500'>
                                            شروع گفت و گو
                                        </h3>

                                        <p className='text-xs text-secondary-500'>
                                            پاسخ فوری در چت آنلاین
                                        </p>

                                    </div>

                                    <div className="flex-center gap-1 w-full h-10 bg-primary-50 border border-primary-100 text-primary-500">
                                        <MessageCircleMore size={12} />
                                        <p className='text-xs'>گفت و گو را شروع کنید</p>
                                        <ChevronLeft size={15} />
                                    </div>

                                </div>

                            </div>

                            {/* Social Media - FAQ */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">

                                {/* Social Media */}
                                <div className="box-style min-w-0 h-full flex flex-col">

                                    <div className="flex-center flex-col gap-3">

                                        <div className="flex-center gap-2">

                                            <Send className='text-primary-500' />

                                            <div className="font-bold text-lg text-center">
                                                شبکه های اجتماعی
                                            </div>

                                        </div>

                                        <p className='text-sm max-w-105 text-secondary-500 text-center'>
                                            ما را در شبکه های اجتماعی دنبال کنید
                                        </p>

                                    </div>

                                    <div className="flex items-center justify-between mt-3 flex-1">

                                        <div className="flex flex-col flex-center gap-2">
                                            <div className="flex flex-center bg-primary-50 text-primary-700 size-15 rounded-full">
                                                <FaInstagram size={35} />
                                            </div>
                                            <p className='text-xs text-blue-800'>اینستاگرام</p>
                                        </div>

                                        <div className="flex flex-col flex-center gap-2">
                                            <div className="flex flex-center bg-primary-50 text-primary-700 size-15 rounded-full">
                                                <FaTelegramPlane size={35} />
                                            </div>
                                            <p className='text-xs text-blue-800'>تلگرام</p>
                                        </div>

                                        <div className="flex flex-col flex-center gap-2">
                                            <div className="flex flex-center bg-primary-50 text-primary-700 size-15 rounded-full">
                                                <FaYoutube size={35} />
                                            </div>
                                            <p className='text-xs text-blue-800'>یوتیوب</p>
                                        </div>

                                        <div className="flex flex-col flex-center gap-2">
                                            <div className="flex flex-center bg-primary-50 text-primary-700 size-15 rounded-full">
                                                <FaTwitter size={35} />
                                            </div>
                                            <p className='text-xs text-blue-800'>توییتر</p>
                                        </div>

                                    </div>

                                </div>

                                {/* FAQ */}
                                <div className="box-style min-w-0 h-full flex flex-col">

                                    <div className="flex-center flex-col gap-3">

                                        <div className="flex-center gap-2">

                                            <MessageCircleQuestionMark className='text-primary-500' />

                                            <div className="font-bold text-lg text-center">
                                                سوالات متداول
                                            </div>

                                        </div>

                                    </div>

                                    <div className="flex items-center justify-around gap-2 flex-1">

                                        <div className='h-25 shrink-0'>
                                            <img
                                                src="assets/static/QaA.png"
                                                className='size-full object-contain'
                                                alt="سوالات متداول"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-2">

                                            <p className='text-sm'>
                                                پاسخ سوالات پرتکرار خود را پیدا کنید
                                            </p>

                                            <Button>
                                                مشاهده سوالات متداول
                                            </Button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* راه های حضوری */}
                <div className=" my-15 w-full">

                    <SectionTitle
                        text="شعبه های حضوری "
                        description="شما می‌توانید به صورت حضوری به یکی از دفاتر رسمی تکنولند مراجعه کنید و با همکاران ما در ارتباط باشید."
                        icon={<MapPinned />}
                    />

                    {/* Location Cards */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 w-full">                        {/* Location card wrapper */}
                        <div className="flex flex-col-reverse sm:flex-row gap-5 w-full bg-white p-5 rounded-2xl shadow-card-md">
                            {/* Location data */}
                            <div className="ml-10">
                                {/* location Title */}
                                <div className="flex-ic gap-2 mb-2">
                                    <Map className='text-blue-500' />
                                    <h2 className='font-bold text-lg'>شعبه مرکزی تهران</h2>
                                </div>
                                {/* location discription */}
                                <div className="flex flex-col gap-2 sm:w-60 pr-8">
                                    <div className="flex  text-secondary-500 gap-2">
                                        <MapPin size={28} />
                                        <p>تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۲۴، واحد ۵</p>
                                    </div>
                                    <div className="flex  text-secondary-500 gap-2">
                                        <Phone size={15} />
                                        <p className='font-bold'>۰۲۱-۲۳۴۵۶۷۸</p>
                                    </div>
                                    <div className="flex  text-secondary-500 gap-2">
                                        <Clock size={15} />
                                        <p className=''>شنبه تا پنجشنبه : ۹ تا ۲۱ <br /> جمعه : ۹ تا ۱۸</p>
                                    </div>
                                    <Button
                                        className={"mt-2 "}
                                        icon={<Navigation />}
                                    >
                                        مشاهده در نقشه گوگل
                                    </Button>
                                </div>
                            </div>
                            {/* Location Map */}
                            <div className="w-full h-65 sm:h-full border border-secondary-300 rounded-2xl overflow-hidden">
                                <Maps position={[38.04238655623606, 46.33910896342169]} popup={"دفتر تکنولند - شعبه"} />
                            </div>
                        </div>
                        <div className="flex flex-col-reverse sm:flex-row gap-5 w-full bg-white p-5 rounded-2xl shadow-card-md">
                            {/* Location data */}
                            <div className="ml-10">
                                {/* location Title */}
                                <div className="flex-ic gap-2 mb-2">
                                    <Map className='text-blue-500' />
                                    <h2 className='font-bold text-lg'>شعبه مرکزی تهران</h2>
                                </div>
                                {/* location discription */}
                                <div className="flex flex-col gap-2 sm:w-60 pr-8">
                                    <div className="flex  text-secondary-500 gap-2">
                                        <MapPin size={28} />
                                        <p>تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۲۴، واحد ۵</p>
                                    </div>
                                    <div className="flex  text-secondary-500 gap-2">
                                        <Phone size={15} />
                                        <p className='font-bold'>۰۲۱-۲۳۴۵۶۷۸</p>
                                    </div>
                                    <div className="flex  text-secondary-500 gap-2">
                                        <Clock size={15} />
                                        <p className=''>شنبه تا پنجشنبه : ۹ تا ۲۱ <br /> جمعه : ۹ تا ۱۸</p>
                                    </div>
                                    <Button
                                        className={"mt-2 "}
                                        icon={<Navigation />}
                                    >
                                        مشاهده در نقشه گوگل
                                    </Button>
                                </div>
                            </div>
                            {/* Location Map */}
                            <div className="w-full h-65 sm:h-full border border-secondary-300 rounded-2xl overflow-hidden">
                                <Maps position={[38.04238655623606, 46.33910896342169]} popup={"دفتر تکنولند - شعبه"} />
                            </div>
                        </div>



                    </div>

                </div>

            </div>

        </div>
    )
}

export default Contact