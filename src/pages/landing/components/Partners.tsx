import { cld } from "@/utils/cloudinary";
import { fit } from "@cloudinary/url-gen/actions/resize";
import { AdvancedImage } from "@cloudinary/react";

const NEW_LOGOs = [
  "image 27",
  "image1",
  "image 86",
  "image13",
  "image 30",
  "image5",
  "image 29",
  "oorjus6ifo6ixhd7drdn 1",
  "image10",
  "image17",
  "image 32",
  "image8",
  "image19",
  "image9",
  "image 33",
  "image2",
  "image3",
  "image14",
  "image15",
  "image11",
  "image 34",
  "image7",
  "image18",
  "image20",
  "kifhqp7cbrlhxkrtjmlh 1",
  "image 87",
  "image4",
  "image6",
];
const CompanyPartners = () => {
  return (
    <>
      {/* Clients */}
      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        {/* Title */}
        <div className="w-2/3 sm:w-1/2 lg:w-1/3 mx-auto text-center mb-6">
          <h2 className="text-gray-600 dark:text-gray-400">
            Trusted by Public, Private, and Nonprofit Organizations
          </h2>
        </div>
        {/* End Title */}
        <div className="flex justify-center gap-x-6 sm:gap-x-12 lg:gap-x-24 flex-wrap gap-y-10 ">
          {NEW_LOGOs.map((image, index) => (
            <AdvancedImage
              cldImg={cld
                .image(image)
                .format("webp")
                .resize(fit().width(200).height(200))}
              className={`max-w-[8rem] max-h-[4rem] object-contain  dark:hover:filter-none hover:filter-none overflow-hidden transition-all sepia-[10%]  contrast-50 brightness-200 saturate-0  drop-shadow`}
              key={image}
              alt={`Company Logo ${index}`}
            />
          ))}
        </div>
      </div>
      {/* End Clients */}
    </>
  );
};

export default CompanyPartners;
