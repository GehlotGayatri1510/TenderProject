import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const New_Table = ({
  data,
  SerialNoColor,
  headerBgColor,
  toggleTimer,
  toggleAdd,
  toggleView,
  handlebtn1,
  handleWorker,
  handleDeleteClick,
  handleSetTimer
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  // Filter data based on global filter
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) => {
      if (value === null || value === undefined) return false;
      return value.toString().toLowerCase().includes(globalFilter.toLowerCase());
    })
  );

  const pageCount = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize
  );

  // Inline styles
  const styles = {
     
    tableContainer: {
      overflowX: "auto",  
    },

    
    table: {
      width: "200%",
      
      borderCollapse: "collapse",
      marginBottom: "20px",
    },
    th: {
      backgroundColor: headerBgColor,
      color: "black",
      padding: "8px",
      textAlign: "left",
      border: "1px solid #ccc",
    },
    td: {
      padding: "-10px -10px",
      textAlign: "left",
      border: "1px solid #ccc",
      backgroundColor: "#FAF4E2",
      minHeight: "40px", // Set minimum height for table cells
    },
    trEven: {
      backgroundColor: "#f2f2f2",
    },
    numberRow: {
      backgroundColor: "#C6EBC5", // Set background color for the number row
      color: "white", // Set text color for visibility
    },
    pagination: {
      display: "flex",
      justifyContent: "center",
      listStyle: "none",
      padding: 0,
    },
    paginationItem: {
      margin: "0 5px",
    },
    paginationLink: {
      textDecoration: "none",
      padding: "8px 12px",
      border: "1px solid #ccc",
      color: "#007bff",
    },
    activeLink: {
      backgroundColor: "#007bff",
      color: "white",
    },
    button: {
      padding: "5px 10px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      cursor: "pointer",
    },
  };
  return (
    <div style={{ overflowX: "auto" }}>
      <GlobalFilter globalFilter={globalFilter} setGlobalFilter={setGlobalFilter} />
      <div style={styles.tableContainer}>
        {(!data || data.length === 0 || !paginatedData || paginatedData.length === 0) ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '4px',
            margin: '20px 0',
            fontSize: '16px',
            color: '#666'
          }}>
            <i className="fas fa-info-circle me-2"></i>
            No Data Found
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
            <tr style={styles.numberRow}>
                {data.length > 0 && (
                  <>
                    {/* <th style={{ ...styles.th, backgroundColor: SerialNoColor }}>
                      1
                    </th> */}
                    {Object.keys(data[0]).map((_, index) => (
                      <th
                        style={{ ...styles.th, backgroundColor: SerialNoColor }}
                        key={index}
                      >
                        {index == 0 ? 'S.No' : index} {/* Display number above heading */}
                      </th>
                    ))}
                  </>
                )}
              </tr>
              <tr>
                <th style={styles.th}></th>
                {data.length > 0 &&
                
                (
                  <>
                    {Object.keys(data[0]).map((key) => (
                      key == 'Id' ? null : 
                     
                      <th style={styles.th}  
                      key={key}
                      >
                         {key== 'F_LedgerMaster' ? <></> :key== 'LedgerName' ? <></>: key}
                        {/* Actual column header */}
                      </th>
                    ))}
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr
                  style={rowIndex % 2 === 0 ? styles.trEven : null}
                  key={rowIndex}
                >
                  <td style={styles.td}>{currentPage * pageSize + rowIndex + 1}</td>
                  {Object.entries(row)
                    .filter(([key]) => key !== "Id") // Exclude "Id"
                    .map(([key, cell], cellIndex) => (
                      <td style={styles.td} key={cellIndex}>
                        {key === "WORK ORDER VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["WORK ORDER VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View
                          </a>
                        ): key == "TENDER COPY SCAN" ? (
                          <a
                            href={  API_WEB_URLS.IMAGEURL + row['TENDER COPY SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                        ): key == "FILE" ? (
                          <a
                            href={  API_WEB_URLS.IMAGEURL + row['FILE']}
                            target="_blank"
                          >
                            View
                          </a>
                        )
                         : key == "TENDER SEARCH FORM" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['TENDER SEARCH FORM']}
                            target="_blank"
                          >
                            View
                          </a>
                         
                          
                        ) : key == "Aadhar" ? (
                         
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['Aadhar']}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View
                          </a>
                          
                        ) : key == "BankPassBook" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['BankPassBook']}
                            target="_blank"
                          >
                            View
                          </a>
                          
                        ) : key == "PoliceVerification" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['PoliceVerification']}
                            target="_blank"
                          >
                            View
                          </a>
                          
                        ) : key == "Photo" ? (
                           
                          <img 
                                                src={`${API_WEB_URLS.IMAGEURL}${row['Photo']}`} 
                                               alt="View File" 
                                               width="100" 
                                             height="100" 
                                             />
                          
                        ) : key == "AGREEMENT COPY SCAN" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["AGREEMENT COPY SCAN"]}
                            target="_blank"
                          >
                            View
                          </a>
                        ) : key == "EXPERIENCE COPY SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['EXPERIENCE COPY SCAN']}
                            target="_blank"
                          >
                           View
                          </a>
                          
                        ) : key == "BOQ COPY SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['BOQ COPY SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                          
                        ) : key == "SECURITY DEPOSIT SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['SECURITY DEPOSIT SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                          
                        ) : key == "TENDER FEES SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['TENDER FEES SCAN']}
                            target="_blank"
                          >
                           View
                          </a>
                         
                          
                        ) : key == "PROCESSING COPY SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['PROCESSING COPY SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                         
                          
                        ) : key == "EMD COPY SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['EMD COPY SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                         
                          
                        ): key == "ALL DD SLIP SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['ALL DD SLIP SCAN']}
                            target="_blank"
                          >
                            View
                          </a>
                       
                        ) 
                        : key == "VIEW WORK START FORM" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => toggleAdd(row)}>
                            Open
                          </button>
                        ) : key == "Emd Amount" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => toggleView(row)}>
                            {row.EmdAmt}
                          </button>
                        ): key == "Btn" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => handleDeleteClick(row)}>
                            Delete
                          </button>
                        ): key == "handleSetTimer" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => handleSetTimer(row)}>
                            Delete
                          </button>
                        )
                        
                        : key == "F_LedgerMaster" ? (
                          
                          <></>
                           
                        ) : key == "LedgerName" ? (
                          <></>
                          
                       ) : key == "TIMER" ? (
                             
                        <CountdownTimer targetDate={row.TIMER} /> 
                     ) : key == "SCAN VIEW" ? (
                             
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['SCAN VIEW']}
                            target="_blank"
                          >
                            View
                          </a>
                          
                        ) : key == "Worker" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => handleWorker(row)}>
                            {row.Worker}
                          </button>
                        ) : key == "WORK ORDER SCAN" ? (
                           
                          <a
                            href={API_WEB_URLS.IMAGEURL + row['WORK ORDER SCAN']}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View
                          </a>
                          ) : key == "EndTimer" ? (
                          <button  style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} onClick={() => handlebtn1(row)}>
                          <CountdownTimer targetDate={row.EndTimer} />
                          </button>
                        ) : key === "TIMER" || key === "Timer" ? (
                          <CountdownTimer targetDate={row[key]} />
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination controls */}
      <div>
        <button onClick={() => setCurrentPage(0)} disabled={currentPage === 0}>
          {"<<"}
        </button>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          {"<"}
        </button>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, pageCount - 1))
          }
          disabled={currentPage >= pageCount - 1}
        >
          {">"}
        </button>
        <button
          onClick={() => setCurrentPage(pageCount - 1)}
          disabled={currentPage >= pageCount - 1}
        >
          {">>"}
        </button>
        <span>
          Page{" "}
          <strong>
            {currentPage + 1} of {pageCount}
          </strong>{" "}
        </span>
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setCurrentPage(0); // Reset to first page on page size change
          }}
        >
          {[2, 5, 10, 20].map((size) => (
            <option key={size} value={size}>
              Show {size}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default New_Table;
