
import { useEffect, useState } from "react";
import ProductDrawer from "../../../common/ProductDrawer";
import useProduct from "../../../../../../Hooks/useProduct";
import { formatPrice, getDisplayPrice } from "../../../../../../lib/helper/price";
import { removeProducts } from "../../../../../../Services/Product.service";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Button } from "@/Components/Ui/shadcn/button";
import { Input } from "@/Components/Ui/shadcn/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/Ui/shadcn/table";
import TableStatusRows from "../../../common/Table/TableStatusRows";
import useConfirmDelete from "@/Hooks/useConfirmAction";
import ConfirmDialog from "../../../common/ConfirmDialog";
import TablePagination from "../../../common/Table/TablePagination";
import ShDrower from "../../../common/Drawer/ShDrower";
import ShProductDrawer from "../../../common/ShProductDrower";

const ModeratorProductsTable = () => {
    // const [isDrawerShow, setIsDrawerShow] = useState(false);
    // const [shisDrawerShow, setshIsDrawerShow] = useState(false);
    // const toggleDrawer = () => setIsDrawerShow((prev) => !prev);

    const { products, pagination, page, setPage, paginationLimit, setPaginationLimit, isLoading, error, reFetch } = useProduct();

    const del = useConfirmDelete({
        onAction: (product) => removeProducts(product._id),
        onSuccess: reFetch,
        successMessage: "محصول با موفقیت حذف شد",
        errorMessage: "خطا در حذف محصول  ",
    });


    const [drawer, setDrawer] = useState({ open: false, product: null });

    const openCreate = () => setDrawer({ open: true, product: null });
    const openEdit = (product) => setDrawer({ open: true, product });
    const handleDrawerChange = (open) => setDrawer((prev) => ({ ...prev, open }));


    return (


        <div className="border rounded-2xl overflow-hidden">
            {/* TableToolbar  */}
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">

                <h2 className="text-lg font-black text-foreground">
                    تمامی محصولات
                </h2>

                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <Input
                        type="search"
                        placeholder="جست‌وجوی عنوان یا لینک..."
                        aria-label="جست‌وجوی محصول"
                        className="w-full sm:w-64"
                    />

                    {/* <Button
                        type="button"
                        onClick={toggleDrawer}

                    >
                        <Plus aria-hidden="true" />
                        ایجاد محصول
                    </Button> */}
                    <Button
                        type="button"
                        onClick={openCreate}

                    >
                        <Plus aria-hidden="true" />
                        ایجاد محصول جدید
                    </Button>
                </div>
            </div>
            <Table>

                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent">
                        <TableHead>شناسه</TableHead>
                        <TableHead>عنوان</TableHead>
                        <TableHead>مبلغ</TableHead>
                        <TableHead className="w-28 text-center">عملیات</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody className="text-foreground/80 *:h-16! font-medium text-xs!">

                    <TableStatusRows
                        colSpan={4}
                        isLoading={isLoading}
                        error={error}
                        isEmpty={products.length === 0}
                        emptyText="هنوز محصولی ثبت نشده"
                    />

                    {!isLoading &&
                        !error &&
                        products.map((product) => {

                            const { price, hasMultipleSellers } = getDisplayPrice(product.sellers);

                            return (
                                <TableRow key={product._id}>
                                    <TableCell>{product.shortIdentifier}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>
                                        <>
                                            {formatPrice(price)} تومان{" "}
                                            {hasMultipleSellers && "(بیش از یک فروشنده)"}
                                        </>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-primary-500 hover:bg-primary-500/10 hover:text-primary-500"
                                            title="ویرایش"
                                            aria-label="ویرایش محصول"
                                            type="button"
                                            onClick={() => { console.log(JSON.stringify(product, null, 2)); openEdit(product) }}                                        >
                                            <Pencil />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                            title="حذف"
                                            aria-label="حذف محصول"
                                            type="button"
                                            onClick={() => del.askToAction(product)}
                                        >
                                            <Trash2 />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}

                    {!isLoading && !error &&
                        <TableRow >
                            <TableCell colSpan={4}>
                                <TablePagination
                                    pagination={pagination}
                                    setPage={setPage}
                                    paginationLimit={paginationLimit}
                                    setPaginationLimit={setPaginationLimit}
                                />
                            </TableCell>
                        </TableRow>
                    }
                </TableBody>
            </Table>

            <ConfirmDialog
                open={!!del.target}
                onOpenChange={del.cancel}
                isLoading={del.isProcessing}
                onConfirm={del.confirm}
                title="حذف محصول"
                confirmText="حذف محصول"
                loadingText="در حال حذف..."
                description={
                    <>
                        آیا از حذف <span className="font-bold text-foreground">{del.target?.name}</span> مطمئن هستید؟
                        این عملیات قابل بازگشت نیست.
                    </>
                }
            />


            {/* {isDrawerShow && <ProductDrawer isOpen={isDrawerShow} onToggle={toggleDrawer} />} */}

            <ShProductDrawer
                open={drawer.open}
                onOpenChange={handleDrawerChange}
                onSuccess={reFetch}
                product={drawer.product}

            />


        </div>
    );
};

export default ModeratorProductsTable;
