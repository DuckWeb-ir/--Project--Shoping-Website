import { BotMessageSquare } from 'lucide-react'
import React from 'react'

function AICommentSummary() {
  return (
    <div className='box-style'>
        {/* header */}
        <div className="flex items-center gap-2">
            <BotMessageSquare size={35} className='text-violet-700' />
            <div className="">
                <h3 className='font-bold text-lg'>خلاصه نظرات</h3>
                <p className='text-sm'>تولید شده با هوش مصنوعی </p>
            </div>
        </div>
        {/* content */}
        <p className='mt-2 p-4 rounded-xl bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-100 '>
            هدفون بلوتوثی سبزچاینیز مدل SabzPod با طراحی سبک و راحت خود، به ویژه برای مکالمات و استفاده در محیط‌های شلوغ بسیار مناسب است. کاربران به راحتی می‌توانند از آن در حین رانندگی یا ورزش استفاده کنند و از این که صدای محیط را می‌شنوند، ابراز رضایت کرده‌اند. کیفیت صدای مکالمه این هدفون معمولاً خوب است و برخی از کاربران مدت زمان شارژدهی بالای آن را نیز تأکید کرده‌اند.

        </p>
    </div>
  )
}

export default AICommentSummary