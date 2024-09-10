import { contentfulClient, getContentfulImageUrl } from "@/utils/contentful";
import {
  TESTIMONIALS_CONTENT_TYPE_ID,
  TestimonialsFields,
  TestimonialsSkeleton,
} from "../../stories/types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const fetchTestimonials = async ({ pageParam }: { pageParam: number }) => {
  const limit = 10;
  const skip = (pageParam - 1) * limit;
  return contentfulClient.getEntries<TestimonialsSkeleton>({
    content_type: TESTIMONIALS_CONTENT_TYPE_ID,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    order: "-sys.createdAt",
    limit: limit,
    skip: skip,
  });
};

export const Testimonials = () => {
  const { data, error, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.total <= 0 ? undefined : pages.length + 1,
  });
  const { ref } = useIntersectionObserver({
    onChange: (isIntersecting) => {
      if (isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    threshold: 1,
  });
  return (
    <div className="relative max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      {/* Title */}

      <div className="max-w-2xl w-3/4 lg:w-1/2 mb-6 sm:mb-10 md:mb-16">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-semibold">
          Stories and Testimonials from our Members
        </h2>
      </div>
      {/* End Title */}
      {/* Grid */}
      {error && (
        <div
          className="bg-red-500 text-sm text-white rounded-lg p-4 w-full my-3"
          role="alert"
        >
          <span className="font-bold">Error</span> We're sorry, an internal
          error has occured
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card */}
        {data &&
          !error &&
          data?.pages.map((page) =>
            page.items.map((item, index) => (
              <div className="flex h-auto relative" key={index}>
                <div className="absolute -z-10 inset-0 left-1/2 -translate-x-1/2 h-full w-[110%] bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-[0.80] bg-red-500 rounded-full blur-xl" />

                <div className="flex flex-col bg-white rounded-xl dark:bg-slate-800   ">
                  <div className="flex-auto p-4 md:p-6">
                    <p className="text-base italic md:text-lg text-gray-800 dark:text-gray-200">
                      {item.fields.quote}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-100 rounded-b-xl md:px-7 dark:bg-slate-700">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        {
                          <img
                            className="size-8 rounded-full sm:h-[2.875rem] sm:w-[2.875rem]"
                            src={getContentfulImageUrl(
                              (item.fields as TestimonialsFields).photo.fields
                                .file?.url as string,
                              "webp",
                              100,
                              100
                            )}
                          />
                        }
                      </div>
                      <div className="grow ms-3">
                        <p className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-200">
                          {item.fields.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {item.fields.position}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        <div ref={ref} className="h-1 w-0" />
      </div>
      {/* End Grid */}
      {/* Grid */}
    </div>
  );
};
