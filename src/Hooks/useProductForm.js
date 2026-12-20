import { useCallback, useState } from "react";

const emptySeller = {
    id: "",
    price: "",
    stock: 1,
};

const emptyPair = {
    key: "",
    value: "",
};

const createInitialForm = () => ({
    name: "",
    slug: "",
    description: "",
    images: [],
    sellers: [{ ...emptySeller }],
    filterValues: [{ ...emptyPair }],
    customFields: [{ ...emptyPair }],
});



const objectToPairs = (data) => {
    if (!data) return [{ ...emptyPair }];

    const pairs = Array.isArray(data)
        ? data.map(({ key, value }) => ({
            key: String(key ?? ""),
            value: String(value ?? ""),
        }))
        : Object.entries(data).map(([key, value]) => ({
            key,
            value: String(value ?? ""),
        }));

    // فرم همیشه باید حداقل یک ردیف داشته باشد
    return pairs.length ? pairs : [{ ...emptyPair }];
};

const sellersToForm = (sellers) => {
    if (!sellers?.length) return [{ ...emptySeller }];

    return sellers.map((item) => {
        // اگر بک‌اند بعداً populate کند، item.seller آبجکت خواهد بود
        const id = item.seller?._id ?? item.seller;
        const name = item.seller?.name;

        return {
            id,
            info: {
                value: id,
                label: name ?? `فروشنده ...${String(id).slice(-5)}`,
            },
            price: String(item.price ?? ""),
            stock: String(item.stock ?? 1),
        };
    });
};
const useProductForm = () => {
    const [form, setForm] = useState(createInitialForm);

    const [selectedCategory, setSelectedCategory] = useState(null);

    const setField = (name, value) => {
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
        console.log("selectedCategory:", selectedCategory)
    };

    const addSeller = () => {
        setForm((prev) => ({
            ...prev,
            sellers: [...prev.sellers, { ...emptySeller }],
        }));
    };

    const removeSeller = (index) => {
        setForm((prev) => ({
            ...prev,
            sellers: prev.sellers.filter((_, i) => i !== index),
        }));
    };

    const updateSeller = (index, key, value) => {
        setForm((prev) => ({
            ...prev,
            sellers: prev.sellers.map((seller, i) =>
                i === index ? { ...seller, [key]: value } : seller,
            ),
        }));
    };

    const addPair = (fieldName) => {
        setForm((prev) => ({
            ...prev,
            [fieldName]: [...prev[fieldName], { ...emptyPair }],
        }));
    };

    const removePair = (fieldName, index) => {
        setForm((prev) => ({
            ...prev,
            [fieldName]: prev[fieldName].filter((_, i) => i !== index),
        }));
    };

    const updatePair = (fieldName, index, key, value) => {
        setForm((prev) => ({
            ...prev,
            [fieldName]: prev[fieldName].map((item, i) =>
                i === index ? { ...item, [key]: value } : item,
            ),
        }));
    };

    const setImages = (files) => setField("images", files);

    const buildFormData = () => {
        const formData = new FormData();

        formData.append("name", form.name);
        formData.append("slug", form.slug);
        formData.append("description", form.description);
        formData.append("subCategory", selectedCategory || "");

        const sellersPayload = form.sellers
            .filter((seller) => seller.id && seller.price)
            .map((seller) => ({
                id: seller.id,
                price: Number(seller.price),
                stock: Number(seller.stock),
            }));

        formData.append("sellers", JSON.stringify(sellersPayload));

        const pairsToObject = (list) => {
            return list.reduce((obj, { key, value }) => {
                if (key.trim()) obj[key.trim()] = value;
                return obj;
            }, {});
        };

        formData.append(
            "filterValues",
            JSON.stringify(pairsToObject(form.filterValues)),
        );

        formData.append(
            "customFields",
            JSON.stringify(pairsToObject(form.customFields)),
        );

        form.images.forEach((image) => {
            formData.append("images", image);
        });

        return formData;
    };

    const populateForm = useCallback((product) => {
        setForm({
            ...createInitialForm(),
            name: product.name ?? "",
            slug: product.slug ?? "",
            sellers: sellersToForm(product.sellers),
            description: product.description ?? "",
            filterValues: objectToPairs(product.filterValues),
            customFields: objectToPairs(product.customFields),
        });

        setSelectedCategory(product.subCategory ?? null);
    }, []);

    const resetForm = useCallback(() => {
        setForm(createInitialForm());
        setSelectedCategory(null);
    }, []);

    return {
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
    };
};

export default useProductForm;