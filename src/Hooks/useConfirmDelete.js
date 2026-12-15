import { useState } from "react";
import { toast } from "sonner";

const useConfirmDelete = ({ onDelete, onSuccess, successMessage, errorMessage }) => {
    const [target, setTarget] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const confirm = async () => {
        setIsDeleting(true);
        try {
            await onDelete(target);
            toast.success(successMessage);
            setTarget(null);
            onSuccess?.();
        } catch (err) {
            toast.error(err?.response?.data?.message || errorMessage);
        } finally {
            setIsDeleting(false);
        }
    };

    return {
        target,
        isDeleting,
        askToDelete: setTarget,
        cancel: () => setTarget(null),
        confirm,
    };
};

export default useConfirmDelete;