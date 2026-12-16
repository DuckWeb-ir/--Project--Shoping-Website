import useCategories from "@/Hooks/useCategories";
import useSubCategories from "@/Hooks/useSubCategories";
import { removeSubCategory } from "@/Services/category.service";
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
import ConfirmDialog from "../../../common/ConfirmDialog";
import useConfirmDelete from "@/Hooks/useConfirmAction";

const ModeratorSubCategoriesTable = () => {



    const { subCategories, isLoading, refetch, error } = useSubCategories();
    const { categories } = useCategories();

    const del = useConfirmDelete({
        onAction: (subCategory) => removeSubCategory(subCategory._id),
        onSuccess: refetch,
        successMessage: "زیر دسته بندی با موفقیت حذف شد",
        errorMessage: "خطا در حذف زیر دسته بندی",
    });

    const getParentTitle = (parentId) =>
        categories.find((category) => category._id == parentId)?.title || " - ";


    return (

        <div className="border rounded-2xl overflow-hidden">

            {/* TableToolbar  */}
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">

                <h2 className="text-lg font-black text-foreground">
                    تمامی زیردسته‌بندی
                </h2>

                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <Input
                        type="search"
                        placeholder="جست‌وجوی عنوان یا لینک..."
                        aria-label="جست‌وجوی زیردسته‌بندی"
                        className="w-full sm:w-64"
                    />

                    <Button type="button" >
                        <Plus aria-hidden="true" />
                        ایجاد زیردسته‌بندی
                    </Button>
                </div>


            </div>

            <Table>

                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent">
                        <TableHead>عنوان</TableHead>
                        <TableHead>لینک</TableHead>
                        <TableHead>دسته‌بندی اصلی</TableHead>
                        <TableHead>تعداد فیلتر</TableHead>
                        <TableHead className="w-28 text-center">عملیات</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody className="text-xs font-medium text-foreground/80 [&_tr]:h-16">

                    <TableStatusRows
                        colSpan={5}
                        isLoading={isLoading}
                        error={error}
                        isEmpty={subCategories.length === 0}
                        emptyText="هنوز زیر دسته بندای ثبت نشده"
                    />

                    {!isLoading &&
                        !error &&
                        subCategories.map((subCategory) => (
                            <TableRow key={subCategory._id}>

                                <TableCell>{subCategory.title}</TableCell>

                                <TableCell>{subCategory.slug}</TableCell>

                                <TableCell>{getParentTitle(subCategory.parent)}</TableCell>

                                <TableCell>{subCategory.filters?.length}</TableCell>


                                <TableCell className="text-center">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-primary-500 hover:bg-primary-500/10 hover:text-primary-500"
                                        title="ویرایش"
                                        aria-label="ویرایش زیر دسته‌بندی"
                                        type="button"
                                    >
                                        <Pencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                        title="حذف"
                                        aria-label="حذف زیر دسته‌بندی"
                                        type="button"
                                        onClick={() => del.askToAction(subCategory)}
                                    >
                                        <Trash2 />
                                    </Button>
                                </TableCell>

                            </TableRow>
                        ))
                    }

                </TableBody>
            </Table>
            <ConfirmDialog
                open={!!del.target}
                onOpenChange={del.cancel}
                isLoading={del.isProcessing}
                onConfirm={del.confirm}
                title="حذف زیر دسته بندی"
                confirmText="حذف زیر دسته بندی"
                loadingText="در حال حذف..."
                description={
                    <>
                        آیا از حذف <span className="font-bold text-foreground">{del.target?.title}</span> مطمئن هستید؟
                        این عملیات قابل بازگشت نیست.
                    </>
                }
            />
        </div>
    );
};

export default ModeratorSubCategoriesTable;
