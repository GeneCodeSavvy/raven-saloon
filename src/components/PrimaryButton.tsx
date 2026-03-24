import Noise from '@/components/Noise'

interface PrimaryButtonProps {
    label: string
    onClick?: () => void
}

export default function PrimaryButton({ label, onClick }: PrimaryButtonProps) {
    return (
        <div
            className="
        inline-flex mobile:flex my-2 mobile:w-full
        -translate-y-1
        hover:-translate-y-2
        active:translate-y-0
        shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)_inset,0_1px_0_rgba(255,255,255,0.18),0_6px_16px_rgba(0,0,0,0.32),0_3px_6px_rgba(0,0,0,0.22)]
        hover:shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)_inset,0_1px_0_rgba(255,255,255,0.22),0_10px_24px_rgba(0,0,0,0.38),0_5px_10px_rgba(0,0,0,0.26)]
        active:shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)_inset,0_1px_0_rgba(255,255,255,0.10),0_2px_6px_rgba(0,0,0,0.18),0_1px_3px_rgba(0,0,0,0.14)]
        rounded-[20px]
        transition-[transform,box-shadow] duration-150 ease-out
        max-w-80
      "
        >
            <button
                onClick={onClick}
                className="bg-button-bg p-1.5 rounded-[20px] overflow-hidden relative cursor-pointer mobile:w-full "
            >
                <div className="absolute inset-0 z-10 pointer-events-none">
                    <div
                        style={{
                            background:
                                "radial-gradient(60% 40% at 50% 50%, #ffffff30 0%, transparent 100%)",
                            transform: "translateY(-40%) translateX(-20%) rotate(15deg)",
                        }}
                        className="absolute -inset-[40%]"
                    />
                </div>
                <div className="rounded-[14px] bg-button-inner-bg h-[58px] w-[310px] max-h-12  mobile:w-full mobile:h-[50px] shadow-button-inner active:shadow-button-inner-click active:[&>span]:translate-y-0.5 flex items-center justify-center relative overflow-hidden transition-shadow duration-150">
                    <Noise
                        className="size-full object-cover absolute inset-x-0 inset-y-1 scale-[1.5] z-20"
                        opacity={0.3}
                        blur={0.8}
                    />
                    <span className="font-bold text-brand-primary block z-30 text-[18px] mobile:text-[16px] transition-transform duration-150">
                        {label}
                    </span>
                </div>
            </button>
        </div>
    )
}
