export const ActivityCardSkeleton = () => (
  <div className="group flex flex-col h-full border bg-slate-100 dark:bg-slate-900 border-gray-200 hover:border-transparent hover:shadow-lg transition-all duration-300 rounded-xl p-5 dark:border-gray-700 dark:hover:border-transparent dark:hover:shadow-black/[.4] dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">
    <div className="aspect-[16/11] rounded-xl overflow-hidden w-full bg-slate-50 dark:bg-slate-800"></div>
    <ul className="my-5 space-y-3 animate-pulse">
      <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
    </ul>
    <div className="mt-auto flex items-center gap-x-3">
      <div className="size-8 rounded-full bg-slate-700" />
      <ul className="mt-5 space-y-3 animate-pulse">
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      </ul>
    </div>
  </div>
);
