import React, { useState, useMemo } from "react";
import ReactToggle from "react-toggle";
import "react-toggle/style.css";

// Custom global filter component
const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const NewTable = ({
  data,
  SerialNoColor,
  handleRowSelection,
  handleLabour,
  toggleModal,
  handleLock,
  toggleBank,
  handleWorker,
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalValue, setModalValue] = useState("");

  // Filter data based on global filter
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) => {
      if (value === null || value === undefined) return false;
      return value
        .toString()
        .toLowerCase()
        .includes(globalFilter.toLowerCase());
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
    buttonRed: {
      backgroundColor: "red",
      color: "white",
      border: "none",
      padding: "5px 10px",
      cursor: "pointer",
    },
    buttonGreen: {
      backgroundColor: "green",
      color: "white",
      border: "none",
      padding: "5px 10px",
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
              <tr>
                <th style={styles.th}>SR. No</th>
                {data.length > 0 &&
                  Object.keys(data[0])
                    .filter(
                      (key) =>
                        key !== "ID" &&
                        key !== "Id" &&
                        key !== "F_AttMasterH" &&
                        key !== "F_LabourJoiningMaster"
                    )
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
                  <td style={styles.td}>
                    <input
                      type="checkbox"
                      checked={paginatedData[rowIndex].Select}
                      onChange={() => handleRowSelection(rowIndex)}
                    />
                  </td>
                  {Object.entries(row)
                    .filter(
                      ([key]) =>
                        key !== "ID" &&
                        key !== "Id" &&
                        key !== "F_AttMasterH" &&
                        key !== "F_LabourJoiningMaster"
                    )
                    .map(([key, cell], cellIndex) => (
                      <td style={styles.td} key={cellIndex}>
                        {cell === "A" ||
                        cell === "P (Normal)" ||
                        cell === "P (By photo)" ? (
                          <button
                            style={
                              cell === "A" ? styles.buttonRed : styles.buttonGreen
                            }
                            onClick={() => handleLabour(row)}
                          >
                            {cell}
                          </button>
                        ) : key === "Select" ? (
                          <input
                            type="checkbox"
                            checked={paginatedData[rowIndex].Select}
                            onChange={() => handleRowSelection(rowIndex)}
                          />
                        ) : key === "VerifyByOffice" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              setModalValue(row["VerifyByOffice"]);
                              setModalOpen(true);
                            }}
                          >
                            {row["VerifyByOffice"] || "Verify"}
                          </button>
                        ) : key === "IsLock" ? (
                          <ReactToggle
                            checked={Boolean(row.IsLock)}
                            onClick={() => handleLock(row)}
                          />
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
                        ) : key === "NEFT" ? (
                          <button
                            style={{
                              padding: "5px 15px",
                              backgroundColor: "#4CAF50",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleBank(row)}
                          >
                            Open
                          </button>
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
                            {row.Worker}
                          </button>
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
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "white",
            padding: "20px",
            border: "1px solid black",
            zIndex: 1000,
          }}
        >
          <h3>Add</h3>
          <input
            type="text"
            value={modalValue}
            onChange={(e) => setModalValue(e.target.value)}
          />
          <button
            style={{
              padding: "5px 15px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
            onClick={() => setModalOpen(false)}
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
};

export default NewTable;
