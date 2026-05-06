import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const TenderTable = ({
  data,
  handleLedger,
  SerialNoColor,
  handleRowSelection,
  toggle,
  toggleAdd,
  toggleModal,
  handleWorker,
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

  // Simplified styles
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
      backgroundColor: "#FAF4E2",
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
                    .filter((key) => key !== "Id")
                    .map((_, index) => (
                      <th
                        style={{ ...styles.th, backgroundColor: SerialNoColor }}
                        key={index}
                      >
                        {index + 1}
                      </th>
                    ))}
              </tr>
              <tr>
                <th style={styles.th}>Select</th>
                {data.length > 0 &&
                  Object.keys(data[0])
                    .filter((key) => key !== "Id")
                    .map((key) => (
                      <th style={styles.th} key={key}>
                        {key}
                      </th>
                    ))}
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td style={styles.td}>
                    <input
                      type="checkbox"
                      onChange={() =>
                        handleRowSelection(currentPage * pageSize + rowIndex)
                      }
                    />
                  </td>
                  {Object.entries(row)
                    .filter(([key]) => key !== "Id")
                    .map(([key, cell], cellIndex) => (
                      <td style={styles.td} key={cellIndex}>
                        {key === "View" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggle(row)}
                          >
                            View
                          </button>
                        ) : key === "Add" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleAdd(row)}
                          >
                            Add Labour
                          </button>
                        ) : key === "ViewLedger" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleModal(row)}
                          >
                            View
                          </button>
                        ) : key === "Police Verification" ? (
                          <a
                            href={
                              API_WEB_URLS.IMAGEURL + row["Police Verification"]
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "Aadhar" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["Aadhar"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "Pass Book" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["Pass Book"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "Worker" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleWorker(row)}
                          >
                            {row.Worker || 'Worker'}
                          </button>
                        ) : key === "ViewLedger" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleLedger(row)}
                          >
                            View
                          </button>
                        ) : key === "Is Verified" ? (
                          <span
                            style={{
                              color:
                                cell.toLowerCase() === "verified"
                                  ? "#4CAF50"
                                  : "#FF0000",
                              fontWeight: "bold",
                            }}
                          >
                            {cell}
                          </span>
                        ) : key === "Is PFActive" ? (
                          <span
                            style={{
                              color: cell === "Active" ? "#4CAF50" : "#FF0000",
                              fontWeight: "bold",
                            }}
                          >
                            {cell}
                          </span>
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
            setCurrentPage(0);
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
