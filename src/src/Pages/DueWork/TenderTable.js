import React, { useState } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const TenderTable = ({
  data,
  headerBgColor,
  SerialNoColor,
  handleRowSelection,
  handleWorker,
  toggleView,
  toggleAdd,
  handleView,
  toggleView1,
  toggleView2,
  handleAmount,
  toggleViewAmt,
  toggleModal,
  toggleBank,
  handleLedger,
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
      overflowX: "auto", // Enable horizontal scrolling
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
      padding: "8px",
      textAlign: "left",
      border: "1px solid #ccc",
      backgroundColor: "#FAF4E2",
    },
    trEven: {
      backgroundColor: "#f2f2f2",
    },
    numberRow: {
      backgroundColor: SerialNoColor, // Set background color for the number row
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
              {/* Number row */}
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
                        {index == 0 ? "select" : index}{" "}
                        {/* Display number above heading */}
                      </th>
                    ))}
                  </>
                )}
              </tr>

              {/* Column headers */}
              <tr>
                <th style={styles.th}></th>
                {data.length > 0 && (
                  <>
                    {Object.keys(data[0]).map((key) =>
                      key == "Id" ? null : (
                        <th style={styles.th} key={key}>
                          {key == "F_LedgerMaster" ? (
                            <></>
                          ) : key == "LedgerName" ? (
                            <></>
                          ) : (
                            key
                          )}{" "}
                          {/* Actual column header */}
                        </th>
                      )
                    )}
                  </>
                )}
              </tr>
            </thead>

            {/* Table body */}
            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr
                  style={rowIndex % 2 === 0 ? styles.trEven : null}
                  key={rowIndex}
                >
                  <td style={styles.td}>
                    <input
                      type="checkbox"
                      checked={paginatedData[rowIndex].Select}
                      onChange={() => handleRowSelection(rowIndex)}
                    />
                  </td>
                  {Object.entries(row).map(([key, cell], cellIndex) =>
                    key == "Id" ? null : (
                      <td style={styles.td} key={cellIndex}>
                        {/* Render a checkbox for SELECT column */}
                        {key == "Select" ? (
                          <input
                            type="checkbox"
                            checked={cell}
                            onChange={() => handleRowSelection(rowIndex)}
                          />
                        ) : key == "TENDER COPY SCAN" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["TENDER COPY SCAN"]}
                            target="_blank"
                          >
                            View File
                          </a>
                        ) : key == "TENDER SEARCH FORM" ? (
                          <a
                            href={
                              API_WEB_URLS.IMAGEURL + row["TENDER SEARCH FORM"]
                            }
                            target="_blank"
                          >
                            View File
                          </a>
                        ) : key == "SCAN VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["SCAN VIEW"]}
                            target="_blank"
                          >
                            View File
                          </a>
                        ) : key == "Worker" ? (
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
                            {row.Worker}
                          </button>
                        ) : key == "VIEW WORK START FORM" ? (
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
                            Open
                          </button>
                        ) : key == "EMD_AMOUNT" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleView1(row)}
                          >
                            {row["EMD_AMOUNT"]}
                          </button>
                        ) : key == "PROCESSING_FEES" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleView1(row)}
                          >
                            {row["PROCESSING_FEES"]}
                          </button>
                        ) : key == "TENDER_FEES" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleView1(row)}
                          >
                            {row["TENDER_FEES"]}
                          </button>
                        ) : // ): key == "RECEIVED AMOUNT IN BANK" ? (
                        //   <button onClick= {() => toggleView2(row)}>
                        //    {row['RECEIVED AMOUNT IN BANK']}
                        //   </button>
                        // )

                        key == "F_LedgerMaster" ? (
                          <></>
                        ) : key == "LedgerName" ? (
                          <></>
                        ) : key == "AMOUNT" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleAmount(row)}
                          >
                            {/* {row.Amount} */}
                            {row["AMOUNT"]}
                          </button>
                        ) : key == "EMD AMT" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleAmount(row)}
                          >
                            {row["EMD AMT"]}
                          </button>
                        ) : key == "PROCESSING Fees" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleAmount(row)}
                          >
                            {row["PROCESSING Fees"]}
                          </button>
                        ) : key == "TENDER Fees" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleAmount(row)}
                          >
                            {row["TENDER Fees"]}
                          </button>
                        ) : key == "TotalAmount" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleViewAmt(row)}
                          >
                            {row.TotalAmount}
                          </button>
                        ) : key == "SECURITY_DEPOSIT2" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => handleAmount(row)}
                          >
                            {row["SECURITY_DEPOSIT2"]}
                          </button>
                          // ) : key === "NEFT" ? (
                          //   <button
                          //     style={{
                          //       padding: "5px 15px",
                          //       backgroundColor: "#4CAF50",
                          //       color: "white",
                          //       border: "none",
                          //       borderRadius: "4px",
                          //       cursor: "pointer",
                          //     }}
                          //     onClick={() => toggleBank(row)}
                          //   >
                          //     Open
                          //   </button>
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
                          ) : key == "FILE" ? (
                            <a
                              href={API_WEB_URLS.IMAGEURL + row["FILE"]}
                              target="_blank"
                            >
                              View File
                            </a>
                          ) : key == "TIMER" ? (
                            <CountdownTimer targetDate={row.TIMER} />
                          ) : (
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
