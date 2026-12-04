import React from 'react'
import { Mail, Send } from 'lucide-react'
import clsx from 'clsx'
import Button from '../../Ui/‌Btn'
import InputUi from '../../Ui/Input'


function NewsletterForm({ sidebar = false }) {
    return (
        <div className=" p-2 mt-25 relative isolate  rounded-2xl bg-linear-to-br from-primary-50 via-primary-100 to-primary-200 before:absolute before:-top-20 before:-right-20 before:-z-10 before:size-64 before:rounded-full before:bg-white/80 before:blur-3xl border border-primary-100">

            <div
                className={clsx(
                    "flex flex-col items-center justify-between gap-5 p-5",
                    !sidebar && "lg:flex-row"
                )}
            >
                {/* icon */}
                <div className="relative w-75 h-25  shrink-0">
                    <img
                        src="/assets/static/Newsletter2.png"
                        alt="Newsletter"
                        className=" absolute bottom-0 w-75 max-w-none object-contain drop-shadow-xl"
                    />
                </div>
                {/* description */}
                <div className={clsx(
                    'flex flex-col items-center l',
                    !sidebar && "lg:items-start lg:text-start"
                )}>
                    <h3 className="text-xl font-bold ">
                        عضویت در خبرنامه تکنولند
                    </h3>
                    <p className="text-sm leading-7 text-gray-600">
                        با عضویت در خبرنامه تکنولند، از جدیدترین تخفیف‌ها،
                        پیشنهادهای ویژه و مقالات آموزشی باخبر شوید.

                    </p>
                </div>
                {/* form */}
                <form className={clsx(' flex  flex-center gap-2 w-full', !sidebar && "w-1/2")}>
                    <Button
                        icon={<Send />}
                        variant='dark'
                        className={"h-11"}
                    >
                        عضویت
                    </Button>
                    <InputUi
                        placeholder={"ایمیل خود را وارد کنید"}
                        icon={<Mail size={20} />}
                        iconPosition='left'


                    />
                </form>
            </div>




        </div>
    )
}

export default NewsletterForm