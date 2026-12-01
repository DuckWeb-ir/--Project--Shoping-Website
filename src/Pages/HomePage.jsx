import BenefitsBar from "../Components/Common/BenefitsBar";
import BestArticles from "../Components/Templates/Home/Best-Articles";
import BestSelling from "../Components/Templates/Home/Best-Selling";
import CategorySlider from "../Components/Templates/Home/CategorySlider";
import HeroSection from "../Components/Templates/Home/Hero-Section";
import LatestProducts from "../Components/Templates/Home/Latest-Products";
import NewsletterForm from "../Components/Templates/Home/NewsletterForm";
import OfferProducts from "../Components/Templates/Home/Offer-Product";
import SEOSection from "../Components/Templates/Home/SEO";

const HomePage = () => {
    return (

        <div className="container mx-auto flex flex-col gap-7 mt-5">
            <HeroSection />
            <BenefitsBar />
            <CategorySlider />
            <BestSelling />
            <BestArticles />
            <NewsletterForm />
            <LatestProducts />
            <OfferProducts />
            <SEOSection />
        </div>
    );
};

export default HomePage;
