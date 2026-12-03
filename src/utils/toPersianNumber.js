const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

export default function toPersianNumber(value) {
    return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

export function formatPrice(value) {
    const withCommas = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return toPersianNumber(withCommas);
}