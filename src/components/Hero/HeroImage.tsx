import heroImage from "../../assets/hero-piece.png"

function HeroImage() {
    return (
        <div className="w-2xl">
            <img src={heroImage} alt="logo" className='w-2xl'></img>
        </div>
    )
}

export default HeroImage
