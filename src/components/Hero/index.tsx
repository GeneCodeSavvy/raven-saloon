import HeroLeft from "@/components/Hero/HeroLeft"
import HeroText from "@/components/Hero/HeroRight"

function Hero() {
    return (
        <div className="sm:flex sm:h-100 overflow-hidden">
            <HeroLeft />
            <HeroText />
        </div>
    )
}
export default Hero
