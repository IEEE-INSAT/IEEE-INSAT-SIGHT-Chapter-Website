import { PropsWithChildren } from "react";

export const GmailClone = (props: PropsWithChildren) => (
  <div
    id="EmailView"
    className="bg-gray-50 h-[80vh] w-full overflow-hidden flex flex-col rounded-lg"
  >
    <div id="TopMenu" className="flex items-center p-2 h-fit">
      <div className="logo-section flex justify-start items-center px-3.5">
        <div id="IconComponent" className="-ml-2 mr-2">
          <div
            className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-200"
            data-tooltip-target="tooltip-no-arrow-menu"
            data-tooltip-placement="bottom"
          >
            <span
              aria-hidden="true"
              className="material-design-icon menu-icon"
              role="img"
            >
              <svg
                fill="#636363"
                className="material-design-icon__svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
              >
                <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z">
                  {/*v-if*/}
                </path>
              </svg>
            </span>
          </div>
          <div
            id="tooltip-no-arrow-menu"
            role="tooltip"
            className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
          >
            Main menu
          </div>
        </div>
        <img
          width={107}
          src="data:image/png;base64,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"
          alt=""
        />
      </div>
      <div className="flex w-full justify-between">
        <div className="input-width max-md:hidden w-full bg-gray-200 flex items-center p-1 px-2 rounded-lg">
          <div id="IconComponent">
            <div
              className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-300"
              data-tooltip-target="tooltip-no-arrow-magnify"
              data-tooltip-placement="bottom"
            >
              <span
                aria-hidden="true"
                className="material-design-icon magnify-icon"
                role="img"
              >
                <svg
                  fill="#636363"
                  className="material-design-icon__svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z">
                    {/*v-if*/}
                  </path>
                </svg>
              </span>
            </div>
            <div
              id="tooltip-no-arrow-magnify"
              role="tooltip"
              className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
            >
              Search
            </div>
          </div>
          <input
            placeholder="Search mail"
            className="w-full  h-10 bg-gray-200 border-transparent border-none focus:ring-0 outline-none placeholder-gray-900"
            type="text"
          />
          <div id="IconComponent">
            <div
              className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-300"
              data-tooltip-target="tooltip-no-arrow-tune"
              data-tooltip-placement="bottom"
            >
              <span
                aria-hidden="true"
                className="material-design-icon tune-icon"
                role="img"
              >
                <svg
                  fill="#636363"
                  className="material-design-icon__svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path d="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z">
                    {/*v-if*/}
                  </path>
                </svg>
              </span>
            </div>
            <div
              id="tooltip-no-arrow-tune"
              role="tooltip"
              className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
            >
              Show search options
            </div>
          </div>
        </div>
        <div className="flex w-32 justify-between items-center ml-6">
          <div id="IconComponent">
            <div
              className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-200"
              data-tooltip-target="tooltip-no-arrow-cog"
              data-tooltip-placement="bottom"
            >
              <span
                aria-hidden="true"
                className="material-design-icon cog-outline-icon"
                role="img"
              >
                <svg
                  fill="#636363"
                  className="material-design-icon__svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path d="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z">
                    {/*v-if*/}
                  </path>
                </svg>
              </span>
            </div>
            <div
              id="tooltip-no-arrow-cog"
              role="tooltip"
              className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
            >
              Settings
            </div>
          </div>
          <div id="IconComponent">
            <div
              className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-200"
              data-tooltip-target="tooltip-no-arrow-apps"
              data-tooltip-placement="bottom"
            >
              <span
                aria-hidden="true"
                className="material-design-icon apps-icon"
                role="img"
              >
                <svg
                  fill="#636363"
                  className="material-design-icon__svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                >
                  <path d="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z">
                    {/*v-if*/}
                  </path>
                </svg>
              </span>
            </div>
            <div
              id="tooltip-no-arrow-apps"
              role="tooltip"
              className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
            >
              Google apps
            </div>
          </div>
          <div id="UserComponent">
            <img
              data-tooltip-target="tooltip-no-arrow-user"
              data-tooltip-placement="bottom"
              className="rounded-full w-8 cursor-pointer"
              src=""
            />
            <div
              id="tooltip-no-arrow-user"
              role="tooltip"
              className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
            >
              <div>Google Accout</div>
              <div className="text-gray-300"> </div>
              <div className="text-gray-300" />
            </div>
            <div
              className="absolute z-10 w-80 right-2 bg-white top-14 rounded-lg custom-shadow"
              style={{ display: "none" }}
            >
              <div className="w-full flex justify-center">
                <img className="rounded-full w-20 mt-4" src="" />
              </div>
              <div className="text-gray-700 w-full flex justify-center mt-2 text-lg">
                {" "}
              </div>
              <div className="text-gray-700 w-full flex justify-center text-sm pb-4 border-b" />
              <div className="flex justify-center my-5">
                <button className="bg-transparent text-xs hover:bg-gray-100 text-gray-600 font-semibold py-2 px-4 border border-gray-300 rounded">
                  {" "}
                  Sign out of Gmail{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="flex w-full h-full overflow-hidden">
      <div id="SideMenu" className="w-[300px]">
        <div className="flex items-center justify-center bg-sky-200 w-36 h-8 mt-2 rounded-2xl ml-2 p-7 cursor-pointer">
          <span
            className="mr-4 material-design-icon pencil-outline-icon"
            aria-hidden="true"
            role="img"
          >
            <svg
              fill="currentColor"
              className="material-design-icon__svg"
              width={25}
              height={25}
              viewBox="0 0 24 24"
            >
              <path d="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z"></path>
            </svg>
          </span>
          <span className="text-sm">Compose</span>
        </div>
        <div className="my-5" />
        <a
          aria-current="page"
          href="/email"
          className="router-link-active router-link-exact-active"
        >
          <div className="flex side-menu-item justify-between px-6 py-1.5 bg-blue-100 rounded-r-full">
            <div className="flex items-center">
              <span
                aria-hidden="true"
                className="material-design-icon inbox-icon"
                role="img"
              >
                <svg
                  fill="currentColor"
                  className="material-design-icon__svg"
                  width={17}
                  height={17}
                  viewBox="0 0 24 24"
                >
                  <path d="M19,15H15A3,3 0 0,1 12,18A3,3 0 0,1 9,15H5V5H19M19,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z">
                    {/*v-if*/}
                  </path>
                </svg>
              </span>
              <div className="text-sm pl-4 font-semibold">Inbox</div>
            </div>
            <div className="text-xs font-semibold">0</div>
          </div>
        </a>
        <div className="flex side-menu-item justify-between px-6 py-1.5">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="material-design-icon star-outline-icon"
              role="img"
            >
              <svg
                fill="currentColor"
                className="material-design-icon__svg"
                width={17}
                height={17}
                viewBox="0 0 24 24"
              >
                <path d="M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z">
                  {/*v-if*/}
                </path>
              </svg>
            </span>
            <div className="text-sm pl-4">Starred</div>
          </div>
        </div>
        <div className="flex side-menu-item justify-between px-6 py-1.5">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="material-design-icon clock-outline-icon"
              role="img"
            >
              <svg
                fill="currentColor"
                className="material-design-icon__svg"
                width={17}
                height={17}
                viewBox="0 0 24 24"
              >
                <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z">
                  {/*v-if*/}
                </path>
              </svg>
            </span>
            <div className="text-sm pl-4">Snoozed</div>
          </div>
        </div>
        <div className="flex side-menu-item justify-between px-6 py-1.5">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="material-design-icon send-outline-icon"
              role="img"
            >
              <svg
                fill="currentColor"
                className="material-design-icon__svg"
                width={17}
                height={17}
                viewBox="0 0 24 24"
              >
                <path d="M4 6.03L11.5 9.25L4 8.25L4 6.03M11.5 14.75L4 17.97V15.75L11.5 14.75M2 3L2 10L17 12L2 14L2 21L23 12L2 3Z">
                  {/*v-if*/}
                </path>
              </svg>
            </span>
            <div className="text-sm pl-4">Sent</div>
          </div>
        </div>
        <div className="flex side-menu-item justify-between px-6 py-1.5">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="material-design-icon file-outline-icon"
              role="img"
            >
              <svg
                fill="currentColor"
                className="material-design-icon__svg"
                width={17}
                height={17}
                viewBox="0 0 24 24"
              >
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z">
                  {/*v-if*/}
                </path>
              </svg>
            </span>
            <div className="text-sm pl-4">Drafts</div>
          </div>
        </div>
      </div>
      {/* this is where the page changes */}
      <div
        id="HomeView"
        className="w-full bg-white ml-2 rounded-t-xl  shadow-sm h-full overflow-hidden flex flex-col"
      >
        <div className="border-b">
          <div className="flex items-center justify-between px-4 my-3">
            <div id="IconComponent" className="-m-2 -ml-2.5">
              <div
                className="flex items-center justify-center rounded-full cursor-pointer w-10 h-10 hover:bg-gray-100"
                data-tooltip-target="tooltip-no-arrow-trash"
                data-tooltip-placement="bottom"
              >
                <span
                  aria-hidden="true"
                  className="material-design-icon trash-can-outline-icon"
                  role="img"
                >
                  <svg
                    fill="#636363"
                    className="material-design-icon__svg"
                    width={19}
                    height={19}
                    viewBox="0 0 24 24"
                  >
                    <path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z">
                      {/*v-if*/}
                    </path>
                  </svg>
                </span>
              </div>
              <div
                id="tooltip-no-arrow-trash"
                role="tooltip"
                className="inline-block absolute invisible text-xs z-10 py-1 px-2 font-medium text-white rounded-sm shadow-sm opacity-0 tooltip dark:bg-gray-600 delay-150"
              >
                Delete selected
              </div>
            </div>
            <div className="text-xs text-gray-500">1-50 of 153</div>
          </div>
        </div>
        <div className=" h-full">{props.children}</div>
      </div>
      {/* this is where the page changes */}

      <div className="m-4">
        <div className="w-6 h-6 flex justify-center mb-7">
          <span
            aria-hidden="true"
            className="material-design-icon plus-icon"
            role="img"
          >
            <svg
              fill="currentColor"
              className="material-design-icon__svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
            >
              <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z">
                {/*v-if*/}
              </path>
            </svg>
          </span>
        </div>
      </div>
    </div>
  </div>
);
