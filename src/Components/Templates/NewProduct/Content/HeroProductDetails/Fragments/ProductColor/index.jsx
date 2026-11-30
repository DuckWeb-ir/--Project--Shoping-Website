
import React, { useState } from 'react'
import ColorBtn from './Fragments/ColorBtn'

function ProductColor() {

    const colors = [
        { id: 1, color: "#000", colorName: "مشکی", },
        { id: 2, color: "#fff", colorName: "سفید", },
        { id: 3, color: "#f00", colorName: "قرمز", },
        { id: 4, color: "#00f", colorName: "آبی", },
        { id: 5, color: "#0f0", colorName: "سبز", },
        { id: 6, color: "#ff0", colorName: "زرد", },
    ]

    const [selectedColor, setSelectedColor] = useState(null)

    const selectedColorName = colors.find(
        item => item.id === selectedColor
    )?.colorName

    return (
        <div className="
            flex flex-col gap-3
            sm:flex-row sm:justify-between sm:items-start
            box-style
        ">

            {/* Selected Color */}
            <div className="shrink-0 space-y-1.5">
                <div className="font-bold text-lg text-secondary-600">
                    رنگ انتخاب شده:
                </div>

                <span className="font-bold">{selectedColorName}</span>
            </div>

            {/* Color Options */}
            <div className="
                flex flex-wrap items-center justify-start
                sm:justify-end gap-1.5
                w-full sm:w-auto
                sm:max-w-[75%]
            ">
                {colors.map((color) => (
                    <ColorBtn
                        key={color.id}
                        {...color}
                        onClick={() => setSelectedColor(color.id)}
                        isActive={selectedColor === color.id}

                    />
                ))}
            </div>

        </div>
    )
}

export default ProductColor
