import HeroLeft from "@/components/Hero/HeroLeft"
import HeroRight from "@/components/Hero/HeroRight"

function Hero() {
    return (
        <div className="sm:flex sm:h-100 overflow-hidden">
            <HeroLeft />
            <HeroRight />
        </div>
    )
}
export default Hero
