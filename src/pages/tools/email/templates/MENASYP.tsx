import type { TemplateProps } from '../types';

export const MENASYP = (props: TemplateProps) => {
  const { sender, preview, title, preTitle } = props;

  const headerImageUrl = `${import.meta.env.BASE_URL}MENASYPLogoHorizontal.png`;

  const primaryColor = '#2c1c37';
  const accentColor = '#fa215d';
  const lightBgColor = '#f5f5f5';

  return (
    <>
      <html>
        <head>
          <meta charSet="UTF-8" />
          <title>{title || 'IEEE R8 MENA SYP 2025'}</title>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style type="text/css">
            {`
              @media screen and (max-width: 600px) {
                .container {
                  width: 100% !important;
                  max-width: 100% !important;
                }
                .content-padding {
                  padding: 20px !important;
                }
                .cta-button {
                  width: 100% !important;
                  box-sizing: border-box !important;
                }
              }
            `}
          </style>
        </head>
        <body
          style={{
            margin: '0',
            padding: '0',
            backgroundColor: '#ffffff',
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
            color: '#202124',
            lineHeight: '1.5',
          }}
        >
          {preview && <div style={{ display: 'none' }}>{preview}</div>}

          {/* Main container */}
          <table
            cellPadding="0"
            cellSpacing="0"
            border={0}
            width="100%"
            style={{ backgroundColor: '#ffffff' }}
          >
            <tbody>
              <tr>
                <td align="center" style={{ padding: '20px 0' }}>
                  <table
                    className="container"
                    cellPadding="0"
                    cellSpacing="0"
                    border={0}
                    width="600"
                    style={{
                      borderCollapse: 'collapse',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      width: '600px',
                      maxWidth: '600px',
                      margin: '0 auto',
                    }}
                  >
                    <tbody>
                      {/* Header with light background and logo */}
                      <tr>
                        <td
                          style={{
                            backgroundColor: lightBgColor,
                            padding: '25px 0',
                            textAlign: 'center',
                          }}
                        >
                          <img
                            src={headerImageUrl}
                            alt="IEEE R8 MENA SYP 2025"
                            width="350"
                            style={{
                              display: 'block',
                              margin: '0 auto',
                              maxWidth: '90%',
                              height: 'auto',
                            }}
                          />
                        </td>
                      </tr>

                      {/* Accent color strip */}
                      <tr>
                        <td
                          style={{
                            backgroundColor: accentColor,
                            height: '4px',
                            lineHeight: '4px',
                            fontSize: '0',
                          }}
                        >
                          &nbsp;
                        </td>
                      </tr>

                      {/* Content section */}
                      <tr>
                        <td className="content-padding" style={{ padding: '30px' }}>
                          {preTitle && (
                            <p
                              style={{
                                fontSize: '14px',
                                color: accentColor,
                                margin: '0 0 10px 0',
                                fontStyle: 'italic',
                              }}
                            >
                              {preTitle}
                            </p>
                          )}

                          {title && (
                            <h1
                              style={{
                                fontSize: '24px',
                                fontWeight: 'bold',
                                margin: '0 0 20px 0',
                                color: primaryColor,
                                borderBottom: `2px solid ${accentColor}`,
                                paddingBottom: '10px',
                              }}
                            >
                              {title}
                            </h1>
                          )}

                          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                            Dear IEEE Members and Colleagues,
                          </p>

                          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                            We are excited to invite you to the upcoming{' '}
                            <strong>IEEE R8 MENA SYP</strong> (Middle East and North Africa Student
                            and Young Professional Congress) organized by the IEEE INSAT Student
                            Branch.
                          </p>

                          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                            This prestigious event brings together students and young professionals
                            from across the MENA region to share knowledge, build networks, and
                            explore the latest technological advancements.
                          </p>

                          {/* Event details table */}
                          <table
                            cellPadding="0"
                            cellSpacing="0"
                            border={0}
                            width="100%"
                            style={{
                              backgroundColor: '#f9f9f9',
                              borderLeft: `4px solid ${accentColor}`,
                              padding: '15px 20px',
                              margin: '20px 0',
                              borderRadius: '0 4px 4px 0',
                              borderCollapse: 'separate',
                            }}
                          >
                            <tbody>
                              <tr>
                                <td
                                  colSpan={2}
                                  style={{
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    margin: '0 0 10px 0',
                                    color: primaryColor,
                                    paddingBottom: '10px',
                                  }}
                                >
                                  Event Details:
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    fontSize: '15px',
                                    fontWeight: 'bold',
                                    color: primaryColor,
                                    paddingRight: '10px',
                                    paddingBottom: '5px',
                                    verticalAlign: 'top',
                                  }}
                                >
                                  Date:
                                </td>
                                <td style={{ fontSize: '15px', paddingBottom: '5px' }}>
                                  August 27-29, 2025
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    fontSize: '15px',
                                    fontWeight: 'bold',
                                    color: primaryColor,
                                    paddingRight: '10px',
                                    paddingBottom: '5px',
                                    verticalAlign: 'top',
                                  }}
                                >
                                  Venue:
                                </td>
                                <td style={{ fontSize: '15px', paddingBottom: '5px' }}>
                                  INSAT, Centre Urbain Nord, Tunis, Tunisia
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    fontSize: '15px',
                                    fontWeight: 'bold',
                                    color: primaryColor,
                                    paddingRight: '10px',
                                    verticalAlign: 'top',
                                  }}
                                >
                                  Registration:
                                </td>
                                <td style={{ fontSize: '15px' }}>
                                  Early bird registration ends August 1, 2025
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                            The congress will feature keynote speeches, technical workshops,
                            networking sessions, and cultural activities. Don't miss this
                            opportunity to connect with peers and industry leaders from across the
                            region.
                          </p>

                          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0' }}>
                            We look forward to your participation in making this event a great
                            success!
                          </p>

                          {/* CTA Button */}
                          <div style={{ textAlign: 'center', margin: '25px 0' }}>
                            <a
                              href="https://menasyp.ieee.tn"
                              className="cta-button"
                              style={{
                                backgroundColor: accentColor,
                                color: '#ffffff',
                                padding: '12px 24px',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                display: 'inline-block',
                                fontSize: '16px',
                              }}
                            >
                              Register Now
                            </a>
                          </div>
                        </td>
                      </tr>

                      {/* Signature section */}
                      {sender && (
                        <tr>
                          <td style={{ borderTop: '1px solid #eeeeee' }}>
                            <div style={{ backgroundColor: '#f8f8f8', padding: '20px 30px' }}>
                              <table cellPadding="0" cellSpacing="0" border={0} width="100%">
                                <tbody>
                                  <tr>
                                    {/* Profile image column */}
                                    {sender.img && (
                                      <td
                                        width="80"
                                        style={{ verticalAlign: 'top', paddingRight: '15px' }}
                                      >
                                        <img
                                          src={
                                            sender.img || 'https://menasyp.ieee.tn/placeholder.png'
                                          }
                                          alt={sender.fullName}
                                          width="70"
                                          height="70"
                                          style={{
                                            display: 'block',
                                            borderRadius: '50%',
                                            border: `2px solid ${accentColor}`,
                                          }}
                                        />
                                      </td>
                                    )}

                                    {/* Signature text column */}
                                    <td style={{ verticalAlign: 'top' }}>
                                      <p
                                        style={{
                                          fontSize: '16px',
                                          fontWeight: 'bold',
                                          margin: '0 0 5px 0',
                                          color: primaryColor,
                                        }}
                                      >
                                        {sender.fullName}
                                      </p>

                                      {sender.position && (
                                        <p
                                          style={{
                                            fontSize: '14px',
                                            margin: '0 0 8px 0',
                                            color: '#555555',
                                          }}
                                        >
                                          {sender.position}
                                        </p>
                                      )}

                                      <p
                                        style={{
                                          fontSize: '13px',
                                          margin: '0 0 3px 0',
                                          color: '#666666',
                                        }}
                                      >
                                        <span style={{ fontWeight: 'bold' }}>Email:</span>{' '}
                                        {sender.email}
                                      </p>

                                      {sender.contactNumber && (
                                        <p
                                          style={{
                                            fontSize: '13px',
                                            margin: '0',
                                            color: '#666666',
                                          }}
                                        >
                                          <span style={{ fontWeight: 'bold' }}>Tel:</span>{' '}
                                          {sender.contactNumber}
                                        </p>
                                      )}
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}

                      {/* Footer section */}
                      <tr>
                        <td
                          style={{
                            backgroundColor: primaryColor,
                            padding: '20px',
                            textAlign: 'center',
                          }}
                        >
                          <p
                            style={{
                              fontSize: '14px',
                              margin: '0 0 10px 0',
                              color: '#ffffff',
                              fontWeight: 'bold',
                            }}
                          >
                            IEEE R8 MENA SYP 2025
                          </p>
                          <p
                            style={{
                              fontSize: '12px',
                              margin: '0 0 10px 0',
                              color: '#cccccc',
                            }}
                          >
                            Organized by IEEE INSAT Student Branch
                          </p>
                          <div style={{ margin: '0', fontSize: '12px', color: '#cccccc' }}>
                            <a
                              href="https://menasyp.ieee.tn"
                              style={{
                                color: '#ffffff',
                                textDecoration: 'none',
                                borderBottom: '1px solid rgba(255,255,255,0.3)',
                                paddingBottom: '1px',
                              }}
                            >
                              menasyp.ieee.tn
                            </a>
                            <span style={{ margin: '0 5px' }}>|</span>
                            <a
                              href="mailto:menasyp@ieee.tn"
                              style={{
                                color: '#ffffff',
                                textDecoration: 'none',
                                borderBottom: '1px solid rgba(255,255,255,0.3)',
                                paddingBottom: '1px',
                              }}
                            >
                              menasyp@ieee.tn
                            </a>
                          </div>
                        </td>
                      </tr>

                      {/* Accent color strip at bottom */}
                      <tr>
                        <td
                          style={{
                            backgroundColor: accentColor,
                            height: '4px',
                            lineHeight: '4px',
                            fontSize: '0',
                          }}
                        >
                          &nbsp;
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>
    </>
  );
};

export default MENASYP;
