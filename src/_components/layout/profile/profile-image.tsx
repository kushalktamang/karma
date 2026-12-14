import Image from "next/image";

import Motion from "../../ui/motion";

function ProfileImage() {
  return (
    <Motion className="group relative aspect-square w-20 shrink-0 sm:w-20">
      <div className="absolute inset-0 translate-x-1 translate-y-1 border border-stone-700 opacity-70 transition duration-700 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-40" />

      <div className="border-stone-600 p-1 absolute top-0 left-0 h-full w-full border">
        <div className="relative size-full overflow-hidden border border-stone-600">
          <Image
            src="/profile.svg"
            alt="kushal"
            width={50}
            height={50}
            className="size-full object-top object-cover"
          />

          {/* CRT scanline overlay */}
          <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden opacity-[0.18] group-hover:opacity-30 transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-size-[100%_4px]">
            <div className="absolute inset-0 h-1 bg-white/20 blur-[1px] animate-scanline" />
          </div>
        </div>
      </div>
    </Motion>
  );
}

export default ProfileImage;
