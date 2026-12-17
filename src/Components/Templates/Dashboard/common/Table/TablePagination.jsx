import { Field, FieldLabel } from "@/components/Ui/shadcn/field"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
} from "@/components/Ui/shadcn/pagination"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/Ui/shadcn/select"

function TablePagination({ pagination, setPage, paginationLimit, setPaginationLimit }) {
    return (
        <div className="flex items-center justify-between gap-4 ">


            <Field orientation="horizontal" className="w-fit">
                <FieldLabel htmlFor="select-rows-per-page">تعداد ردیف در هر صفحه :</FieldLabel>
                <Select
                    value={String(paginationLimit)}
                    onValueChange={(value) => {
                        setPaginationLimit(Number(value));
                        setPage(1);
                    }}
                >
                    <SelectTrigger className="w-20">
                        <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                            <SelectItem value="50">50</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </Field>


            <Pagination className="mx-0 w-auto">
                <PaginationContent>
                    {/* Previous btn*/}
                    <PaginationItem>
                        <PaginationPrevious
                            onClick={() => setPage(prev => Math.max(1, prev - 1))}
                        />
                    </PaginationItem>

                    <span className="text-sm text-muted-foreground">
                        صفحه {pagination?.page} از {pagination?.totalPages}
                    </span>
                    {/* next btn */}

                    <PaginationItem>
                        <PaginationNext
                            onClick={() => setPage(prev => Math.min(pagination?.totalPages, prev + 1))}
                        />
                    </PaginationItem>

                </PaginationContent>
            </Pagination>
        </div>
    )
}
export default TablePagination
