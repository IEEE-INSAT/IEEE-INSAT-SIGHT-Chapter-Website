import { Link } from "react-router-dom";
import { Logo } from "./header";
import { AdvancedImage } from "@cloudinary/react";
import { cld } from "@/utils/cloudinary";

const Footer = () => {
  return (
    <footer className="w-full py-10 px-4 sm:px-6 lg:px-8 mx-auto bg-gradient-to-t dark:from-violet-950/30 to-transparent overflow-x-hidden">
      <>
        {/* ========== FOOTER ========== */}
        <div className="w-full absolute bottom-0 left-0 -z-10">
          <AdvancedImage
            cldImg={cld.image("auqb1ld97nndz8vwvjcs").format("webp")}
            className="min-h-96 bg-cover "
          />
        </div>
        <div className="mt-auto w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 lg:pt-20 mx-auto">
          {/* Grid */}

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            <div className="col-span-full lg:col-span-1">
              <a
                className="w-fit mx-auto  dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
                href="https://insat.ieee.tn/"
                aria-label="Brand"
              >
                <Logo />
              </a>
            </div>
            {/* End Col */}
            <div className="col-span-1">
              <h4 className="font-semibold text-gray-100">About Us</h4>
              <div className="mt-3 grid space-y-3">
                <p>
                  <Link
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    to="/stories"
                  >
                    Our Stories
                  </Link>
                </p>
                <p>
                  <Link
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    to="/awards"
                  >
                    Awards
                  </Link>
                </p>
                <div>
                  <p
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    // to="/membership"
                  >
                    Membership
                  </p>
                  <span className="inline ms-1 text-xs bg-violet-800 text-white py-1 px-2 rounded-lg text-nowrap">
                    Coming soon
                  </span>
                </div>
                <div>
                  <p
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    // to="/membership"
                  >
                    Chapters
                  </p>
                  <span className="inline ms-1 text-xs bg-violet-800 text-white py-1 px-2 rounded-lg text-nowrap">
                    Coming soon
                  </span>
                </div>
              </div>
            </div>
            {/* End Col */}
            <div className="col-span-1">
              <h4 className="font-semibold text-gray-100">Our Work</h4>
              <div className="mt-3 grid space-y-3">
                <p>
                  <Link
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    to="/events"
                  >
                    Events
                  </Link>
                </p>
                <p>
                  <Link
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    to="/activities"
                  >
                    Activities
                  </Link>
                </p>
                <p>
                  <Link
                    className="inline-flex gap-x-2 text-gray-400 hover:text-gray-200"
                    to="/partnerships"
                  >
                    Partner With Us
                  </Link>
                </p>
              </div>
            </div>
            {/* End Col */}
            <div className="col-span-2 h-full">
              <div className="mt-10 gap-3 h-full mb-6">
                <AdvancedImage
                  cldImg={cld.image("xnn2ciskjeya2vtez9ox").format("webp")}
                  className="w-3/5 mb-3"
                />
                <AdvancedImage
                  cldImg={cld.image("ewklesid0hge3sg907rp")}
                  className="mix-blend-overlay"
                />
              </div>
            </div>
            {/* End Col */}
          </div>
          {/* End Grid */}
          <div className="mt-5 sm:mt-12 grid gap-y-2 sm:gap-y-0 sm:flex sm:justify-between sm:items-center">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-400">
                <a
                  href="https://www.linkedin.com/in/mahdi-chaari-5195421b9/"
                  target="_blank"
                  className="font-bold"
                >
                  Developed with 💖
                </a>{" "}
                | © IEEE INSAT SB | 2023 All rights reserved
              </p>
            </div>
            {/* End Col */}
            {/* Social Brands */}
            <div>
              <a
                className="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="https://www.facebook.com/IeeeInsatStudentBranch"
                target="_blank"
              >
                <svg
                  className="flex-shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                </svg>
              </a>
              <a
                className="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="https://www.instagram.com/ieee.insat.sb/"
                target="_blank"
              >
                <InstagramIcon />
              </a>
              <a
                className="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="https://www.linkedin.com/company/ieee-insat-student-branch/mycompany/"
                target="_blank"
              >
                <LinkedInIcon />
              </a>
              <a
                className="size-10 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent text-white hover:bg-white/10 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="https://github.com/IEEE-INSAT"
                target="_blank"
              >
                <svg
                  className="flex-shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
            </div>
            {/* End Social Brands */}
          </div>
        </div>
        {/* ========== END FOOTER ========== */}
      </>
    </footer>
  );
};
export default Footer;

const InstagramIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width="16px"
      height="16px"
      viewBox="0 0 16 16"
      version="1.1"
    >
      <g id="surface1">
        <path
          style={{
            stroke: "none",
            fillRule: "nonzero",
            fill: "rgb(100%,100%,100%)",
            fillOpacity: 1,
          }}
          d="M 8 1.441406 C 10.136719 1.441406 10.390625 1.449219 11.234375 1.488281 C 13.402344 1.585938 14.414062 2.617188 14.511719 4.769531 C 14.550781 5.613281 14.558594 5.863281 14.558594 8 C 14.558594 10.136719 14.550781 10.390625 14.511719 11.234375 C 14.414062 13.382812 13.402344 14.414062 11.234375 14.511719 C 10.390625 14.550781 10.136719 14.558594 8 14.558594 C 5.863281 14.558594 5.609375 14.550781 4.765625 14.511719 C 2.59375 14.414062 1.585938 13.378906 1.488281 11.234375 C 1.449219 10.390625 1.441406 10.136719 1.441406 8 C 1.441406 5.863281 1.449219 5.613281 1.488281 4.765625 C 1.585938 2.617188 2.597656 1.585938 4.765625 1.488281 C 5.613281 1.449219 5.863281 1.441406 8 1.441406 Z M 8 0 C 5.828125 0 5.554688 0.0078125 4.703125 0.046875 C 1.796875 0.179688 0.183594 1.792969 0.046875 4.703125 C 0.0078125 5.554688 0 5.828125 0 8 C 0 10.171875 0.0078125 10.445312 0.046875 11.296875 C 0.179688 14.203125 1.792969 15.820312 4.703125 15.953125 C 5.554688 15.992188 5.828125 16 8 16 C 10.171875 16 10.445312 15.992188 11.296875 15.953125 C 14.203125 15.820312 15.820312 14.207031 15.953125 11.296875 C 15.992188 10.445312 16 10.171875 16 8 C 16 5.828125 15.992188 5.554688 15.953125 4.703125 C 15.820312 1.800781 14.207031 0.183594 11.300781 0.046875 C 10.445312 0.0078125 10.171875 0 8 0 Z M 8 3.890625 C 5.730469 3.890625 3.890625 5.730469 3.890625 8 C 3.890625 10.269531 5.730469 12.109375 8 12.109375 C 10.269531 12.109375 12.109375 10.269531 12.109375 8 C 12.109375 5.730469 10.269531 3.890625 8 3.890625 Z M 8 10.667969 C 6.527344 10.667969 5.332031 9.472656 5.332031 8 C 5.332031 6.527344 6.527344 5.332031 8 5.332031 C 9.472656 5.332031 10.667969 6.527344 10.667969 8 C 10.667969 9.472656 9.472656 10.667969 8 10.667969 Z M 12.269531 2.769531 C 11.738281 2.769531 11.308594 3.199219 11.308594 3.730469 C 11.308594 4.261719 11.738281 4.691406 12.269531 4.691406 C 12.800781 4.691406 13.230469 4.261719 13.230469 3.730469 C 13.230469 3.199219 12.800781 2.769531 12.269531 2.769531 Z M 12.269531 2.769531 "
        />
      </g>
    </svg>
  );
};

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="16px"
    height="16px"
    viewBox="0 0 16 16"
    version="1.1"
  >
    <g id="surface1">
      <path
        style={{
          stroke: "none",
          fillRule: "nonzero",
          fill: "rgb(100%,100%,100%)",
          fillOpacity: 1,
        }}
        d="M 3.320312 2.332031 C 3.320312 3.253906 2.578125 4 1.667969 4 C 0.753906 4 0.0117188 3.253906 0.0117188 2.332031 C 0.0117188 1.414062 0.753906 0.667969 1.667969 0.667969 C 2.578125 0.667969 3.320312 1.414062 3.320312 2.332031 Z M 3.332031 5.332031 L 0 5.332031 L 0 16 L 3.332031 16 Z M 8.65625 5.332031 L 5.34375 5.332031 L 5.34375 16 L 8.65625 16 L 8.65625 10.402344 C 8.65625 7.289062 12.675781 7.03125 12.675781 10.402344 L 12.675781 16 L 16 16 L 16 9.246094 C 16 3.992188 10.050781 4.183594 8.65625 6.769531 Z M 8.65625 5.332031 "
      />
    </g>
  </svg>
);
