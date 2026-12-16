
import { useState } from "react";
import { toast } from "sonner";

const useConfirmAction = ({
    onAction,
    onSuccess,
    successMessage,
    errorMessage,
}) => {
    const [target, setTarget] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const confirm = async () => {
        if (!target || isProcessing) return;

        setIsProcessing(true);

        try {
            await onAction(target);

            toast.success(successMessage);
            setTarget(null);

            onSuccess?.();
        } catch (err) {
            toast.error(
                err?.response?.data?.message || errorMessage
            );
        } finally {
            setIsProcessing(false);
        }
    };

    return {
        target,
        isProcessing,
        askToAction: setTarget,
        cancel: () => setTarget(null),
        confirm,
    };
};

export default useConfirmAction;
