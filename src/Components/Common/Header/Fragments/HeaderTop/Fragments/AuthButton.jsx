import { useContext } from 'react'
import { Loader, LogIn, UserRound } from 'lucide-react'
import Button from '../../../../../Ui/Btn'
import AuthContext from '../../../../../../context/AuthContext'

function AuthButton() {
    const { user, isLoading } = useContext(AuthContext)

    return (
        <Button
            to={isLoading ? undefined : user ? '/profile' : '/auth'}
            icon={isLoading ? <Loader className="animate-spin" /> : user ? <UserRound /> : <LogIn />}
            iconHover={user ? 'scale' : 'translate'}
            variant="outline"
        >
            {isLoading ? 'در حال بارگذاری ...' : user ? 'پنل کاربری' : 'ورود | ثبت نام'}
        </Button>
    )
}

export default AuthButton