import logo from '../../../../../../../public/assets/static/Logo.png'
import logoType from '../../../../../../../public/assets/static/logoType1.png'

function Logo() {
    return (
        <div className="flex items-center gap-1.5">
            <img src={logo} alt="لوگوی تکنولند" className="w-12 md:w-15" />
            <div className="flex flex-col items-start gap-1">
                <img src={logoType} alt="تکنولند" className="w-25 md:w-30" />
                <p className="text-[11px] text-center">مرجع محصولات دیجیتال</p>
            </div>
        </div>
    )
}

export default Logo