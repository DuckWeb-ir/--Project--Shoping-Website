import { Trash } from "lucide-react";
import Checkout from "../Components/Templates/Cart/Checkout";
import CartTitle from "../Components/Templates/Cart/Content/Fragments/CartTitle";
import EmptyCart from "../Components/Templates/Cart/EmptyBasket";
import BestSelling from "../Components/Templates/Home/Best-Selling";
import Button from "../Components/Ui/Btn";
import CartProductCard from "../Components/Templates/Cart/Content/Fragments/CartProductCard";

const CartPage = () => {
    const cartLength = 2;
    if (!cartLength) {
        return <EmptyCart />;
    } else {
        return (
            <main className="container">
                <div className="my-10  grid grid-cols-1 xl:grid-cols-9  gap-5">
                    {/* cart-content */}
                    <div id="cart-content" className="col-span-1 xl:col-span-6">
                        <div className="flex-between">
                            <CartTitle />
                            <Button

                                icon={<Trash />}
                                variant="cancel"
                            >
                                حذف کل سبد خرید
                            </Button>
                        </div>
                        {/* cart-products-container */}
                        <div className=" space-y-4 mt-2">
                            {Array.from({ length: cartLength }).map((product, index) => (
                                <CartProductCard {...product} />
                            ))}
                        </div>
                    </div>
                    {/* cart-checkout */}
                    <div className="col-span-1 xl:col-span-3">
                        <Checkout />
                    </div>
                </div>
                <BestSelling />

            </main>
        );
    }
};

export default CartPage;
