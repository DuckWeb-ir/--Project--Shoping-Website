import React, { useState } from 'react'
import useUsers from '../../../../../../Hooks/useUsers';
import { toPersianDate } from '../../../../../../lib/helper/date';
import { banUser } from '../../../../../../Services/user.service';
import Pagination from '../../../../../Common/Pagination';
import { Input } from "@/Components/Ui/shadcn/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/Ui/shadcn/table";
import TableStatusRows from '../../../common/Table/TableStatusRows';
import { Button } from "@/Components/Ui/shadcn/button";
import { Pencil, Trash2, UserRoundX } from 'lucide-react';
import ConfirmDialog from '../../../common/ConfirmDialog';
import useConfirmBan from '@/Hooks/useConfirmAction';
import TablePagination from '../../../common/Table/TablePagination';
function ModeratorUsersTable() {

    // Mapping
    const roleLabels = {
        USER: "کاربر",
        ADMIN: "مدیر",
        SELLER: "فروشنده",
    };

    const { users, setPage, pagination, paginationLimit, setPaginationLimit, isLoading, error, reFetch } = useUsers()


    // Ban User

    const ban = useConfirmBan({
        onAction: (user) => banUser(user._id),
        onSuccess: reFetch,
        successMessage: "کاربر با موفقیت مسدود شد",
        errorMessage: "خطا در مسدود کردن کاربر",
    });
    console.log("Delete target:", ban.target);
    return (
        <>

            <div className="border rounded-2xl overflow-hidden">
                {/* TableToolbar  */}
                <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">

                    <h2 className="text-lg font-black text-foreground">
                        تمامی کاربران
                    </h2>

                    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                        <Input
                            type="search"
                            placeholder="جست‌وجوی عنوان یا لینک..."
                            aria-label="جست‌وجوی کاربران"
                            className="w-full sm:w-64"
                        />

                    </div>


                </div>

                <Table>

                    <TableHeader className="bg-muted/50">
                        <TableRow className="hover:bg-transparent">
                            <TableHead>نام</TableHead>
                            <TableHead>نقش</TableHead>
                            <TableHead>شماره تلفن</TableHead>
                            <TableHead>آدرس</TableHead>
                            <TableHead>کد ملی </TableHead>
                            <TableHead>تاریخ ثبت نام</TableHead>
                            <TableHead className="w-28 text-center">عملیات</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody className="text-xs font-medium text-foreground/80 [&_tr]:h-16">

                        <TableStatusRows
                            colSpan={7}
                            isLoading={isLoading}
                            error={error}
                            isEmpty={users.length === 0}
                            emptyText="هنوز کاربری ثبت نشده"
                        />

                        {!isLoading &&
                            !error &&
                            users.map((user) => {
                                return (
                                    <TableRow key={user._id}>
                                        <TableCell>{user.name || "ثبت نشده"}</TableCell>
                                        <TableCell> {user.roles.map((role) => roleLabels[role]).join(" - ")} </TableCell>
                                        <TableCell> {user.phone} </TableCell>
                                        <TableCell> {user.addresses[0] || "ثبت نشده"} </TableCell>
                                        <TableCell> {user.nationalCode || "ثبت نشده"} </TableCell>
                                        <TableCell>{toPersianDate(user.createdAt)}</TableCell>
                                        <TableCell className="text-center">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-primary-500 hover:bg-primary-500/10 hover:text-primary-500"
                                                title="ویرایش"
                                                aria-label="ویرایش کاربر"
                                                type="button"
                                            >
                                                <Pencil />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                title="حذف"
                                                aria-label="بن کاربر"
                                                type="button"
                                                onClick={() => ban.askToAction(user)}
                                            >
                                                <UserRoundX />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}

                        {/* TablePagination */}
                        {!isLoading && !error &&
                            <TableRow >
                                <TableCell colSpan={7}>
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
            </div>
            {/* pagination  */}

            <ConfirmDialog
                open={!!ban.target}
                onOpenChange={ban.cancel}
                isLoading={ban.isDeleting}
                onConfirm={ban.confirm}
                title="مسدود کردن کاربر"
                confirmText="مسدودکردن کاربر"
                loadingText="در حال بن شدن..."
                description={
                    <>
                        آیا از مسدود شدن <span className="font-bold text-foreground">{ban.target?.name || ban.target?.phone}</span> مطمئن هستید؟
                        این عملیات قابل بازگشت است.
                    </>
                }
            />
        </>
    )
}

export default ModeratorUsersTable