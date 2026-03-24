import heroImage from "../../assets/hero-piece.png"

function HeroImage() {
    return (
        <div className="sm:w-2/5 h-full bg-brand-accent mix-blend-multiply flex items-center justify-center overflow-hidden">
            <img src={heroImage} alt="logo" className="max-h-full w-auto block"></img>
        </div>
    )
}

export default HeroImage
