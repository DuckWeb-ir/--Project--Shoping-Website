import { Clock, Map, MapPin, Navigation, Phone } from 'lucide-react'
import Button from '../../../../../../Ui/Btn'
import Maps from '../../../../Maps'

function BranchCard({ branch }) {
    return (
        <div className="flex flex-col-reverse sm:flex-row gap-5 w-full bg-white p-5 rounded-2xl shadow-card-md">
            {/* Location data */}
            <div className="ml-10">
                {/* location Title */}
                <div className="flex-ic gap-2 mb-2">
                    <Map className='text-blue-500' />
                    <h2 className='font-bold text-lg'>{branch.title}</h2>
                </div>
                {/* location discription */}
                <div className="flex flex-col gap-2 sm:w-60 pr-8">
                    <div className="flex  text-secondary-500 gap-2">
                        <MapPin size={28} />
                        <p>{branch.address}</p>
                    </div>
                    <div className="flex  text-secondary-500 gap-2">
                        <Phone size={15} />
                        <p className='font-bold'>{branch.phone}</p>
                    </div>
                    <div className="flex  text-secondary-500 gap-2">
                        <Clock size={15} />
                        <p className=''>
                            {branch.hours.map((line, i) => (
                                <span key={i}>
                                    {i > 0 && <br />}
                                    {line}
                                </span>
                            ))}
                        </p>
                    </div>
                    <Button
                        className={"mt-2 "}
                        icon={<Navigation />}
                    >
                        مشاهده در نقشه گوگل
                    </Button>
                </div>
            </div>
            {/* Location Map */}
            <div className="w-full h-65 sm:h-full border border-secondary-300 rounded-2xl overflow-hidden">
                <Maps position={branch.position} popup={branch.popup} />
            </div>
        </div>
    )
}

export default BranchCard