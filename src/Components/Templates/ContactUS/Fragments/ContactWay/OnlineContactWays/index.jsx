import { GlobeCheck } from 'lucide-react'
import ContactCard from './Fragments/ContactCard'
import SocialMedia from './Fragments/SocialMedia'
import FAQ from './Fragments/FAQ'
import { contactCards } from '../../../../../../lib/contactData'

function OnlineContactWays() {
    return (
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
                    {contactCards.map((card) => (
                        <ContactCard key={card.id} {...card} />
                    ))}
                </div>

                {/* Social Media - FAQ */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
                    <SocialMedia />
                    <FAQ />
                </div>

            </div>

        </div>
    )
}

export default OnlineContactWays