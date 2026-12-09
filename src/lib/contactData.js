import { Mail, MessageCircle, MessageCircleMore, Phone } from 'lucide-react'
import { FaInstagram, FaTelegramPlane, FaTwitter, FaYoutube } from 'react-icons/fa'

export const contactCards = [
    {
        id: 'phone',
        icon: Phone,
        title: 'تماس تلفنی',
        value: '۰۲۱-۲۳۴۵۶۷۸',
        description: 'همه روزه از ۸ صبح تا ۱۸',
        actionText: 'تماس بگیرید',
    },
    {
        id: 'email',
        icon: Mail,
        title: 'ایمیل',
        value: 'info@technoland.ir',
        description: 'پاسخگو در کمتر از ۲۴ ساعت',
        actionText: 'ارسال ایمیل',
    },
    {
        id: 'whatsapp',
        icon: MessageCircle,
        title: 'واتساپ',
        value: '0912 123 4567',
        description: 'پاسخگویی سریع در واتساپ',
        actionText: 'چت در واتساپ',
    },
    {
        id: 'chat',
        icon: MessageCircleMore,
        title: 'چت آنلاین',
        value: 'شروع گفت و گو',
        description: 'پاسخ فوری در چت آنلاین',
        actionText: 'گفت و گو را شروع کنید',
    },
]

export const socialLinks = [
    { id: 'instagram', icon: FaInstagram, label: 'اینستاگرام' },
    { id: 'telegram', icon: FaTelegramPlane, label: 'تلگرام' },
    { id: 'youtube', icon: FaYoutube, label: 'یوتیوب' },
    { id: 'twitter', icon: FaTwitter, label: 'توییتر' },
]

export const branches = [
    {
        id: 'tehran-1',
        title: 'شعبه مرکزی تهران',
        address: 'تهران، خیابان ولیعصر، کوچه نسترن، پلاک ۲۴، واحد ۵',
        phone: '۰۲۱-۲۳۴۵۶۷۸',
        hours: ['شنبه تا پنجشنبه : ۹ تا ۲۱', 'جمعه : ۹ تا ۱۸'],
        position: [38.04238655623606, 46.33910896342169],
        popup: 'دفتر تکنولند - شعبه تهران',
    },
    {
        id: 'kermanshah-1',
        title: 'شعبه کرمانشاه',
        address: 'کرمانشاه، خیابان مدرس، کوچه گلستان، پلاک ۱۲، واحد ۳',
        phone: '۰۸۳-۳۸۷۶۵۴۳۲',
        hours: ['شنبه تا پنجشنبه : ۹ تا ۲۰', 'جمعه : تعطیل'],
        position: [34.31416, 47.06500],
        popup: 'دفتر تکنولند - شعبه کرمانشاه',
    },
]