import { PropsWithChildren } from "react";
import Header from "../header";
import Footer from "../footer";
import "./Stars.css";

export default function PageLayout(props: PropsWithChildren) {
  return (
    <div className="flex relative flex-col w-full min-h-screen justify-between">
      <Header />
      <main id="content" role="main" className={"w-full"}>
        {props.children}
      </main>
      <Footer />
      <div
        className={
          "h-full absolute top-0 w-full opacity-50  overflow-hidden -z-50"
        }
      >
        <div id="stars" className="will-change-transform"></div>
        <div id="stars2" className="will-change-transform"></div>
        <div id="stars3" className="will-change-transform"></div>
      </div>
    </div>
  );
}
