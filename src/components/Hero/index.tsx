import HeroImage from "./HeroImage"
import HeroText from "./HeroText"

function Hero() {
    return (
        <div className="sm:flex bg-brand-accent mix-blend-multiply">
            <HeroImage />
            <HeroText />
        </div>
    )
}
export default Hero
