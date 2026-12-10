import { MessageCircleQuestionMark } from 'lucide-react'
import Button from '../../../../../../Ui/Btn'

function FAQ() {
    return (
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
    )
}

export default FAQ