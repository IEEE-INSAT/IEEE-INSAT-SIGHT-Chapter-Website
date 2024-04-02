import { createClient } from "contentful";

const contentfulClient = createClient({
  space: "u10jc6ogsrlh",
  accessToken: "hYEbiEjz0iPGCITl5I9W8EDBPmazRrTiQrauYvSwOxI",
});

function getContentfulImageUrl(
  url: string,
  format?: "webp" | "jpg" | "png",
  width?: number,
  height?: number,
  fit?: "pad" | "fill" | "crop" | "thumb"
) {
  const formatQuery = format ? `fm=${format}` : "";
  const widthQuery = width ? `w=${width}` : "";
  const heightQuery = height ? `h=${height}` : "";
  const fitQuery = fit ? `fit=${fit}` : "";
  const queries = [formatQuery, widthQuery, heightQuery, fitQuery].filter(
    (query) => query
  );
  return `${url}?${queries.join("&")}`;
}

export { contentfulClient, getContentfulImageUrl };
