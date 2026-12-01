import React from "react";

function ColorBtn({ color, colorName, isActive, onClick }) {
    return (
        <button
            className={`flex-center flex cursor-pointer gap-1 rounded-xl border py-1.5 px-2 
                ${isActive
                    ? "border-primary-500"
                    : "border-secondary-300"
                }`}

            onClick={onClick}
        >
            <div
                className="border-secondary-300 size-4 rounded-md border bg-black"
                style={{ backgroundColor: color }}
            ></div>
            <p className="font-bold">{colorName}</p>
        </button>
    );
}

export default ColorBtn;
