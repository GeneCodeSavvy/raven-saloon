import heroImage from "../../assets/hero-piece.png"

function HeroImage() {
    return (
        <div className="sm:w-1/2 sm:h-1/2">
            <img src={heroImage} alt="logo" ></img>
        </div>
    )
}

export default HeroImage
