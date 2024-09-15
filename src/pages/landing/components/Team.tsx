import { contentfulClient, getContentfulImageUrl } from "@/utils/contentful";
import { TEAM_CONTENT_TYPE_ID, TeamFields, TeamSkeleton } from "../types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { cn } from "@/utils/cn";
import { EmailIcon, LinkedInIcon } from "@/components/Icons";
import { toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";

const fetchTeam = async () => {
  return contentfulClient.getEntries<TeamSkeleton>({
    content_type: TEAM_CONTENT_TYPE_ID,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    order: "fields.order",
    "fields.order[lte]": 5,
  });
};

export function TeamMember(props: { member: TeamFields }) {
  const [hovered, setHovered] = useState(false);
  const toggleHover = () => setHovered((state) => !state);
  const copy = () => {
    navigator.clipboard.writeText(props.member.email as string);
    toast("Email copied to clipboard!", {
      position: "bottom-center",
      autoClose: 1000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: false,
      progress: undefined,
      theme: "dark",
      transition: Slide,
      className: "bg-slate-900",
      style: {
        backgroundColor: "#1F2937",
        borderRadius: "99px",
      },
      closeButton: false,
    });
  };
  return (
    <div
      className="relative group text-center px-1 py-3 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg overflow-hidden transition-all"
      onMouseEnter={toggleHover}
      onMouseLeave={toggleHover}
    >
      <div
        className={cn(
          "absolute top-0 left-0 w-full transition-all h-full p-2 flex flex-col justify-center gap-4 items-center z-30",
          hovered
            ? "opacity-100 backdrop-blur-lg backdrop-brightness-75"
            : "opacity-0"
        )}
      >
        <div>
          <div className="text-base font-bold text-white">Contacts</div>
          <div className="text-sm font-medium text-white">
            Click on Email to copy to clipboard
          </div>
        </div>
        <div
          className="text-xs pr-2 flex cursor-pointer active:scale-105 transition-transform  w-[95%]  flex-row gap-1 items-center justify-start text-left bg-slate-950 rounded-3xl"
          onClick={copy}
        >
          <span className="p-2 w-fit rounded-full bg-white inline-flex justify-between">
            <EmailIcon className="text-white" />
          </span>
          <div className="break-words text-white line-clamp-1 text-ellipsis">
            {props.member.name.split(" ").join("-").toLowerCase()}
          </div>
        </div>
        <a
          className="text-xs w-[95%] pr-2 flex flex-row gap-1 items-center justify-start text-left bg-slate-950 rounded-3xl"
          href={props.member.linkedin}
          target="_blank"
        >
          <span className="p-2 w-fit rounded-full bg-white inline-flex items-center justify-center">
            <LinkedInIcon color="#000000" />
          </span>
          <span className="break-words text-white line-clamp-1 text-ellipsis">
            {props.member.name.split(" ").join("-").toLowerCase()}
          </span>
        </a>
      </div>
      <img
        src={getContentfulImageUrl(
          props.member.picture.fields.file?.url as string,
          "webp",
          200,
          200
        )}
        alt={props.member.name}
        className="object-cover rounded-full overflow-hidden w-24 h-24 mx-auto"
      />
      <div className="mt-2 sm:mt-4">
        <h3 className="font-medium text-gray-800 dark:text-gray-200">
          {props.member.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {props.member.position}
        </p>
      </div>
    </div>
  );
}

const Team = () => {
  const { data, error } = useQuery({
    queryKey: ["team"],
    queryFn: fetchTeam,
  });

  return (
    <>
      {/* Team */}

      <div className="relative max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        {/* Title */}
        <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
          <h2 className="text-2xl font-bold md:text-4xl md:leading-tight dark:text-white">
            Our team
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Hover to see contact info
          </p>
        </div>
        {/* End Title */}
        {/* Grid */}
        {error && (
          <div
            className="bg-red-500 text-sm text-white rounded-lg p-4 col-span-2"
            role="alert"
          >
            <span className="font-bold">Error</span> We're sorry, an internal
            error has occured
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
          {data &&
            data.items.map((item) => (
              <TeamMember key={item.sys.id} member={item.fields} /> // Added key here
            ))}
          {data && (
            <Link
              to="/units"
              className="relative group text-center p-2 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg transition-all justify-center items-center flex flex-col"
            >
              <div className="rounded-full overflow-hidden w-16 h-16 mx-auto text-slate-100 bg-slate-800 flex items-center justify-center">
                <ArrowIcon />
              </div>
              <div className="mt-2 sm:mt-4 dark:text-slate-100">
                See the whole IEEE INSAT team
              </div>
            </Link>
          )}
        </div>{" "}
        {/* End Grid */}
      </div>
      {/* End Team */}
    </>
  );
};
export default Team;


const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
    />
  </svg>
);
