import { Search } from 'lucide-react'

function SearchBar() {
    return (
        <form className="hidden md:flex items-center w-70 lg:w-85 h-11 border border-gray-300 rounded-lg bg-gray-50">
            <button type="submit">
                <Search className="cursor-pointer size-5 mr-3 text-gray-600" />
            </button>
            <input
                type="text"
                placeholder="جستجو بین هزاران برند ، محصول و دسته ..."
                className="h-full flex-1 placeholder:pr-1 placeholder:text-xs! placeholder:text-gray-500!"
            />
        </form>
    )
}

export default SearchBar