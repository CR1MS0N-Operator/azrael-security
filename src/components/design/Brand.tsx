import WingMark from "./WingMark";

export default function Brand() {
  return (
    <span className="brand inline-flex items-center font-bold leading-[1] tracking-[0.1em] text-[length:16px] gap-[7px] min-[641px]:text-[length:20px] min-[641px]:gap-[10px]">
      <WingMark animated />
      <span>
        AZRAEL
        <span className="brand-sub block font-normal tracking-[0.46em] text-[length:6px] mt-[4px] min-[641px]:text-[length:8px] min-[641px]:mt-[5px]">
          SECURITY
        </span>
      </span>
    </span>
  );
}
