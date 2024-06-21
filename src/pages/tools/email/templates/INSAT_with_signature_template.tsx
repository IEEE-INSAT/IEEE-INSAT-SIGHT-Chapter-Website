import {
  Body,
  Container,
  Font,
  Head,
  // Heading,
  Hr,
  Html,
  Preview,
  Tailwind,
  Text,
} from "@react-email/components";
import { TemplateProps } from "../types";
import { cld } from "@/utils/cloudinary";
import { fit } from "@cloudinary/url-gen/actions/resize";

export const INSATWithSignatureTemplate = (props: TemplateProps) => {
  return (
    <Html>
      <Head />
      <Preview>{props.preview || ""}</Preview>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" />
      <Font
        fontFamily="Roboto"
        fallbackFontFamily="Verdana"
        webFont={{
          url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
          format: "woff2",
        }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Body className="font-sans">
        <Tailwind>
          {/* <div
              style={{
                width: "100%",
                height: "fit-content",
              }}
              className="relative bg-cover"
            > */}
          <Container style={content}>
            <img
              className="w-full object-contain"
              src={cld
                .image("kfpypcgf0osoiksd2xw3")
                .format("webp")
                .resize(fit())
                .quality("98")
                .toURL()}
            />
            {/* <Container
              className="relative"
              style={{
                backgroundImage: `url(${cld
                  .image("m2liahijbkwcinyljjvj")
                  .format("webp")
                  .quality("80")
                  .toURL()})`,
              }}
            >
              <Container width={"75%"} className="my-12 max-w-2">
                <img
                  className="w-full object-contain"
                  src={cld
                    .image("ve9b3zi3tar5mfcdvyce")
                    .format("webp")
                    .quality("80")
                    .toURL()}
                />
              </Container>
            </Container> */}

            <Container
              id="body"
              style={{
                marginTop: "20px",
                marginBottom: "20px",
                borderRadius: "20px",
                padding: "20px",
                fontWeight: 200,
                maxWidth: "90%",
                textAlign: "justify",
              }}
            >
              {/* <Heading as="h2" style={{ marginBottom: 0 }}>
                {props.preTitle}
              </Heading>
              <Heading as="h1" style={{ marginTop: 0 }}>
                {props.title}
              </Heading> */}
              Cher.e.s collègues, cher.e.s partenaires, <br />
              <br />
              En hommage à la mémoire de feu Professeur Samir Hamza, Directeur
              de l’INSAT, et pour honorer son engagement exceptionnel, nous
              organisons{" "}
              <b>
                une cérémonie le 1er juillet 2024 à 16h00 à l'auditorium de
                l'INSAT
              </b>
              . <br />
              <br />
              Cet événement sera l'occasion de commémorer sa vie et son
              inestimable contribution à notre institution et au-delà. Votre
              présence serait pour nous un grand honneur et un soutien précieux
              en cette période de deuil. Ensemble, nous pourrons partager nos
              souvenirs, exprimer notre gratitude et rendre hommage à une
              personne qui a marqué nos vies et notre travail.
              <br /> <br />
              Nous espérons vous voir nombreux pour honorer la mémoire du
              Professeur Samir Hamza.
            </Container>

            {/* <Container>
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
                        src={props?.sender?.img}
                        alt={props?.sender?.fullName}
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
                        {props?.sender?.fullName}
                      </p>
                      <p className="font-bold text-sm text-[#714424] m-0">
                        {props?.sender?.position.split("__").map((p, index) => (
                          <Fragment key={index}>
                            {p}
                            <br />
                          </Fragment>
                        ))}
                      </p>
                      <p className="m-0 text-xs">{props?.sender?.email}</p>
                      <p className="m-0 text-xs">{props.sender?.contactNumber}</p>
                    </div>
                  </Column>
                </Row>
              </Container> */}
            {/* </div> */}
            <Hr style={{ width: "80%" }} />
            <Container className="text-center">
              <Text style={footerText}>
                {props.sender?.position ? (
                  <>
                    {props.sender.position}
                    <br />
                  </>
                ) : null}
                Institut National des Sciences Appliquées et de Technologie
                <br />
                Université de Carthage
                <br />
                Tel: +216 71 70 36 27 -- Fax: + 216 71 70 85 59
                <br />
                Centre Urbain Nord BP 676, 1080 Tunis cedex, Tunisie
              </Text>
              <div className="h-[20px]"></div>
            </Container>
          </Container>
        </Tailwind>
      </Body>
    </Html>
  );
};

export default INSATWithSignatureTemplate;

const footerText = {
  fontSize: "10px",
  padding: "0 20px",
  textTransform: "uppercase" as const,
  fontWeight: 100,
  lineHeight: "normal",
  color: "#9E9E9E",
};

const content = {
  border: "1px solid rgb(0,0,0, 0.1)",
  borderRadius: "3px",
  overflow: "hidden",
};
