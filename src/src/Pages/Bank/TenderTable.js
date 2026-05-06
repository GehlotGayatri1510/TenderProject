import React, { useState, useMemo } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import CountdownTimer from "../TenderRunSecurityDeposit/CountDown";
import { Button } from "reactstrap";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const TenderTable = ({
  data,
  headerBgColor,
  SerialNoColor,
  handleLessBankCharges,
  handleBankWithdraw,
  handleAddBalance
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

  // Calculate totals for specific columns
  const totals = useMemo(() => {
    const columnsToSum = [
      "OpeningBalance",
      "AddBalance",
      "AddReturnBalance",
      "TotalBalance",
      "LessBankCharges",
      "BankWithdraw",
      "TotalWithDrawal",
      "TotalClosingBalance",
    ];

    return columnsToSum.reduce((acc, column) => {
      acc[column] = filteredData.reduce((sum, row) => sum + (row[column] || 0), 0);
      return acc;
    }, {});
  }, [filteredData]);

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
                <th style={{ ...styles.th, backgroundColor: "#C6EBC5", textAlign: "center" }}>0</th>
                {data.length > 0 &&
                  Object.keys(data[0])
                    .filter((key) => key !== "Id")
                    .map((_, index) => (
                      <th
                        key={`num-${index}`}
                        style={{ ...styles.th, textAlign: "center", backgroundColor: "#C6EBC5" }}
                      >
                        {index + 1}
                      </th>
                    ))}
              </tr>
              <tr>
                <th style={styles.th}>S. No</th>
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
                <tr
                  style={rowIndex % 2 === 0 ? styles.trEven : null}
                  key={rowIndex}
                >
                  <td style={styles.td}>{currentPage * pageSize + rowIndex + 1}</td>
                  {Object.entries(row)
                    .filter(([key]) => key !== "Id")
                    .map(([key, cell], cellIndex) => (
                      <td
                        style={{
                          ...styles.td,
                          ...(key === "AddBalance" || key === "AddReturnBalance"
                            ? styles.greenBackground
                            : key === "BankWithdraw" || key === "LessBankCharges"
                            ? styles.redBackground
                            : {}),
                        }}
                        key={cellIndex}
                      >
                        {key === "WORK ORDER VIEW" ? (
                          <a
                            href={API_WEB_URLS.IMAGEURL + row["WORK ORDER VIEW"]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View File
                          </a>
                        ) : key === "AddBalance" ? (
                          <Button
                            color="success"
                            size="sm"
                            onClick={() => handleAddBalance(row)}
                            style={{ width: '100%' }}
                          >
                            {cell}
                          </Button>
                        ) : key === "LessBankCharges" ? (
                          <Button
                            color="danger"
                            size="sm"
                            onClick={() => handleLessBankCharges(row)}
                            style={{ width: '100%' }}
                          >
                            {cell}
                          </Button>
                        ) : key === "BankWithdraw" ? (
                          <Button
                            color="danger"
                            size="sm"
                            onClick={() => handleBankWithdraw(row)}
                            style={{ width: '100%' }}
                          >
                            {cell}
                          </Button>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                </tr>
              ))}

              {/* Totals Row */}
              <tr>
                <td style={{ ...styles.td, fontWeight: "bold" }}>Totals</td>
                {data.length > 0 &&
                  Object.keys(data[0])
                    .filter((key) => key !== "Id")
                    .map((key) => (
                      <td
                        style={{
                          ...styles.td,
                          fontWeight: "bold",
                          ...(key === "AddBalance" || key === "AddReturnBalance"
                            ? styles.greenBackground
                            : key === "BankWithdraw" || key === "LessBankCharges"
                            ? styles.redBackground
                            : {}),
                        }}
                        key={key}
                      >
                        {totals[key] || ""}
                      </td>
                    ))}
              </tr>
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
