import { MapPinned } from 'lucide-react'
import BranchCard from './Fragments/BranchCard'
import SectionTitle from '../../../../../Common/SectionTitle'
import { branches } from '../../../../../../lib/contactData'

function Branches() {
    return (
        <div className=" my-15 w-full">

            <SectionTitle
                text="شعبه های حضوری "
                description="شما می‌توانید به صورت حضوری به یکی از دفاتر رسمی تکنولند مراجعه کنید و با همکاران ما در ارتباط باشید."
                icon={<MapPinned />}
            />

            {/* Location Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 w-full">
                {branches.map((branch) => (
                    <BranchCard key={branch.id} branch={branch} />
                ))}
            </div>

        </div>
    )
}

export default Branches