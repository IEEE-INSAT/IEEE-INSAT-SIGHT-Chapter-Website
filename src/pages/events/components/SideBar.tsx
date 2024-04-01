import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../page";
import { Link, useParams } from "react-router-dom";
import { AdvancedImage } from "@cloudinary/react";
import { cld } from "@/utils/cloudinary";
import { fit } from "@cloudinary/url-gen/actions/resize";

export const SideBar = () => {
  const { id } = useParams();
  const { error, isLoading, data } = useQuery({
    queryFn: fetchEvents,
    queryKey: ["events"],
  });
  return (
    <>
      <div className="flex items-center gap-x-3 border-b border-gray-200 pb-8 mb-8 dark:border-gray-700">
        <div className="grow block">
          <h5 className=" text-sm font-semibold text-gray-800  dark:text-gray-200">
            Our Other Events
          </h5>
          <p className="text-sm text-gray-500">Every one of them is a story</p>
        </div>
      </div>
      {/* End Avatar Media */}
      <div className="space-y-6">
        {data?.items
          .filter((event) => event.sys.id !== id)
          .map((event) => (
            <Link
              className="group flex items-center gap-x-6"
              to={`/events/${event.sys.id}`}
            >
              <div className="grow">
                <span className="font-bold text-gray-800 group-hover:text-blue-600 dark:text-gray-200 dark:group-hover:text-blue-500">
                  {event.fields.title}
                </span>
                <div className="inline-flex items-center gap-x-1.5 text-sm text-gray-600 decoration-2 hover:underline dark:text-blue-400 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">
                  Click to learn More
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
                      d="m8.25 4.5 7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex-shrink-0 relative rounded-lg overflow-hidden w-[6rem] aspect-[1/1.41]">
                <AdvancedImage
                  cldImg={cld
                    .image(event.fields.coverImageId)
                    .format("webp")
                    .resize(fit().width(300).height(400))}
                  alt={event.fields.title}
                  className="size-full absolute top-0 start-0 object-cover rounded-lg"
                />
              </div>
            </Link>
          ))}
      </div>
    </>
  );
};
