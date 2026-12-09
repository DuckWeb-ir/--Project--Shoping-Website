import { ChevronLeft } from 'lucide-react'

function ContactCard({ icon: Icon, title, value, description, actionText }) {
    return (
        <div className="shadow-card-md border border-secondary-100 rounded-xl overflow-hidden flex flex-col">

            <div className="flex-center flex-col gap-2 p-2 flex-1">

                <div className="size-15 rounded-full flex-center bg-primary-50 text-primary-600">
                    <Icon />
                </div>

                <h3 className='text-lg font-bold'>
                    {title}
                </h3>

                <h3 className='text-md font-bold text-primary-500'>
                    {value}
                </h3>

                <p className='text-xs text-secondary-500'>
                    {description}
                </p>

            </div>

            <div className="flex-center gap-1 w-full h-10 bg-primary-50 border border-primary-100 text-primary-500">
                <Icon size={12} />
                <p className='text-xs'>{actionText}</p>
                <ChevronLeft size={15} />
            </div>

        </div>
    )
}

export default ContactCard