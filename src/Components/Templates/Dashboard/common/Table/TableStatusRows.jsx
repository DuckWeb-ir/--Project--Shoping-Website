import { TableCell, TableRow } from "@/Components/Ui/shadcn/table";

const StatusRow = ({ colSpan, className = "", children }) => (
    <TableRow>
        <TableCell colSpan={colSpan} className={`text-center ${className}`}>
            {children}
        </TableCell>
    </TableRow>
);

const TableStatusRows = ({
    colSpan,
    isLoading,
    error,
    isEmpty,
    loadingText = "در حال بارگذاری ...",
    errorText = "خطا در دریافت اطلاعات",
    emptyText = "موردی ثبت نشده",
}) => {
    if (isLoading) {
        return <StatusRow colSpan={colSpan} className="text-muted-foreground text-lg font-bold">{loadingText}</StatusRow>;
    }
    if (error) {
        const message = typeof error === "string" ? error : error?.message;
        return <StatusRow colSpan={colSpan} className="text-destructive text-lg font-bold">{message || errorText} !</StatusRow>;
    }
    if (isEmpty) {
        return <StatusRow colSpan={colSpan} className="text-muted-foreground text-lg font-bold">{emptyText}</StatusRow>;
    }
    return null;
};

export default TableStatusRows;