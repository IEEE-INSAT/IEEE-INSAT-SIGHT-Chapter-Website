import { ContentPageLayout } from "@/components/layout/contentPageLayout";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const PartnershipsPage = () => {
  return (
    <ContentPageLayout
      title="Partner With Us"
      description="Find below our partnership proposal"
    >
      <iframe
        src="https://drive.google.com/file/d/1ELUmbO1gq-xeb0354T8BU87N39QsQfO8/preview#view=Fith"
        className={
          "rounded-2xl shadow-xl mx-auto w-[100%] aspect-video max-w-[70rem]"
        }
        allow="autoplay"
        allowFullScreen={true}
        width={"1000px"}
        title={"IEEE INSAT Student Branch Location"}
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </ContentPageLayout>
  );
};

export { PartnershipsPage as Component };

export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
