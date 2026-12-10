import { Send } from 'lucide-react'
import SocialItem from './SocialItem'
import { socialLinks } from '../../../../../../../lib/contactData'

function SocialMedia() {
    return (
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
                {socialLinks.map((item) => (
                    <SocialItem key={item.id} icon={item.icon} label={item.label} />
                ))}
            </div>

        </div>
    )
}

export default SocialMedia