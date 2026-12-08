import { SearchIcon } from 'lucide-react'
import Button from '../../../../../Ui/Btn'

function MobileSearchButton() {
    return (
        <Button icon={<SearchIcon />} variant="outline" className="md:hidden" />
    )
}

export default MobileSearchButton