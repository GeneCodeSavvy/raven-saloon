import Noise from '@/components/Noise'

interface PrimaryButtonProps {
  label: string
  onClick?: () => void
}

export default function PrimaryButton({ label, onClick }: PrimaryButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-button-bg p-1.5 rounded-[20px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.05)_inset,0_1.5px_0_rgba(255,255,255,0.1)] relative cursor-pointer my-2"
    >
      <div className="absolute inset-0 overflow-hidden z-10">
        <div
          style={{
            background:
              "radial-gradient(60% 40% at 50% 50%, #ffffff25 0%, transparent 100%)",
            transform: "translateY(-40%) translateX(-20%) rotate(15deg)",
          }}
          className="absolute -inset-[40%]"
        />
      </div>
      <div className="rounded-[14px] bg-button-inner-bg h-[58px] w-[310px] shadow-button-inner active:shadow-button-inner-click active:[&>span]:translate-y-px flex items-center justify-center relative overflow-hidden transition-shadow duration-100">
        <Noise
          className="size-full object-cover absolute inset-x-0 inset-y-1 scale-[1.5] z-20"
          opacity={0.3}
          blur={0.8}
        />
        <span className="font-bold text-brand-primary block z-30 text-[18px] transition-transform duration-100">
          {label}
        </span>
      </div>
    </button>
  )
}
