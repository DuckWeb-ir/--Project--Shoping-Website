import { useEffect, useState } from "react"
import { getAllUsers } from "../Services/user.service"

const useUsers = () => {

    const [users, setUsers] = useState([])
    const [pagination, setPagination] = useState(null)
    const [paginationLimit, setPaginationLimit] = useState(10)
    const [page, setPage] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchUsers = async () => {

        setIsLoading(true)
        setError(null)
        try {
            const res = await getAllUsers({ page, limit: paginationLimit })
            setUsers(res?.data?.users || []);
            setPagination(res?.data?.pagination || null);
        } catch (error) {
            setError('خطا در دریافت اطلاعات کاربران')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [page, paginationLimit])

    return {
        users,
        pagination,
        page,
        setPage,
        paginationLimit,
        setPaginationLimit,
        isLoading,
        error,
        reFetch: fetchUsers
    }

}
export default useUsers