import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/Components/Ui/shadcn/button";
import { Input } from "@/Components/Ui/shadcn/input";
import { Label } from "@/Components/Ui/shadcn/label";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/Components/Ui/shadcn/combobox";
import { searchSellers } from "../../../../../services/seller.service";

const SellerCombobox = ({ value, onSelect }) => {
    const [query, setQuery] = useState("");
    const [options, setOptions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        let ignore = false;
        setIsLoading(true);

        const timer = setTimeout(async () => {
            try {
                const sellers = await searchSellers(query);
                if (!ignore) {
                    setOptions(sellers.map((s) => ({ value: s._id, label: s.name })));
                }
            } catch {
                if (!ignore) setOptions([]);
            } finally {
                if (!ignore) setIsLoading(false);
            }
        }, 300);

        return () => {
            ignore = true;
            clearTimeout(timer);
        };
    }, [query, open]);

    return (
        <Combobox
            items={options}
            filter={null}
            value={value ?? null}
            open={open}
            onOpenChange={setOpen}
            onValueChange={onSelect}
            onInputValueChange={(text, { reason }) => {
                if (reason === "input-change") setQuery(text);
                if (reason === "item-press") setQuery("");
            }}
            isItemEqualToValue={(a, b) => a.value === b.value}
        >
            <ComboboxInput placeholder="جستجوی فروشنده" className="w-full" />
            <ComboboxContent dir="rtl">
                <ComboboxEmpty>
                    {isLoading ? "در حال جستجو..." : "فروشنده‌ای یافت نشد"}
                </ComboboxEmpty>
                <ComboboxList>
                    {(option) => (
                        <ComboboxItem key={option.value} value={option}>
                            {option.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
};

const SellerFields = ({ sellers, onAdd, onChange, onRemove }) => (
    <div className="space-y-2">
        <div className="flex items-center justify-between">
            <Label>فروشندگان</Label>
            <Button type="button" variant="link" size="sm" onClick={onAdd}>
                <Plus /> افزودن فروشنده
            </Button>
        </div>

        {sellers.map((seller, index) => (
            <div key={seller.key ?? index} className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                    <SellerCombobox
                        value={seller.info}
                        onSelect={(option) => {
                            onChange(index, "info", option);
                            onChange(index, "id", option?.value ?? "");
                        }}
                    />
                </div>

                <Input
                    type="number"
                    min="0"
                    placeholder="قیمت"
                    aria-label="قیمت"
                    className="w-1/4"
                    value={seller.price}
                    onChange={(e) => onChange(index, "price", e.target.value)}
                />
                <Input
                    type="number"
                    min="1"
                    placeholder="موجودی"
                    aria-label="موجودی"
                    className="w-1/4"
                    value={seller.stock}
                    onChange={(e) => onChange(index, "stock", e.target.value)}
                />

                {sellers.length > 1 && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-destructive"
                        aria-label="حذف فروشنده"
                        onClick={() => onRemove(index)}
                    >
                        <X />
                    </Button>
                )}
            </div>
        ))}
    </div>
);

export default SellerFields;