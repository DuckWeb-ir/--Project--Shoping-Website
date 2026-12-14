import { useState } from "react";
import { BiPencil, BiPlus, BiTrash } from "react-icons/bi";
import useCategories from "../../../../../../Hooks/useCategories";
import { removeCategory } from "../../../../../../Services/category.service";
import Confirm from "../../../../../Common/Confirm";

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

const ModeratorCategoriesTable = () => {
    const { categories, isLoading, error, refetch } = useCategories();

    const [deletingCategory, setDeletingCategory] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleRemove = async () => {
        setIsDeleting(true);
        try {
            await removeCategory(removeCategory._id);
            toast.success("محصول با موفقیت حذف شد");
            setDeletingCategory(null);
            refetch();
        } catch (err) {
            toast.error(err?.response?.data?.message || "خطا در حذف دسته‌بندی");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="border rounded-2xl">
            {/* TableToolbar  */}
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">

                <h2 className="text-lg font-black text-zinc-800">
                    تمامی دسته‌بندی‌ها
                </h2>

                <div className="w-full sm:max-w-xs">
                    <Input
                        type="search"
                        placeholder="جست‌وجوی دسته‌بندی..."
                        aria-label="جست‌وجوی دسته‌بندی‌ها"
                    />

                </div>

            </div>
            <Table>

                <TableHeader className="bg-zinc-50/80">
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
                <TableBody className="text-xs font-medium text-zinc-600 [&_tr]:h-16">

                    {isLoading && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-zinc-400">
                                در حال بارگزاری ...
                            </TableCell>
                        </TableRow>
                    )}

                    {!isLoading && error && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-red-500">
                                {error || "خطا در دریافت دسته‌بندی‌ها"}
                            </TableCell>
                        </TableRow>
                    )}

                    {!isLoading && !error && categories.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-zinc-400">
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
                                        className="text-blue-500 hover:bg-blue-50"
                                        title="ویرایش"
                                        aria-label="ویرایش دسته‌بندی"
                                        type="button"
                                    >
                                        <BiPencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-500 hover:bg-red-50"
                                        title="حذف"
                                        aria-label="حذف دسته‌بندی"
                                        type="button"
                                        onClick={() => setDeletingCategory(category)}
                                    >
                                        <BiTrash />
                                    </Button>
                                </TableCell>

                            </TableRow>
                        ))
                    }

                </TableBody>
            </Table>

            <Confirm
                isOpen={!!deletingCategory}
                title="حذف دسته‌بندی"
                description={`آیا از حذف دسته‌بندی ${deletingCategory?.title} مطمئن هستید؟`}
                onConfirm={handleRemove}
                onCancel={() => setDeletingCategory(null)}
                isLoading={isDeleting}
            />
        </div>
    );
};

export default ModeratorCategoriesTable;
