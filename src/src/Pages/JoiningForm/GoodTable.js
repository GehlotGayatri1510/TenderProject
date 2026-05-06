import React, { useState, useEffect, useMemo } from "react";
import {
  Row,
  Col,
  Button,
  FormControl,
  Table,
  Spinner,
  Modal,
} from "react-bootstrap";
import {
  useTable,
  usePagination,
  useGlobalFilter,
  useSortBy,
} from "react-table";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import { Container } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import Select from "react-select";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";

const GoodTable = ({ gridData }) => {
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    FillArray1: [],
    formData: {},
    OtherDataScore: [],
    isProgress: true,
  });

  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const API_URL = API_WEB_URLS.MASTER + "/0/token/StaffMaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/SelectedStaff";
  const API_URL_SAVE = `${API_WEB_URLS.SupervisorL}/0/token`;

  const breadCrumbTitle = "Customer Master";
  const breadcrumbItem = "Customer Master";
  const rtPage_Add = "/AddCustomer";
  const rtPage_Edit = "/EditCustomer";

  // Add new state for tracking which rows have visible select inputs
  const [visibleSelects, setVisibleSelects] = useState({});
  const [selectedStaff, setSelectedStaff] = useState({});

  // Add new state for modal
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0");
      setLoading(false);
    };

    fetchData();
  }, [dispatch, API_URL]);

  const btnAddOnClick = () => {
    navigate(rtPage_Add, { state: { Id: 0 } });
  };

  const btnEditOnClick = (Id) => {
    navigate(rtPage_Edit, { state: { Id } });
  };
  const btnShowStaff = (Id) => {
    Fn_FillListData(dispatch, setState, "FillArray1", API_URL1 + "/Id/" + Id);
    setShowModal(true);
  };

  const btnSaveOnClick = async (row) => {
    const selectedStaffIds =
      selectedStaff[row.Id]?.map((staff) => staff.value).join(",") || "";

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", selectedStaffIds);
    formData.append("UserId", obj.Id);
    formData.append("F_TenderFileMaster", row.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_SAVE,
      true,
      "TenderRun",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const data = useMemo(() => gridData || [], [gridData]);

  const columns = useMemo(
    () => [
      {
        Header: "Sr.No",
        Cell: ({ row }) => row.index + 1,
      },
      {
        Header: "Partner",
        accessor: "Partner",
      },
      {
        Header: "Firm",
        accessor: "Firm",
      },
      {
        Header: "Post",
        accessor: "Post",
      },
      {
        Header: "FileNo",
        accessor: "FileNo",
      },
      {
        Header: "FormNo",
        accessor: "FormNo",
      },
      {
        Header: "Location",
        accessor: "Location",
      },
      {
        Header: "Department",
        accessor: "Department",
      },
      {
        Header: "WorkType",
        accessor: "WorkType",
      },
      {
        Header: "WORKSTATUS",
        accessor: "WORKSTATUS",
      },
      {
        Header: "TenderStartDate",
        accessor: "TenderStartDate",
      },

      {
        Header: "TenderEndDate",
        accessor: "TenderEndDate",
      },

      {
        Header: "Show",
        Cell: ({ row }) => (
          <div className="d-flex flex-column gap-2">
            <Button
              style={{
                padding: "5px 15px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                width: "100px",
              }}
              onClick={() => {
                // Set all rows to false first, then toggle the current row
                setVisibleSelects((prev) => {
                  const allHidden = Object.keys(prev).reduce(
                    (acc, key) => ({
                      ...acc,
                      [key]: false,
                    }),
                    {}
                  );
                  return {
                    ...allHidden,
                    [row.original.Id]: !prev[row.original.Id],
                  };
                });
              }}
            >
              {visibleSelects[row.original.Id] ? "Hide" : "Show"}
            </Button>

            {visibleSelects[row.original.Id] && (
              <>
                <Select
                  isMulti
                  options={
                    state.FillArray.length > 0 &&
                    state.FillArray.map((staff) => ({
                      value: staff.Id,
                      label: staff.Name,
                    }))
                  }
                  onChange={(selectedOptions) => {
                    setSelectedStaff((prev) => ({
                      ...prev,
                      [row.original.Id]: selectedOptions,
                    }));
                  }}
                  className="basic-multi-select"
                  classNamePrefix="select"
                  value={selectedStaff[row.original.Id] || []}
                  styles={{
                    control: (baseStyles) => ({
                      ...baseStyles,
                      backgroundColor: "black",
                      color: "white",
                    }),
                    option: (baseStyles, state) => ({
                      ...baseStyles,
                      backgroundColor: state.isFocused ? "#333" : "black",
                      color: "white",
                    }),
                    menu: (baseStyles) => ({
                      ...baseStyles,
                      backgroundColor: "black",
                    }),
                    multiValue: (baseStyles) => ({
                      ...baseStyles,
                      backgroundColor: "white",
                    }),
                    multiValueLabel: (baseStyles) => ({
                      ...baseStyles,
                      color: "black",
                    }),
                    singleValue: (baseStyles) => ({
                      ...baseStyles,
                      color: "white",
                    }),
                    input: (baseStyles) => ({
                      ...baseStyles,
                      color: "white",
                    }),
                  }}
                />
                <Button
                  style={{
                    padding: "5px 15px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    btnSaveOnClick(row.original);
                  }}
                >
                  Save
                </Button>
              </>
            )}
          </div>
        ),
      },
      {
        Header: "Show  Staff",
        Cell: ({ row }) => (
          <Button
            style={{
              padding: "5px 15px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
            onClick={() => btnShowStaff(row.original.Id)}
          >
            Show Staff
          </Button>
        ),
      },

     
    ],
    [state.FillArray, visibleSelects, selectedStaff]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize, globalFilter },
    setGlobalFilter,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 10 },
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  // Add Modal component before the return statement
  const StaffModal = () => (
    <Modal show={showModal} onHide={() => setShowModal(false)}>
      <Modal.Header
        style={{ backgroundColor: "#C6EBC5", color: "white" }}
        closeButton
      >
        <Modal.Title>Staff List</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th style={{ backgroundColor: "#f8d7da" }}>ID</th>
              <th style={{ backgroundColor: "#f8d7da" }}>Name</th>
            </tr>
          </thead>
          <tbody>
            {state.FillArray1.map((staff) => (
              <tr key={staff.Id}>
                <td>{staff.Id}</td>
                <td>{staff.Name}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowModal(false)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div>
      <Container fluid={true}>
        {/* <Breadcrumbs title={breadCrumbTitle} breadcrumbItem={breadcrumbItem} /> */}

   <div style={{ overflowX: "auto", width: "100%" }}>
  <Table >
  <thead>
  {/* Row showing column numbers */}
  <tr style={{  backgroundColor: "#c3e6cb", }}>
    {columns.map((_, index) => (
      <th
        key={`num-${index}`}
        style={{
          textAlign: "center",
          padding: "10px",
          fontWeight: "bold",
          backgroundColor: "#c3e6cb",
          border: "1px solid #ccc",
        }}
      >
        {index + 1}
      </th>
    ))}
  </tr>

  {/* Actual header row */}
  {headerGroups.map((headerGroup, headerGroupIndex) => (
    <tr {...headerGroup.getHeaderGroupProps()} key={headerGroupIndex}>
      {headerGroup.headers.map((column, columnIndex) => (
        <th
          {...column.getHeaderProps(column.getSortByToggleProps())}
          key={columnIndex}
          style={{
            backgroundColor: "#f8d7da",
            padding: "10px",
            whiteSpace: "nowrap",
            border: "1px solid #ccc",
          }}
        >
          {column.render("Header")}
          <span>
            {column.isSorted
              ? column.isSortedDesc
                ? " 🔽"
                : " 🔼"
              : ""}
          </span>
        </th>
      ))}
    </tr>
  ))}
</thead>

<tbody {...getTableBodyProps()}>
  {page.map((row, rowIndex) => {
    prepareRow(row);
    return (
      <tr
        {...row.getRowProps()}
        key={rowIndex}
        style={{
          backgroundColor: "#FAF4E2", // Row background
        }}
      >
        {row.cells.map((cell, cellIndex) => (
          <td
            {...cell.getCellProps()}
            key={cellIndex}
            style={{
              padding: "8px",
              borderBottom: "1px solid #FAF4E2",
              whiteSpace: "nowrap",
              backgroundColor : "#FAF4E2",
              border: "1px solid #ccc",
            }}
          >
            {cell.render("Cell")}
          </td>
        ))}
      </tr>
    );
  })}
</tbody>

  </Table>
</div>


        <Row className="mt-2">
          <Col>
            <Button
              style={{
                backgroundColor: "#c3e6cb",
                color: "black",
                border: "none",
              }}
              onClick={() => gotoPage(0)}
              disabled={!canPreviousPage}
            >
              {"<<"}
            </Button>{" "}
            <Button
              style={{
                backgroundColor: "#c3e6cb",
                color: "black",
                border: "none",
              }}
              onClick={() => previousPage()}
              disabled={!canPreviousPage}
            >
              {"<"}
            </Button>{" "}
            <Button
              style={{
                backgroundColor: "#c3e6cb",
                color: "black",
                border: "none",
              }}
              onClick={() => nextPage()}
              disabled={!canNextPage}
            >
              {">"}
            </Button>{" "}
            <Button
              style={{
                backgroundColor: "#c3e6cb",
                color: "black",
                border: "none",
              }}
              onClick={() => gotoPage(pageCount - 1)}
              disabled={!canNextPage}
            >
              {">>"}
            </Button>{" "}
            <span>
              Page{" "}
              <strong>
                {pageIndex + 1} of {pageOptions.length}
              </strong>{" "}
            </span>
            <span>
              | Go to page:{" "}
              <input
                type="number"
                defaultValue={pageIndex + 1}
                onChange={(e) => {
                  const page = e.target.value ? Number(e.target.value) - 1 : 0;
                  gotoPage(page);
                }}
                style={{ width: "200px" }}
              />
            </span>{" "}
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
              }}
            >
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Show {pageSize}
                </option>
              ))}
            </select>
          </Col>
        </Row>
        <StaffModal />
      </Container>
    </div>
  );
};

export default GoodTable;
