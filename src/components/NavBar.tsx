import { Camera, MessageCircle } from "lucide-react"
import { useViewport } from "@uireact/tools"

function NavBar() {

    const { isSmall } = useViewport()

    return (
        <>
            {!isSmall && (
                <div className="flex w-full items-center p-4">
                    <div className="flex-1" />
                    <div className="flex-2 text-center p-3">
                        <h2 className="font-heading">RAVEN'S BEAUTY RITUAL</h2>
                    </div>
                    <div className="flex flex-1 items-center justify-end gap-4 pr-6">
                        <Camera size={24} />
                        <MessageCircle size={24} />
                    </div>
                </div>
            )}
            {isSmall && (
                <div className="p-3 text-center">
                    <h2 className="font-heading">RAVEN'S BEAUTY RITUAL</h2>
                </div>
            )}
        </>
    )
}

export default NavBar
