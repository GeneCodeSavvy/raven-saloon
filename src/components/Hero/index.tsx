import HeroImage from "./HeroImage"
import HeroText from "./HeroText"

function Hero() {
    return (
        <div className="sm:flex sm:h-120 overflow-hidden">
            <HeroImage />
            <HeroText />
        </div>
    )
}
export default Hero
