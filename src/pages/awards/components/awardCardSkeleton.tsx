export const AwardCardSkeleton = () => (
  <div className="group block rounded-xl h-fit">
    <div className="aspect-w-16 aspect-h-9">
      <div className="w-full aspect-[1.4/1] object-cover rounded-xl bg-slate-100 dark:bg-slate-600 " />
      <ul className="mt-5 space-y-3 animate-pulse">
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
        <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
      </ul>
    </div>
  </div>
);
