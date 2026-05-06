import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const TenderTable = ({
  data,
  SerialNoColor,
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
      width: "100%",
      borderCollapse: "collapse",
      marginBottom: "20px",
    },
    th: {
      backgroundColor: "#f8d7da",
      color: "black",
      padding: "12px",
      textAlign: "center",
      border: "1px solid #ccc",
      fontWeight: "bold",
    },
    td: {
      padding: "10px",
      textAlign: "center",
      border: "1px solid #ccc",
      backgroundColor: "#FAF4E2"
    },
    numberRow: {
      backgroundColor: "#C6EBC5",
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
              <tr>
                <th style={styles.th}>S. No</th> {/* Serial Number Column */}
                {data.length > 0 &&
                  Object.keys(data[0])
                    .filter((key) => key !== "ID") // Exclude "Id"
                    .map((key) => (
                      <th style={styles.th} key={key}>
                        {key}
                      </th>
                    ))}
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
                    .filter(([key]) => key !== "ID") // Exclude "Id"
                    .map(([key, cell], cellIndex) => (
                      <td style={styles.td} key={cellIndex}>
                        {key === "WORK ORDER VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["WORK ORDER VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "AGGREEMENT COPY VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["AGGREEMENT COPY VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "EXPERIENCE COPY VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["EXPERIENCE COPY VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "SECURITY DEPOSIT SCAN" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["SECURITY DEPOSIT SCAN"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ): key === "BOQ COPY SCAN" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["BOQ COPY SCAN"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        )
                        
                        
                        
                        : key === "TIMER" || key === "Timer" ? (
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

export default TenderTable;
