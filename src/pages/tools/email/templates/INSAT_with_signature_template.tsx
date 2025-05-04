import type { TemplateProps } from '../types';

export const INSATWithSignatureTemplate = (props: TemplateProps) => {
  const { sender, preview, title, preTitle } = props;

  const headerImageUrl =
    'https://res.cloudinary.com/dl8kv2vlv/image/upload/v1746197506/final_logo_z9sknw.png';

  return (
    <html>
      <head>
        <title>{title || 'INSAT Communication'}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body
        style={{
          margin: '0',
          padding: '0',
          backgroundColor: '#ffffff',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        {preview && <div style={{ display: 'none' }}>{preview}</div>}

        {/* Main container - 600px is standard for emails */}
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
                  cellPadding="0"
                  cellSpacing="0"
                  border={0}
                  width="600"
                  style={{ borderCollapse: 'collapse' }}
                >
                  <tbody>
                    {/* Header with logo */}
                    <tr>
                      <td
                        align="center"
                        style={{ padding: '10px 0', borderBottom: '1px solid #dddddd' }}
                      >
                        <img
                          src={headerImageUrl || '/placeholder.svg'}
                          alt="INSAT Header"
                          width="250"
                          style={{ display: 'block', maxWidth: '100%' }}
                        />
                      </td>
                    </tr>

                    {/* Content section */}
                    <tr>
                      <td style={{ padding: '25px 30px' }}>
                        {preTitle && (
                          <p
                            style={{
                              fontSize: '14px',
                              color: '#666666',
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
                              fontSize: '22px',
                              fontWeight: 'bold',
                              margin: '0 0 20px 0',
                              color: '#333333',
                              borderBottom: '1px solid #dddddd',
                              paddingBottom: '10px',
                            }}
                          >
                            {title}
                          </h1>
                        )}

                        <p style={{ fontSize: '16px', lineHeight: '1.5', margin: '0 0 15px 0' }}>
                          Cher.e.s collègues, cher.e.s partenaires,
                        </p>

                        <p style={{ fontSize: '16px', lineHeight: '1.5', margin: '0 0 15px 0' }}>
                          En hommage à la mémoire de feu Professeur Samir Hamza, Directeur de
                          l'INSAT, et pour honorer son engagement exceptionnel, nous organisons{' '}
                          <span style={{ fontWeight: 'bold' }}>
                            une cérémonie le 2 juillet 2024 à 16h00 à l'auditorium de l'INSAT
                          </span>
                          .
                        </p>

                        <p style={{ fontSize: '16px', lineHeight: '1.5', margin: '0 0 15px 0' }}>
                          Cet événement sera l'occasion de commémorer sa vie et son inestimable
                          contribution à notre institution et au-delà. Votre présence serait pour
                          nous un grand honneur et un soutien précieux en cette période de deuil.
                          Ensemble, nous pourrons partager nos souvenirs, exprimer notre gratitude
                          et rendre hommage à une personne qui a marqué nos vies et notre travail.
                        </p>

                        <p style={{ fontSize: '16px', lineHeight: '1.5', margin: '0 0 15px 0' }}>
                          Nous espérons vous voir nombreux pour honorer la mémoire du Professeur
                          Samir Hamza.
                        </p>
                      </td>
                    </tr>

                    {/* Signature section - with clear visual separation */}
                    {sender && (
                      <tr>
                        <td>
                          <table
                            cellPadding="0"
                            cellSpacing="0"
                            border={0}
                            width="100%"
                            style={{ borderCollapse: 'collapse' }}
                          >
                            <tbody>
                              <tr>
                                <td style={{ padding: '0 30px' }}>
                                  <div
                                    style={{
                                      borderTop: '2px solid #dddddd',
                                      margin: '10px 0',
                                      lineHeight: '0',
                                      fontSize: '0',
                                    }}
                                  >
                                    &nbsp;
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <table
                            cellPadding="0"
                            cellSpacing="0"
                            border={0}
                            width="100%"
                            style={{
                              borderCollapse: 'collapse',
                              backgroundColor: '#f8f8f8',
                              borderTop: '1px solid #eeeeee',
                              borderBottom: '1px solid #eeeeee',
                            }}
                          >
                            <tbody>
                              <tr>
                                {/* Profile image column */}
                                <td
                                  width="100"
                                  style={{ padding: '20px 0 20px 30px', verticalAlign: 'top' }}
                                >
                                  {sender.img && (
                                    <img
                                      src={sender.img || '/placeholder.svg'}
                                      alt={sender.fullName}
                                      width="80"
                                      height="80"
                                      style={{
                                        display: 'block',
                                        borderRadius: '40px',
                                        border: '1px solid #dddddd',
                                      }}
                                    />
                                  )}
                                </td>

                                {/* Signature text column */}
                                <td
                                  style={{ padding: '20px 30px 20px 15px', verticalAlign: 'top' }}
                                >
                                  <p
                                    style={{
                                      fontSize: '18px',
                                      fontWeight: 'bold',
                                      margin: '0 0 5px 0',
                                      color: '#333333',
                                    }}
                                  >
                                    {sender.fullName}
                                  </p>

                                  {sender.position && (
                                    <p
                                      style={{
                                        fontSize: '14px',
                                        margin: '0 0 10px 0',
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
                        </td>
                      </tr>
                    )}

                    {/* Footer section */}
                    <tr>
                      <td
                        style={{
                          backgroundColor: '#333333',
                          color: '#ffffff',
                          padding: '20px 30px',
                          textAlign: 'center',
                        }}
                      >
                        <p
                          style={{
                            fontSize: '12px',
                            margin: '0 0 5px 0',
                            fontWeight: 'bold',
                          }}
                        >
                          Institut National des Sciences Appliquées et de Technologie
                        </p>
                        <p
                          style={{
                            fontSize: '11px',
                            margin: '0 0 5px 0',
                            color: '#cccccc',
                          }}
                        >
                          Université de Carthage
                        </p>
                        <p
                          style={{
                            fontSize: '11px',
                            margin: '0 0 5px 0',
                            color: '#cccccc',
                          }}
                        >
                          Tel: +216 71 70 36 27 — Fax: + 216 71 70 85 59
                        </p>
                        <p
                          style={{
                            fontSize: '11px',
                            margin: '0',
                            color: '#cccccc',
                          }}
                        >
                          Centre Urbain Nord BP 676, 1080 Tunis cedex, Tunisie
                        </p>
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
  );
};

export default INSATWithSignatureTemplate;
