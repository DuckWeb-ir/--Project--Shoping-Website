import { Plus, X } from "lucide-react";
import { Button } from "@/Components/Ui/shadcn/button";
import { Input } from "@/Components/Ui/shadcn/input";
import { Label } from "@/Components/Ui/shadcn/label";

const DynamicKeyValueFields = ({
    title,
    items,
    onAdd,
    onRemove,
    onChange,
    keyPlaceholder = "کلید (مثلا رم)",
    valuePlaceholder = "مقدار (مثلا 8 گیگابایت)",
}) => {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label>{title}</Label>
                <Button type="button" variant="link" size="sm" onClick={onAdd}>
                    <Plus aria-hidden="true" /> افزودن
                </Button>
            </div>

            {items.map((item, index) => (
                <div key={item.id ?? index} className="flex items-center gap-2">
                    <Input
                        className="flex-1"
                        value={item.key}
                        onChange={(e) => onChange(index, "key", e.target.value)}
                        placeholder={keyPlaceholder}
                        aria-label={`${title} - کلید ${index + 1}`}
                    />
                    <Input
                        className="flex-1"
                        value={item.value}
                        onChange={(e) => onChange(index, "value", e.target.value)}
                        placeholder={valuePlaceholder}
                        aria-label={`${title} - مقدار ${index + 1}`}
                    />

                    {items.length > 1 && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => onRemove(index)}
                            aria-label="حذف ردیف"
                        >
                            <X aria-hidden="true" />
                        </Button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default DynamicKeyValueFields;