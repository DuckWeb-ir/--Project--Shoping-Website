import { MessageCircleOff, MessageCircleQuestionMark, Phone, Send, UserRound } from 'lucide-react'
import Input from '../../../Ui/Input'
import Textarea from '../../../Ui/Textarea'
import Button from '../../../Ui/Btn'
import useContactUs from '../../../../Hooks/useContactUs'

function MessageForm() {

    const { form, changeHandler, submitHandler, isSubmiting } = useContactUs({
        name: "",
        phone: "",
        subject: "",
        content: "",
    })

    return (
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
            <form
                className="flex flex-col mt-10 gap-4"
                onSubmit={submitHandler}
            >

                <div className="flex flex-col md:flex-row gap-2 w-full">

                    <Input
                        value={form.name}
                        onChange={changeHandler}
                        name="name"
                        label="نام و نام خانوادگی"
                        placeholder="احمد خمیس آبادی"
                        icon={<UserRound />}
                    />

                    <Input
                        value={form.phone}
                        onChange={changeHandler}
                        name="phone"
                        label="شماره موبایل"
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        icon={<Phone />}
                        textAlign='left'
                    />

                </div>

                <Input
                    value={form.subject}
                    onChange={changeHandler}
                    name="subject"
                    label="موضوع پیام"
                    placeholder="مثلا: مرجوع کردن کالا"
                    icon={<MessageCircleQuestionMark />}
                />

                <Textarea
                    value={form.content}
                    onChange={changeHandler}
                    name="content"
                    label="متن پیام شما"
                    placeholder="محتوای پیام خود را مفصل شرح دهید ..."
                />

                {/* Submit / Cancel */}
                <div className="flex flex-wrap gap-2">

                    <Button
                        type='submit'
                        variant='dark'
                        icon={<Send />}
                        className="self-start"
                        disabled={isSubmiting}

                    >
                        ارسال پیام
                    </Button>

                    <Button
                        variant='cancel'
                        icon={<MessageCircleOff />}
                        className="self-start"
                        to="/"
                    >
                        لغو ارسال
                    </Button>

                </div>

            </form>

        </div>
    )
}

export default MessageForm