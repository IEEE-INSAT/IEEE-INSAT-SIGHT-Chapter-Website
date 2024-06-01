import { ContentPageLayout } from "@/components/layout/contentPageLayout";
import { ToolsPage } from "./page";
import { Outlet } from "react-router-dom";

export const toolsRoute = {
  id: "Tools",
  path: "tools",
  element: (
    <ContentPageLayout
      title="Tools"
      description="Internal tools to help the work of our members"
    >
      <Outlet />
    </ContentPageLayout>
  ),
  children: [
    {
      index: true,
      id: "Index",
      element: <ToolsPage />,
    },
    {
      id: "Email",
      path: "email",
      lazy: () => import("./email/email"),
    },
  ],
};
