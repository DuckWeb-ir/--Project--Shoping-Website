import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/Components/Ui/shadcn/drawer"

import { Button } from "@/Components/Ui/shadcn/button"
import { useIsMobile } from "@/Hooks/shadcn/use-mobile"

function ShDrower({
    title,
    description,
    actionBtnText,
    children,
    open,
    onOpenChange,
    onSubmit,
    isSubmitting = false,
}) {
    const isMobile = useIsMobile()

    return (
        <Drawer
            open={open}
            onOpenChange={onOpenChange}
            showSwipeHandle={isMobile}
            swipeDirection={isMobile ? "down" : "right"}
        >
            <DrawerContent
                dir="rtl"
                className="flex flex-col overflow-hidden"
            >
                <DrawerHeader className="shrink-0">
                    <DrawerTitle>{title}</DrawerTitle>

                    {description && (
                        <DrawerDescription>
                            {description}
                        </DrawerDescription>
                    )}
                </DrawerHeader>

                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 custom-scrollbar">
                    {children}
                </div>

                <DrawerFooter className="shrink-0 pt-1.5">
                    <Button
                        type="button"
                        onClick={onSubmit}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "در حال ثبت..." : actionBtnText || "ثبت"}
                    </Button>

                    <DrawerClose
                        render={
                            <Button
                                type="button"
                                variant="outline"
                                disabled={isSubmitting}
                            >
                                انصراف
                            </Button>
                        }
                    />
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

export default ShDrower