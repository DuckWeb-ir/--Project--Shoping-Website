import Logo from './Fragments/Logo'
import SearchBar from './Fragments/SearchBar'
import MobileSearchButton from './Fragments/MobileSearchButteon'
import CartDropdown from './Fragments/CartDropdown'
import AuthButton from './Fragments/AuthButton'

function HeaderTop() {
    return (
        <div className="container flex items-center justify-between h-20 border-b border-b-primary-50">
            {/* Right */}
            <div className="flex items-center gap-5">
                <Logo />
                <SearchBar />
            </div>

            {/* Left */}
            <div className="flex items-center gap-2">
                <MobileSearchButton />
                <div className="hidden md:flex items-center gap-2">
                    <CartDropdown />
                    <AuthButton />
                </div>
            </div>
        </div>
    )
}

export default HeaderTop