import { Link } from "react-router-dom";
import { EventFields } from "../types";
import { PropsWithChildren } from "react";
import { getContentfulImageUrl } from "@/utils/contentful";

export const EventHeader = (props: { event: EventFields }) => {
  return (
    <>
      <div className="absolute w-full min-h-[50vh] top-0 left-0 -z-20 brightness-[30%]">
        <style>
          {`.bg{
          -webkit-mask-image:-webkit-gradient(linear, left top, left bottom,
          from(rgba(0,0,0,1)), to(rgba(0,0,0,0)))}`}
        </style>

        <img
          src={getContentfulImageUrl(
            props.event.backgroundImage.fields.file?.url as string,
            "webp"
          )}
          alt={props.event.backgroundImage.fields.title as string}
          className="bg h-[60vh] object-cover w-full opacity-55 dark:opacity-100"
        />
      </div>
      <div className="w-full py-8 lg:pe-8 space-y-5 lg:space-y-8 mb-8 max-md:text-center">
        <BackButton />
        <div className="flex flex-col items-center md:flex-row gap-5">
          <img
            src={getContentfulImageUrl(
              props.event.logo.fields.file?.url as string,
              "webp",
              600,
              600
            )}
            alt={props.event.logo.fields.title as string}
            className="aspect-square w-48 object-cover"
          />
          <div className="space-y-3 w-full">
            <div className="space-y-1">
              <p className="font-medium dark:text-slate-400 max-md:text-center">
                {props.event.chapter} presents
              </p>
              <h1 className="text-3xl max-md:text-center font-bold lg:text-5xl dark:text-white">
                {props.event.title}
              </h1>
            </div>
            <p className="dark:text-slate-400 max-md:text-center font-normal text-xl">
              {props.event.subtitle}
            </p>
            <div className="flex items-center justify-between gap-x-1">
              <div className="space-x-2">
                {props.event.tags.map((tag) => (
                  <p
                    key={tag}
                    className="m-0.5 inline-flex items-center gap-1.5 py-2 px-3 rounded-full text-sm bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
                  >
                    {tag}
                  </p>
                ))}
              </div>
              <div className="flex flex-row">
                <IconWrapper url={props.event.website}>
                  <WebsiteIcon />
                </IconWrapper>
                <IconWrapper url={props.event.facebookLink}>
                  <FacebookIcon />
                </IconWrapper>
                <IconWrapper url={props.event.instagram}>
                  <InstagramIcon />
                </IconWrapper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const BackButton = () => (
  <Link
    className="max-md:text-center  gap-x-1.5 text-sm text-gray-900  decoration-2 hover:underline dark:text-blue-400 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
    to="../"
  >
    <svg
      className="inline"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
    Back to Events
  </Link>
);

export const IconWrapper = (props: PropsWithChildren<{ url: string }>) => (
  <a
    href={props.url}
    className="m-1 inline-flex justify-center items-center p-2 rounded-full  bg-gray-100  hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
  >
    {props.children}
  </a>
);

export const WebsiteIcon = () => (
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
      d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
    />
  </svg>
);

export const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    fill="currentColor"
    height="800px"
    width="800px"
    version="1.1"
    id="Layer_1"
    viewBox="0 0 310 310"
    xmlSpace="preserve"
    className="w-6 h-6"
  >
    <g id="XMLID_834_">
      <path
        id="XMLID_835_"
        d="M81.703,165.106h33.981V305c0,2.762,2.238,5,5,5h57.616c2.762,0,5-2.238,5-5V165.765h39.064   c2.54,0,4.677-1.906,4.967-4.429l5.933-51.502c0.163-1.417-0.286-2.836-1.234-3.899c-0.949-1.064-2.307-1.673-3.732-1.673h-44.996   V71.978c0-9.732,5.24-14.667,15.576-14.667c1.473,0,29.42,0,29.42,0c2.762,0,5-2.239,5-5V5.037c0-2.762-2.238-5-5-5h-40.545   C187.467,0.023,186.832,0,185.896,0c-7.035,0-31.488,1.381-50.804,19.151c-21.402,19.692-18.427,43.27-17.716,47.358v37.752H81.703   c-2.762,0-5,2.238-5,5v50.844C76.703,162.867,78.941,165.106,81.703,165.106z"
      />
    </g>
  </svg>
);

export const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="800px"
    height="800px"
    viewBox="0 0 24 24"
    fill="none"
    className="w-6 h-6"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
      fill="currentColor"
    />
    <path
      d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z"
      fill="currentColor"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z"
      fill="currentColor"
    />
  </svg>
);
