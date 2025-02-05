import { Link, NavLink, matchPath, useMatches } from "react-router-dom";
import MainLogo from "../assets/LOGO.png";
import { routes } from "@/routes";
import { cn } from "@/utils/cn";
import { Fragment, JSX } from "react/jsx-runtime";
import { DarkModeSwitch } from "./darkModeSwitch";

export const Logo = () => {
  return (
    <img
      src={MainLogo}
      alt={"ieee insat sb logo"}
      className={
        "object-contain max-h-10 md:max-h-16 md:py-2 dark:brightness-0 dark:invert"
      }
    />
  );
};

function NavItem({
  href,
  text,
}: {
  href: string;
  text: string;
  className?: string;
}) {
  return (
    <NavLink
      className={(p) =>
        `
        ${
          p.isActive
            ? "font-semibold text-blue-600 dark:text-blue-500"
            : "font-medium text-gray-500 hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-500"
        }`
      }
      to={href}
    >
      {text}
    </NavLink>
  );
}

const Header = () => {
  const Routes = (
    <div className="flex flex-col gap-y-4 gap-x-0 mt-5 md:flex-row md:items-center md:justify-end md:gap-y-0 md:gap-x-7 md:mt-0 md:ps-7">
      {Array.from(
        routes[0].children
          ?.filter(
            (route) =>
              route.id &&
              route.id.charCodeAt(0) > 64 &&
              route.id.charCodeAt(0) < 91
          )
          .map((route, index) => ({
            ...route,
            node: route.group ? (
              <NavLink
                key={route.path ?? ""}
                to={route.path ?? "./"}
                className={(p) =>
                  cn(
                    "flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300",
                    p.isActive
                      ? "font-semibold text-blue-600 dark:text-blue-500"
                      : "font-medium text-gray-500 hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-500"
                  )
                }
              >
                <p>{route.id ?? ""}</p>
              </NavLink>
            ) : (
              <NavItem
                href={route.path ?? "./"}
                text={route.id ?? ""}
                key={`${route.path}+${index}`}
              />
            ),
          }))
          .reduce((acc, route, index) => {
            if (!route.group) {
              acc.set(`__${index}`, [
                { node: route.node, key: route.path ?? "" },
              ]);
              return acc;
            }
            if (!acc.has(route.group))
              acc.set(route.group, [
                { node: route.node, key: route.path ?? "" },
              ]);
            else
              acc
                .get(route.group)
                ?.push({ node: route.node, key: route.path ?? "" });
            return acc;
          }, new Map<string, { node: JSX.Element; key: string }[]>())
          .entries() ?? []
      ).map(([key, value]) => {
        if (key.startsWith("__")) return value.map((v) => v.node);
        return (
          <div className="hs-dropdown relative inline-flex" key={key}>
            <DropdownButton name={key} keys={value.map((v) => v.key)} />
            <div
              className="hs-dropdown-menu z-50 transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-60 bg-white shadow-md rounded-lg p-2 mt-2 dark:bg-gray-800 dark:border dark:border-gray-700 dark:divide-gray-700 after:h-4 after:absolute after:-bottom-4 after:start-0 after:w-full before:h-4 before:absolute before:-top-4 before:start-0 before:w-full"
              aria-labelledby="hs-dropdown-default"
            >
              <div className="flex flex-col">
                {value.map((item) => (
                  <Fragment key={item.key}>{item.node}</Fragment>
                ))}
              </div>
            </div>
          </div>
        );
      })}
      <IEEEButton />
      <DarkModeSwitch />
    </div>
  );
  return (
    <header className="flex self-start flex-wrap justify-center h-fit md:flex-nowrap z-50 w-full text-sm sticky top-0 mb-3 drop-shadow-lg">
      <nav
        className="mt-6 relative max-w-[85rem] w-11/12 bg-white border border-gray-300 rounded-[36px] mx-2 py-3 px-4 flex items-center justify-between md:py-0 md:px-6 lg:px-8 xl:mx-auto dark:bg-gray-800 dark:border-gray-700"
        aria-label="Global"
      >
        <Link to={"/"} className="flex items-center justify-between">
          <Logo />
        </Link>
        <div className="hs-dropdown relative inline-flex md:hidden">
          <MobileMenuButton />
          <div
            className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-40 bg-white shadow-md rounded-xl p-4 mt-10 dark:bg-gray-800 dark:border dark:border-gray-700 dark:divide-gray-700 after:h-4 after:absolute after:-bottom-4 after:start-0 after:w-full before:h-4 before:absolute before:-top-4 before:start-0 before:w-full"
            aria-labelledby="hs-dropdown-default"
          >
            {Routes}
          </div>
        </div>
        <div className="max-md:hidden">{Routes}</div>
      </nav>
    </header>
  );
};

export default Header;

// Link to the join form page
const IEEEButton = () => (
  <a
    href="#/join-us"
    className=" bg-gray-800 no-underline group cursor-pointer relative shadow-2xl shadow-blue-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block"
  >
    <span className="absolute inset-0 overflow-hidden rounded-full">
      <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </span>
    <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 ">
      <span>Join IEEE</span>
      <svg
        fill="none"
        height="16"
        viewBox="0 0 24 24"
        width="16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.75 8.75L14.25 12L10.75 15.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </div>
    <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
  </a>
);

// Link to the IEEE Website
// const IEEEButton = () => (
//   <a
//     href="https://ieee.org/join"
//     className=" bg-gray-800 no-underline group cursor-pointer relative shadow-2xl shadow-blue-900 rounded-full p-px text-xs font-semibold leading-6  text-white inline-block"
//   >
//     <span className="absolute inset-0 overflow-hidden rounded-full">
//       <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
//     </span>
//     <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 ">
//       <span>Join IEEE</span>
//       <svg
//         fill="none"
//         height="16"
//         viewBox="0 0 24 24"
//         width="16"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           d="M10.75 8.75L14.25 12L10.75 15.25"
//           stroke="currentColor"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth="1.5"
//         />
//       </svg>
//     </div>
//     <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
//   </a>
// );

function MobileMenuButton() {
  return (
    <button
      id="hs-dropdown-default"
      type="button"
      className=" hs-dropdown-toggle w-8 h-8 flex justify-center items-center text-sm font-semibold rounded-full border border-gray-200 text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
    >
      <svg
        className="hs-collapse-open:hidden flex-shrink-0 w-4 h-4"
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
        <line x1={3} x2={21} y1={6} y2={6} />
        <line x1={3} x2={21} y1={12} y2={12} />
        <line x1={3} x2={21} y1={18} y2={18} />
      </svg>
      <svg
        className="hs-collapse-open:block hidden flex-shrink-0 w-4 h-4"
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
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  );
}

const DropdownButton = ({ name, keys }: { name: string; keys: string[] }) => {
  const matches = useMatches();
  const theMatch = matches[matches.length - 1];
  const isActive = keys.some(
    (key) =>
      matchPath(
        {
          path: key,
          end: false,
          caseSensitive: false,
        },
        theMatch?.pathname ?? ""
      ) !== null
  );

  return (
    <button
      id="hs-dropdown-default"
      type="button"
      className={`hs-dropdown-toggle inline-flex items-center font-medium ${
        isActive
          ? "font-semibold text-blue-600 dark:text-blue-500"
          : "font-medium text-gray-500 hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-500"
      }`}
    >
      {name}
      <svg
        className="ms-2 flex-shrink-0 size-4"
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
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
};
