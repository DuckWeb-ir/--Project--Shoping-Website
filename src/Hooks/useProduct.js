import { useEffect, useState } from "react"
import { getAllProducts } from "../Services/Product.service"

const useProduct = () => {

    const [products, setProducts] = useState([])
    const [pagination, setPagination] = useState(null)
    const [page, setPage] = useState(1)
    const [paginationLimit, setPaginationLimit] = useState(10)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchProduct = async () => {

        setIsLoading(true)
        setError(null)
        try {
            const res = await getAllProducts({ page, limit: paginationLimit })
            setProducts(res?.data?.products || []);
            setPagination(res?.data?.pagination || null);
        } catch (error) {
            setError('خطا در دریافت محصولات')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [page, paginationLimit])

    return {
        products,
        pagination,
        page,
        setPage,
        paginationLimit,
        setPaginationLimit,
        isLoading,
        error,
        reFetch: fetchProduct
    }

}
export default useProduct