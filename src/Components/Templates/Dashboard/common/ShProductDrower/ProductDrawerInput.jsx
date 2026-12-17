"use client"

import { useId } from "react"
import { Input } from "@/Components/Ui/shadcn/input"
import { Label } from "@/Components/Ui/shadcn/label"

const ProductDrawerInput = ({
    placeholder,
    label,
    type = "text",
    value,
    onChange,
}) => {
    const id = useId()

    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>

            <Input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="h-10 text-sm"
            />
        </div>
    )
}

export default ProductDrawerInput