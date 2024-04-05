import { contentfulClient } from "@/utils/contentful";
import { useQuery } from "@tanstack/react-query";
import { OTHER_AWARDS_CONTENT_TYPE_ID, OtherAwardsSkeleton } from "../types";

const fetchOtherAwards = async () => {
  const otherAwards = await contentfulClient.getEntries<OtherAwardsSkeleton>({
    content_type: OTHER_AWARDS_CONTENT_TYPE_ID,
  });
  if (otherAwards.items.length === 0) {
    return [];
  }
  return otherAwards.items[0].fields.list;
};

export const OtherAwards = () => {
  const { isLoading, error, data } = useQuery({
    queryKey: ["otherAwards"],
    queryFn: fetchOtherAwards,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  if (!data || data.length === 0) {
    return null;
  }
  return (
    <>
      <hr className="my-16 w-4/6 mx-auto border-slate-400" />
      <div className="mt-8 gap-6 flex flex-col items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
            Other Awards
          </h2>
        </div>
        <div className="p-1.5 min-w-fit inline-block align-middle mx-auto">
          <div className="overflow-hidden border dark:border-gray-700 rounded-md">
            <table className="min-w-fit divide-y divide-gray-200 dark:divide-gray-700">
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {data.map((award) => (
                  <tr key={award}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                      {award}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};
