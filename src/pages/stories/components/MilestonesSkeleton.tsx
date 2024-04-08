export const StickyScrollSkeleton = () => (
  <div className="h-fit w-full overflow-y-clip flex items-center justify-center space-x-10 rounded-md px-10">
    <div className="max-w-2xl w-full">
      <ul className="mt-4 space-y-3 animate-pulse">
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      </ul>
    </div>

    <div
      className={
        "hidden lg:block h-64 w-[30rem] rounded-md sticky top-[calc(50%-7.5rem)] overflow-hidden bg-slate-600"
      }
    ></div>
  </div>
);
