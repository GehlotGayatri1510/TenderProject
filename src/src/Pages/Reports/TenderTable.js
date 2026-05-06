import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import "react-toggle/style.css";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const TenderTable = ({
  data,
  headerBgColor,
  SerialNoColor,
  handleWorker,
  toggleView,
  toggleAdd,
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  // Filter and paginate data
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(globalFilter.toLowerCase())
    )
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
      padding: "8px",
      textAlign: "left",
      border: "1px solid #ccc",
    },
    td: {
      padding: "8px",
      textAlign: "left",
      border: "1px solid #ccc",
      backgroundColor: "#FAF4E2",
      color: "black",
    },
    trEven: {
      backgroundColor: "#f2f2f2",
    },
    numberRow: {
      backgroundColor: "#C6EBC5",
      color: "white",
    },
    greenBackground: {
      backgroundColor: "green",
      color: "white",
    },
    redBackground: {
      backgroundColor: "red",
      color: "white",
    },
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <GlobalFilter
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
      />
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
                <th style={{ ...styles.th, backgroundColor: SerialNoColor }}>
                  0
                </th>
                {data.length > 0 && 
                  Object.keys(data[0])
                    .filter(key => key !== 'Id')
                    .map((_, index) => (
                      <th
                        style={{ ...styles.th, backgroundColor: SerialNoColor }}
                        key={index}
                      >
                        {index + 1}
                      </th>
                    ))
                }
              </tr>
              <tr>
                <th style={styles.th}>SR No.</th>
                {data.length > 0 && 
                  Object.keys(data[0])
                    .filter(key => key !== 'Id')
                    .map(key => (
                      <th style={styles.th} key={key}>
                        {key}
                      </th>
                    ))
                }
              </tr>
            </thead>

            {/* Table body */}
            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr
                  style={rowIndex % 2 === 0 ? styles.trEven : null}
                  key={rowIndex}
                >
                  {/* Serial Number */}
                  <td style={styles.td}>
                    {currentPage * pageSize + rowIndex + 1}
                  </td>
                  {Object.entries(row).map(([key, cell], cellIndex) =>
                    key === "Id" ? null : (
                      <td style={styles.td} key={cellIndex}>
                        {key === "SCAN VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["SCAN VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "Worker" ? (
                          <button onClick={() => handleWorker(row)}>
                            {row.Worker}
                          </button>
                        ) : key === "VIEW WORK START FORM" ? (
                          <button onClick={() => toggleAdd(row)}>View</button>
                        ) : key === "Emd Amount" ? (
                          <button onClick={() => toggleView(row)}>
                            {row.EmdAmt}
                          </button>
                        ) : key === "Timer" ? (
                          <CountdownTimer targetDate={row.Timer} />
                        )   
                        : (
                          cell
                        )}
                      </td>
                    )
                  )}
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
