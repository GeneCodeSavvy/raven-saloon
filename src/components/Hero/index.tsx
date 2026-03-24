import HeroImage from "@/components/Hero/HeroImage"
import HeroText from "@/components/Hero/HeroText"

function Hero() {
    return (
        <div className="sm:flex sm:h-100 overflow-hidden">
            <HeroImage />
            <HeroText />
        </div>
    )
}
export default Hero
