export const EventCardSkeleton = () => {
  return (
    <div className="group flex items-center rounded-xl bg-slate-800 bg-opacity-65 backdrop-blur-sm drop-shadow-xl">
      <div className="flex-shrink-0 relative rounded-xl overflow-hidden animate-pulse drop-shadow-xl h-[200px] sm:h-[300px] aspect-[1/1.4] scale-105 bg-slate-700"></div>
      <div className="grow">
        <div className="p-4 flex flex-col h-full sm:p-6">
          <div className="mb-3 flex gap-2">
            {[1, 2].map((tag) => (
              <p
                key={tag}
                className=" rounded-md text-xs font-medium bg-gray-800"
              ></p>
            ))}
          </div>
          <ul className="mt-5 space-y-3 animate-pulse">
            <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
            <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
            <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
            <li className="w-full h-4 bg-gray-200 rounded-full dark:bg-gray-700"></li>
          </ul>
        </div>
      </div>
    </div>
  );
};
