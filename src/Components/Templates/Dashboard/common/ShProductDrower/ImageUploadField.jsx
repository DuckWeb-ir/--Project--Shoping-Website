import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { Button } from "@/Components/Ui/shadcn/button";
import { Label } from "@/Components/Ui/shadcn/label";

const MAX_IMAGE = 10;

const ImageUploadField = ({ files, onChange }) => {
    const inputRef = useRef(null);
    const [previewUrls, setPreviewUrls] = useState([]);
    const isFull = files.length >= MAX_IMAGE;

    useEffect(() => {
        const urls = files.map((file) => URL.createObjectURL(file));
        setPreviewUrls(urls);

        return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, [files]);

    const handleFiles = (e) => {
        const selected = Array.from(e.target.files ?? []);
        onChange([...files, ...selected.slice(0, MAX_IMAGE - files.length)]);
        e.target.value = ""; // تا بتوان همان فایل را دوباره انتخاب کرد
    };

    const removeFile = (index) => {
        onChange(files.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label>تصاویر محصول</Label>
                <span className="text-xs text-muted-foreground">
                    {files.length} از {MAX_IMAGE}
                </span>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFiles}
            />

            <div className="grid grid-cols-4 gap-2">
                {previewUrls.map((url, index) => (
                    <div key={url} className="relative aspect-square overflow-hidden rounded-md border">
                        <img
                            src={url}
                            alt={`تصویر ${index + 1}`}
                            className="size-full object-cover"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon-xs"
                            className="absolute top-1 right-1 rounded-full"
                            aria-label="حذف تصویر"
                            onClick={() => removeFile(index)}
                        >
                            <X />
                        </Button>
                    </div>
                ))}

                {!isFull && (
                    <Button
                        type="button"
                        variant="outline"
                        className="aspect-square h-auto w-full flex-col gap-1 border-dashed text-muted-foreground"
                        onClick={() => inputRef.current?.click()}
                    >
                        <ImagePlus className="size-5" />
                        <span className="text-[11px]">افزودن تصویر</span>
                    </Button>
                )}
            </div>

            {isFull && (
                <p className="text-xs text-muted-foreground">
                    حداکثر تعداد تصاویر ({MAX_IMAGE} عدد) انتخاب شده است.
                </p>
            )}
        </div>
    );
};

export default ImageUploadField;