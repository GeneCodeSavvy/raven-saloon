import HeroImage from "./HeroImage"
import HeroText from "./HeroText"

function Hero() {
    return (
        <div className="sm:flex">
            <HeroImage />
            <HeroText />
        </div>
    )
}
export default Hero
