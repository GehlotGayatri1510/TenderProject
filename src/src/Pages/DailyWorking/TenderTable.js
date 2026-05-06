import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Input } from "reactstrap";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return (
    <div className="mb-3">
      
    </div>
  );
};

const TenderTable = ({
  data,
  headerBgColor,
  SerialNoColor,
  handleRowSelection,
  handleWorker,
  toggleView,
  toggleAdd,
  toggleTimer,
  toggleModal,
  handlebtn1
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [selectedRows, setSelectedRows] = useState([]);

  // Filter and paginate data
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value?.toString().toLowerCase().includes(globalFilter.toLowerCase())
    )
  );

  const pageCount = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize
  );

  const handleCheckboxChange = (rowIndex) => {
    const actualIndex = currentPage * pageSize + rowIndex;
    setSelectedRows(prev => {
      const newSelected = prev.includes(actualIndex)
        ? prev.filter(index => index !== actualIndex)
        : [...prev, actualIndex];
      // Call the parent's handleRowSelection with the updated selection
      if (handleRowSelection) {
        handleRowSelection(actualIndex);
      }
      return newSelected;
    });
  };

  // Inline styles
  const styles = {
    tableContainer: {
      overflowX: "auto",
      marginBottom: "20px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginBottom: "20px",
    },
    th: {
      backgroundColor: headerBgColor || "#f8f9fa",
      color: "black",
      padding: "12px",
      textAlign: "left",
      border: "1px solid #dee2e6",
      fontWeight: "bold",
    },
    td: {
      padding: "12px",
      textAlign: "left",
      border: "1px solid #dee2e6",
       backgroundColor: "#FAF4E2"
    },
    trEven: {
      backgroundColor: "#f8f9fa",
    },
    numberRow: {
      backgroundColor: SerialNoColor || "#C6EBC5",
    },
    pagination: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      marginTop: "20px",
      backgroundColor: "#C6EBC5",
      padding: "10px",
      borderRadius: "4px",
    },
    paginationButton: {
      padding: "8px 12px",
      border: "1px solid #dee2e6",
      backgroundColor: "#fff",
      cursor: "pointer",
      borderRadius: "4px",
      "&:disabled": {
        opacity: 0.5,
        cursor: "not-allowed",
      },
    },
    pageSizeSelect: {
      padding: "8px",
      border: "1px solid #dee2e6",
      borderRadius: "4px",
      marginLeft: "10px",
      backgroundColor: "#C6EBC5",
    },
    noDataMessage: {
      textAlign: "center",
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "4px",
      margin: "20px 0",
      fontSize: "16px",
      color: "#666",
    },
    viewButton: {
      padding: "6px 12px",
      backgroundColor: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "#45a049",
      },
    },
  };

  return (
    <div>
      <GlobalFilter
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
      />
      <div style={styles.tableContainer}>
        {(!data || data.length === 0 || !paginatedData || paginatedData.length === 0) ? (
          <div style={styles.noDataMessage}>
            <i className="fas fa-info-circle me-2"></i>
            No Data Found
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              {/* Serial number row */}
              <tr style={{ backgroundColor: "#C6EBC5" }}>
                <th style={{ ...styles.th, backgroundColor: "#C6EBC5" }}>Select</th>
                {data.length > 0 && 
                  Object.keys(data[0])
                    .filter(key => key !== 'Id')
                    .map((_, index) => (
                      <th 
                        key={index} 
                        style={{ ...styles.th, backgroundColor: "#C6EBC5", textAlign: "center" }}
                      >
                        {index + 1}
                      </th>
                    ))
                }
              </tr>
              {/* Column headers */}
              <tr style={styles.numberRow}>
                <th style={{ ...styles.th, backgroundColor: "#f8d7da" }}>Select</th>
                {data.length > 0 && 
                  Object.keys(data[0])
                    .filter(key => key !== 'Id')
                    .map((key, index) => (
                      <th 
                        key={index} 
                        style={{ ...styles.th, backgroundColor: "#f8d7da" }}
                      >
                        {key === 'F_LedgerMaster' || key === 'LedgerName' ? '' : key}
                      </th>
                    ))
                }
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, rowIndex) => {
                const actualIndex = currentPage * pageSize + rowIndex;
                return (
                  <tr
                    style={rowIndex % 2 === 0 ? styles.trEven : null}
                    key={rowIndex}
                  >
                    <td style={styles.td}>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(actualIndex)}
                        onChange={() => handleCheckboxChange(rowIndex)}
                      />
                    </td>
                    {Object.entries(row)
                      .filter(([key]) => key !== 'Id')
                      .map(([key, cell], cellIndex) => (
                        <td style={styles.td} key={cellIndex}>
                          {key === "Select" ? (
                            <input
                              type="checkbox"
                              checked={selectedRows.includes(actualIndex)}
                              onChange={() => handleCheckboxChange(rowIndex)}
                            />
                          ) : key === "TENDER COPY SCAN" || 
                             key === "ALL DD SLIP SCAN" || 
                             key === "TENDER SEARCH FORM" || 
                             key === "WORK ORDER SCAN" || 
                             key === "AGREEMENT COPY SCAN" || 
                             key === "EXPERIENCE COPY SCAN" || 
                             key === "BOQ COPY SCAN" || 
                             key === "SECURITY DEPOSIT SCAN" ? (
                            <a
                              href={API_WEB_URLS.IMAGEURL + cell}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View
                            </a>
                          ) : key === "VIEW" ? (
                            <button
                              style={styles.viewButton}
                              onClick={() => toggleModal(row)}
                            >
                              Open
                            </button>
                          ) : key === "Worker" ? (
                            <button
                              style={styles.viewButton}
                              onClick={() => handleWorker(row)}
                            >
                              {cell}
                            </button>
                          ) : key === "VIEW WORK START FORM" ? (
                            <button
                              style={styles.viewButton}
                              onClick={() => toggleAdd(row)}
                            >
                              View
                            </button>
                          ) : key === "TIMER" || key === "EndTimer" ? (
                            <CountdownTimer targetDate={cell} />
                          ) : (
                            cell
                          )}
                        </td>
                      ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination controls */}
      <div style={styles.pagination}>
        <button
          style={styles.paginationButton}
          onClick={() => setCurrentPage(0)}
          disabled={currentPage === 0}
        >
          {"<<"}
        </button>
        <button
          style={styles.paginationButton}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
        >
          {"<"}
        </button>
        <span>
          Page <strong>{currentPage + 1}</strong> of <strong>{pageCount}</strong>
        </span>
        <button
          style={styles.paginationButton}
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount - 1))}
          disabled={currentPage >= pageCount - 1}
        >
          {">"}
        </button>
        <button
          style={styles.paginationButton}
          onClick={() => setCurrentPage(pageCount - 1)}
          disabled={currentPage >= pageCount - 1}
        >
          {">>"}
        </button>
        <select
          style={styles.pageSizeSelect}
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setCurrentPage(0);
          }}
        >
          {[5, 10, 20, 50].map((size) => (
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
