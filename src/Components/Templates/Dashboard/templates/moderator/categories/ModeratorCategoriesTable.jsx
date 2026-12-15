import { Pencil, Trash2, Plus } from "lucide-react";
import { removeCategory } from "@/Services/category.service";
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
import useConfirmDelete from "@/Hooks/useConfirmDelete";
import useCategories from "@/Hooks/useCategories";
import ConfirmDialog from "../../../common/ConfirmDialog";



const ModeratorCategoriesTable = () => {

    const { categories, isLoading, error, refetch } = useCategories();

    const del = useConfirmDelete({
        onDelete: (category) => removeCategory(category._id),
        onSuccess: refetch,
        successMessage: "دسته‌بندی با موفقیت حذف شد",
        errorMessage: "خطا در حذف دسته‌بندی",
    });

    return (
        <div className="border rounded-2xl overflow-hidden">
            {/* TableToolbar  */}
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">

                <h2 className="text-lg font-black text-foreground">
                    تمامی دسته‌بندی‌ها
                </h2>

                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <Input
                        type="search"
                        placeholder="جست‌وجوی عنوان یا لینک..."
                        aria-label="جست‌وجوی دسته‌بندی‌ها"
                        className="w-full sm:w-64"
                    />

                    <Button type="button" >
                        <Plus aria-hidden="true" />
                        ایجاد دسته‌بندی
                    </Button>
                </div>


            </div>
            <Table>

                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent">
                        <TableHead>عنوان</TableHead>
                        <TableHead>لینک</TableHead>
                        <TableHead>تعداد فیلتر</TableHead>
                        <TableHead>تعداد زیردسته‌بندی</TableHead>
                        <TableHead className="w-28 text-center">
                            عملیات
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody className="text-xs font-medium text-foreground/80 [&_tr]:h-16">

                    {isLoading && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground">
                                در حال بارگزاری ...
                            </TableCell>
                        </TableRow>
                    )}

                    {!isLoading && error && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-destructive">
                                {error || "خطا در دریافت دسته‌بندی‌ها"}
                            </TableCell>
                        </TableRow>
                    )}

                    {!isLoading && !error && categories.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground">
                                هنوز دسته‌بندی‌ای ثبت نشده
                            </TableCell>
                        </TableRow>
                    )}

                    {!isLoading &&
                        !error &&
                        categories.map((category) => (
                            <TableRow key={category._id}>

                                <TableCell>{category.title}</TableCell>

                                <TableCell>{category.slug}</TableCell>

                                <TableCell>{category.filters?.length}</TableCell>

                                <TableCell>{category.subCategories?.length}</TableCell>

                                <TableCell className="text-center">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-primary-500 hover:bg-primary-500/10 hover:text-primary-500"
                                        title="ویرایش"
                                        aria-label="ویرایش دسته‌بندی"
                                        type="button"
                                    >
                                        <Pencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                        title="حذف"
                                        aria-label="حذف دسته‌بندی"
                                        type="button"
                                        onClick={() => del.askToDelete(category)}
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
                isLoading={del.isDeleting}
                onConfirm={del.confirm}
                title="حذف دسته‌بندی"
                confirmText="حذف دسته‌بندی"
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

export default ModeratorCategoriesTable;
