function SocialItem({ icon: Icon, label }) {
    return (
        <div className="flex flex-col flex-center gap-2">
            <div className="flex flex-center bg-primary-50 text-primary-700 size-15 rounded-full">
                <Icon size={35} />
            </div>
            <p className='text-xs text-blue-800'>{label}</p>
        </div>
    )
}

export default SocialItem