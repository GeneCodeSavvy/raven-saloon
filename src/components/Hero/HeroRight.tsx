import PrimaryButton from "@/components/PrimaryButton"

function HeroRight() {
    return (
        <div className="bg-brand-support sm:w-3/5 text-center m-0! not-sm:pt-10 not-sm:p-10 sm:justify-center sm:flex flex-col">
            <h1 className="">Beauty is a ritual, not a routine.</h1>
            <h3>We offer Hair and Skin related services</h3>
            <div className="sm:flex sm:gap-5 p-5 sm:justify-center">
                <PrimaryButton label="Book Appointment" onClick={() => console.log("Hello")} />
                <PrimaryButton label="Explore Services" onClick={() => console.log("Hello")} />
            </div>
        </div >
    )
}

export default HeroRight
