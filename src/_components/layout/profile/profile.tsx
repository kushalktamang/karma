import Verified from "@/_components/svg/verified";

import Motion from "../../ui/motion";
import ProfileImage from "./profile-image";

const Profile = () => {
  return (
    <section className="flex p-2 mt-24 font-arimo items-start justify-center">
      <div className="flex items-center justify-center gap-5 sm:gap-8">
        <ProfileImage />
        <div className="flex min-w-0 flex-col items-start">
          <Motion className="flex items-center">
            <div
              data-text="Kushal Tamang"
              className="text-3xl md:text-3xl leading-none text-foreground flex items-center justify-center font-instrument-serif gap-1 text-glitch"
            >
              <span className="tracking-wider uppercase">Kushal Tamang</span>
              <span>
                <Verified />
              </span>
            </div>
          </Motion>

          <Motion className="text-foreground leading-[0.9] text-2xl md:text-7xl flex justify-start items-start gap-2 font-instrument-serif tracking-wide uppercase">
            <span className="text-xl">Software</span>
            <span className="text-xl">Developer</span>
          </Motion>
        </div>
      </div>
    </section>
  );
};

export default Profile;
