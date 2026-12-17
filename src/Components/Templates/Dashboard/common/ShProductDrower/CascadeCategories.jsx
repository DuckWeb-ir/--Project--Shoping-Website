import { useState } from "react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/Ui/shadcn/select";

const EMPTY = [];

const CascadeCategories = ({ categories = EMPTY, onChange }) => {
    const [path, setPath] = useState(EMPTY);

    const levels = [categories, ...path.map((cat) => cat.subCategories ?? EMPTY)];

    const handleSelect = (levelIndex, id) => {
        const node = levels[levelIndex].find((c) => c._id === id);
        if (!node || path[levelIndex]?._id === id) return;

        setPath([...path.slice(0, levelIndex), node]);
        onChange(node.subCategories?.length ? null : node._id);
    };

    return (
        <div className="space-y-3">
            {levels.map((options, index) => {
                if (!options.length) return null;

                return (
                    <Select
                        key={path[index - 1]?._id ?? "root"}
                        value={path[index]?._id ?? null}
                        onValueChange={(id) => handleSelect(index, id)}
                    >
                        <SelectTrigger className="w-full" aria-label={`دسته‌بندی سطح ${index + 1}`}>
                            <SelectValue>
                                {path[index]?.title ?? "انتخاب دسته‌بندی"}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectContent dir="rtl" alignItemWithTrigger={false}>
                            <SelectGroup>
                                {options.map((option) => (
                                    <SelectItem key={option._id} value={option._id}>
                                        {option.title}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                );
            })}
        </div>
    );
};

export default CascadeCategories;