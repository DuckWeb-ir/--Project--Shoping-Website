import { useEffect, useState } from "react"

import useCategories from "@/Hooks/useCategories"
import useProductForm from "@/Hooks/useProductForm"

import createProduct from "@/Services/Product.service"

import { toast } from "sonner"

import ProductDrawerInput from "./ProductDrawerInput"
import CascadeCategories from "./CascadeCategories"
import DynamicKeyValueFields from "./DynamicKeyValueFields"
import SellerFields from "./SellerField"
import ImageUploadField from "./ImageUploadField"
import ShDrower from "../Drawer/ShDrower"

import { Label } from "@/Components/Ui/shadcn/label"
import { Textarea } from "@/Components/Ui/shadcn/textarea"


const ShProductDrawer = ({ open, onOpenChange, onSuccess, product = null }) => {

    const isEdit = !!product

    const { categories, isLoading: isCategoryLoading } = useCategories()

    const [error, setError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const {
        form,
        setField,
        selectedCategory,
        handleCategoryChange,
        addSeller,
        removeSeller,
        updateSeller,
        addPair,
        removePair,
        updatePair,
        setImages,
        buildFormData,
        populateForm,
        resetForm,
    } = useProductForm()

    useEffect(() => {
        if (!open) return

        setError(null)

        if (product) {
            populateForm(product)
        } else {
            resetForm()
        }
    }, [open, product, populateForm, resetForm])

    const handleSubmit = async () => {

        if (isSubmitting) return

        if (
            !form.name.trim() ||
            !form.slug.trim() ||
            !form.description.trim()
        ) {
            const message = "عنوان و لینک محصول و توضیحات الزامی هستند"

            setError(message)
            toast.error(message)
            return
        }

        if (!selectedCategory) {
            const message = "انتخاب دسته‌بندی محصول الزامی است"

            setError(message)
            toast.error(message)
            return
        }

        const hasValidSeller = form.sellers.some(
            (seller) => seller.id && Number(seller.price) > 0 && Number(seller.stock) >= 1
        )

        if (!hasValidSeller) {
            const message = "حداقل یک فروشنده با قیمت و موجودی بیشتر از صفر لازم است"

            setError(message)
            toast.error(message)
            return
        }

        setIsSubmitting(true)
        setError(null)

        try {
            await createProduct(buildFormData())

            resetForm()

            toast.success("محصول با موفقیت ایجاد شد")
            onSuccess?.()
            onOpenChange(false)

        } catch (err) {
            const message =
                err.response?.data?.message || "خطایی رخ داده است"

            setError(message)
            toast.error(message)

        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <ShDrower
            open={open}
            onOpenChange={onOpenChange}
            title={isEdit ? "ویرایش محصول" : "ایجاد محصول"}
            description={isEdit ? `ویرایش «${product.name}»` : "اطلاعات محصول جدید را وارد کنید."}
            actionBtnText={isEdit ? "ذخیره تغییرات" : "ایجاد محصول"}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
        >
            <div className="space-y-4">

                {error && (
                    <p className="text-sm text-destructive">
                        {error}
                    </p>
                )}

                <ProductDrawerInput
                    label="عنوان محصول"
                    placeholder="مثلا آیفون 17 پرومکس"
                    type="text"
                    value={form.name}
                    onChange={(e) => setField("name", e.target.value)}
                />

                <ProductDrawerInput
                    label="لینک"
                    placeholder="iphone-17-promax"
                    type="text"
                    value={form.slug}
                    onChange={(e) => setField("slug", e.target.value)}
                />

                <SellerFields
                    sellers={form.sellers}
                    onAdd={addSeller}
                    onRemove={removeSeller}
                    onChange={updateSeller}
                />

                <DynamicKeyValueFields
                    title="ویژگی های فیلتری"
                    items={form.filterValues}
                    onAdd={() => addPair("filterValues")}
                    onRemove={(index) => removePair("filterValues", index)}
                    onChange={(index, key, value) =>
                        updatePair("filterValues", index, key, value)
                    }
                />

                <DynamicKeyValueFields
                    title="ویژگی های سفارشی"
                    items={form.customFields}
                    onAdd={() => addPair("customFields")}
                    onRemove={(index) => removePair("customFields", index)}
                    onChange={(index, key, value) =>
                        updatePair("customFields", index, key, value)
                    }
                />

                <ImageUploadField
                    files={form.images}
                    onChange={setImages}
                />

                <div className="space-y-2">
                    <Label>دسته‌بندی :</Label>

                    {isCategoryLoading ? (
                        <p className="mt-2 text-sm text-muted-foreground">
                            در حال بارگذاری دسته‌بندی‌ها...
                        </p>
                    ) : (
                        <CascadeCategories
                            key={product?._id ?? "new"}
                            categories={categories}
                            initialValue={product?.subCategory ?? null}
                            onChange={handleCategoryChange}
                        />
                    )}
                </div>

                <div>
                    <Label> توضیحات محصول : </Label>

                    <Textarea
                        id="product-details"
                        value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
                        placeholder="آیفون - ارزان - تخفیف دار"
                        className="mt-2 min-h-30"
                    />
                </div>

            </div>
        </ShDrower>
    )
}

export default ShProductDrawer