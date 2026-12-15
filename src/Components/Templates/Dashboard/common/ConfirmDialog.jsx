import { Trash2Icon } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
} from "@/Components/Ui/shadcn/alert-dialog";

const ConfirmDialog = ({
    open,
    onOpenChange,
    title,
    description,
    confirmText = "تأیید",
    cancelText = "انصراف",
    loadingText = "در حال انجام...",
    isLoading = false,
    onConfirm,
}) => (
    <AlertDialog
        open={open}
        onOpenChange={(next) => {
            if (!next && !isLoading) onOpenChange(false);
        }}
    >
        <AlertDialogContent size="sm">
            <AlertDialogHeader>
                <AlertDialogMedia>
                    <Trash2Icon className="size-6 text-destructive" />
                </AlertDialogMedia>
                <AlertDialogTitle>{title}</AlertDialogTitle>
                <AlertDialogDescription>{description}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel disabled={isLoading}>{cancelText}</AlertDialogCancel>
                <AlertDialogAction variant="destructive" disabled={isLoading} onClick={onConfirm}>
                    {isLoading ? loadingText : confirmText}
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
);

export default ConfirmDialog;