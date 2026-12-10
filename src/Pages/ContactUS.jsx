import contactusImg from '../../public/assets/static/contactus.png'
import SectionHeader from '../Components/Common/SectionHeader'
import MessageForm from '../Components/Templates/ContactUS/Fragments/MessageForm'
import Branches from '../Components/Templates/ContactUS/Fragments/ContactWay/Branches'
import OnlineContactWays from '../Components/Templates/ContactUS/Fragments/ContactWay/OnlineContactWays'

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
            <main className="">
                {/* راه های ارتباط غیر حضوری */}
                <div className="flex flex-col xl:flex-row gap-5 xl:gap-10 mt-10">

                    {/* Message Form */}
                    <MessageForm />

                    {/* Contact Ways */}
                    <OnlineContactWays />

                </div>

                {/* راه های حضوری */}
                <Branches />

            </main>

        </div>
    )
}

export default Contact