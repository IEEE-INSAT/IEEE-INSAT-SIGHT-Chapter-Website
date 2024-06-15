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
      <ToolsPage />
      <Outlet />
    </ContentPageLayout>
  ),
  children: [
    {
      id: "Email",
      path: "email",
      lazy: () => import("./email/email"),
    },
  ],
};
