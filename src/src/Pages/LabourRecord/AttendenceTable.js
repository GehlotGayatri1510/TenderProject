import React, { useState, useMemo } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import ReactToggle from "react-toggle";
import "react-toggle/style.css";

const GlobalFilter = ({ globalFilter, setGlobalFilter }) => {
  return <></>;
};

const AttendenceTable = ({ data, handleRowSelection, handleWorker }) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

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

  const columns = useMemo(
    () => [
          
      { Header: "RegNo", accessor: "LabourRegistrationNo" },
      { Header: "FormNo", accessor: "FormNo" },
      { Header: "FileNo", accessor: "FileNo" },
      { Header: "LabourName", accessor: "LabourName" },
      { Header: "DepartmentName", accessor: "DepartmentName" },
      { Header: "RelativeName", accessor: "FatherName" },
      { Header: "Total", accessor: "Total" },
      // {
      //   Header: "Photo", accessor: "AttPhoto",
      //   Cell: ({ value }) => (value ? <img src={`${API_WEB_URLS.IMAGEURL}${value}`} alt="Labour" style={{ width: "50px", height: "50px", borderRadius: "5px" }} /> : "No Photo")
      // },
      ...Array.from({ length: 31 }, (_, i) => ({
        Header: (i + 1).toString(),
        accessor: (i + 1).toString(),
      })),
      {
        Header: "VerifyByField",
        accessor: "App_Total",
      },
    ],
    []
  );

  return (
    <div style={{ overflowX: "auto" }}>
      <GlobalFilter
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
      />
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "20px",
        }}
      >
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                style={{
                  backgroundColor: "#f8d7da",
                  padding: "8px",
                  textAlign: "left",
                  border: "1px solid #ccc",
                }}
              >
                {column.Header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody style={{ backgroundColor: "#FAF4E2" }}>
          {paginatedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={rowIndex % 2 === 0 ? {  backgroundColor: "#FAF4E2" } : {}}
            >
              {columns.map((column, cellIndex) => (
                <td 
                  key={cellIndex}
                  style={{ padding: "8px", border: "1px solid #ccc",  backgroundColor: "#FAF4E2" }}
                >
                  {column.accessor === "AttPhoto"
                    ? column.Cell({ value: row[column.accessor] })
                    : row[column.accessor] || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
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
          Page {currentPage + 1} of {pageCount}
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

export default AttendenceTable;
