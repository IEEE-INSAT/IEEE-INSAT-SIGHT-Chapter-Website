import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import { EmailSenderProps } from "../types";
import { Fragment } from "react/jsx-runtime";

interface NRWTemplateProps {
  title: string | null;
  preTitle?: string | null;
  sender: EmailSenderProps;
  preview?: string | null;
}

export const NRWTemplate = (props: NRWTemplateProps) => {
  console.log(">>>>>>>>", props.preview);
  return (
    <Html>
      <Head />
      <Preview>{props.preview || ""}</Preview>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Roboto&display=swap"
        rel="stylesheet"
      />
      <Body className="font-sans">
        <Tailwind>
          <div
            style={{
              width: "100%",
              height: "fit-content",
              backgroundImage: "url(https://i.ibb.co/hRxtVCv/Frame-120.jpg)",
            }}
            className="relative bg-cover"
          >
            <Container className="p-4" width={"75%"}>
              <img
                className="w-full object-contain"
                src="https://i.ibb.co/Qc3hngc/Frame-119.png"
              />
            </Container>

            <Container>
              <div
                className="text-center text-black leading-tight test"
                style={text}
              >
                <div className="font-extrabold text-[24px] uppercase">
                  {props.preTitle}
                </div>
                <div className="font-black text-[34px] uppercase">
                  {props.title}
                </div>
              </div>
            </Container>
            <Container
              id="body"
              style={{
                marginTop: "20px",
                marginBottom: "20px",
                borderRadius: "20px",
                backgroundColor: "#FFFAF0",
                padding: "20px",
                ...text,
                maxWidth: "90%",
              }}
            >
              Dear Applicant,
              <br /> We are thrilled to inform you that you have been accepted
              as an ambassador for the National Robotics Weekend-NRW organized
              by IEEE RAS INSAT. Your application stood out among many
              exceptional candidates, and we are confident that you will make
              significant contributions to the mission and objectives of the
              NRW. <br />
              We will soon be in touch with further details regarding your role
              as an Ambassador, including upcoming meetings, and initiatives.
              Keep an eye out for our next info session, where we will discuss
              important details and answer any questions you may have.
              <br /> Once again, congratulations on your acceptance as an
              Ambassador for the National Robotics weekend 6.0. We look forward
              to working closely with you and witnessing the positive impact you
              will undoubtedly make in this role and we are excited to have you
              on board.
              <br /> Best regards.
            </Container>
            <Container>
              <Row
                width={"fit-content"}
                style={{
                  padding: "20px",
                  // borderRadius: "20px",
                  // backgroundColor: "#FFFAF0",
                }}
              >
                <Column width={"fit-content"}>
                  <div
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "500px",
                      objectFit: "cover",
                      overflow: "hidden",
                    }}
                    className="outline outline-2 outline-white"
                  >
                    <Img
                      src={props.sender.img}
                      alt={props.sender.fullName}
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "500px",
                        objectFit: "cover",
                        overflow: "hidden",
                      }}
                    />
                  </div>
                </Column>
                <Column width={"20px"} />
                <Column style={{ ...text, marginLeft: "20px" }}>
                  <div className="leading-none">
                    <p className="font-extrabold text-lg m-0">
                      {props.sender.fullName}
                    </p>
                    <p className="font-bold text-sm text-[#714424] m-0">
                      {props.sender.position.split("__").map((p, index) => (
                        <Fragment key={index}>
                          {p}
                          <br />
                        </Fragment>
                      ))}
                    </p>
                    <p className="m-0 text-xs">{props.sender.email}</p>
                    <p className="m-0 text-xs">{props.sender.contactNumber}</p>
                  </div>
                </Column>
              </Row>
            </Container>
            <Container className="text-center">
              <Link href="https://www.facebook.com/NationalRoboticsWeekend">
                <Img
                  src="https://i.ibb.co/tJrs20T/Vector.png"
                  alt="Vector"
                  style={socialMediaIcon}
                />
              </Link>
              <Link href="https://www.instagram.com/nationalroboticsweekend/">
                <Img
                  src="https://i.ibb.co/n8tyyKF/Vector-1.png"
                  alt="Vector-1"
                  style={socialMediaIcon}
                />
              </Link>
              <Link href="https://www.linkedin.com/company/national-robotics-weekend/">
                <Img
                  src="https://i.ibb.co/xSBgdGj/Vector-2.png"
                  alt="Vector-2"
                  style={socialMediaIcon}
                />
              </Link>

              <Text style={footerText}>
                ©️ 2024 National Robotics Weekend, IEEE INSAT Student Branch,
                All Rights Reserved.
                <br />
                Centre Urbain Nord BP 676, 1080 Tunis cedex, Tunisie
              </Text>
              <div className="h-[20px]"></div>
            </Container>
          </div>
          <div className="h-[40px] w-2"></div>
        </Tailwind>
      </Body>
    </Html>
  );
};

export default NRWTemplate;
const text = {
  fontFamily:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
};

const footerText = {
  ...text,
  fontSize: "12px",
  padding: "0 20px",
};
const socialMediaIcon = {
  display: "inline",
  marginLeft: "24px",
  width: "24px",
  height: "24px",
};
