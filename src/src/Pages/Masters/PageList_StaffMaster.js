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
import { Fn_FillListData, Fn_AddEditData  } from "../../store/Functions";
import { useNavigate } from "react-router-dom";
import { Container } from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";

const PageList_StaffMaster = () => {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [state, setState] = useState({
     id: 0,
     formData: {},
     isProgress: true,
   });
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const breadCrumbTitle = "Current Staff Report";
  const breadcrumbItem = "Current Staff Report";
  const rtPage_Add = "/AddStaff";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/StaffMasterrrCurr";
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/User_JoiningForm/Id`;
  const API_URL_Left = `${API_WEB_URLS.UpdateStaff}/0/token`; 
 

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      Fn_FillListData(dispatch, setGridData, "gridData", API_URL + "/Id/0");
      setLoading(false);
    };

    fetchData();
  }, [dispatch, API_URL]);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setModalOpen(true);
  };
  
  const handleSubmit = () => {  
    //if (selectedId) {
     console.log('Id', selectedId);

      const obj = JSON.parse(localStorage.getItem("YesBank"));
      let formData = new FormData();
      formData.append("isLeft", true);
      formData.append("UserId", obj.Id);

        Fn_AddEditData(
          dispatch,
          setState,
          { arguList: { id: selectedId, formData: formData } },
          API_URL_Left,
          true,
          "memberid",
          navigate,
          '#'
        );
    //}
    setModalOpen(false);
  };

  const data = useMemo(() => gridData || [], [gridData]);

  const columns = useMemo(
    () => [
      {
        Header: "Serial No",
        accessor: (row, index) => index + 1,
        Cell: ({ cell }) => cell.value,
      },
      {
        Header: "Name",
        accessor: "Name",
      },
      {
        Header: "PostName",
        accessor: "PostName",
      },
      {
        Header: "RelativeName",
        accessor: "RelativeName",
      },
      {
        Header: "Relative Type",
        accessor: "Relative Type",
      },
      {
        Header: "JoiningDate",
        accessor: "JoiningDate",
      },
      {
        Header: "Photo",
        accessor: "Photo",
        Cell: ({ value }) => (
          value ? <img src= {`${API_WEB_URLS.IMAGEURL}${value}`} alt="Labour" style={{ width: "50px", height: "50px", borderRadius: "5px" }} /> : "No Photo"
        ),
      },
      {
        Header: "MobileNo",
        accessor: "MobileNo",
      },
      
      {
        Header: "AadharNo",
        accessor: "AadharNo",
      },
      {
        Header: "Aadhar",
        accessor: "Aadhar",
        Cell: ({ value }) =>
          value ? (
            <a
              href={`${API_WEB_URLS.IMAGEURL}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download
            </a>
          ) : (
            "No File"
          ),
      },
      {
        Header: "PoliceVerification",
        accessor: "PoliceVerification",
        Cell: ({ value }) =>
          value ? (
            <a
              href={`${API_WEB_URLS.IMAGEURL}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download
            </a>
          ) : (
            "No File"
          ),
      },
      {
        Header: "BankPassBook",
        accessor: "BankPassBook",
        Cell: ({ value }) =>
          value ? (
            <a
              href={`${API_WEB_URLS.IMAGEURL}${value}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download
            </a>
          ) : (
            "No File"
          ),
      },
      
      {
        Header: "Delete",
        Cell: ({ row }) => (
          <Button
            variant="danger"
            size="sm"
             onClick={() => handleDeleteClick(row.original.Id)}
          >
            Delete
          </Button>
        ),
      },
    ],
    []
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
    <div className="page-content">
      <Container fluid={true}>
        <Breadcrumbs title={breadCrumbTitle} breadcrumbItem={breadcrumbItem} />

        <Row className="mb-2">
          <Col md="4">
            <FormControl
              type="text"
              placeholder="Search"
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="mb-2"
            />
          </Col>
          
        </Row>

        <Table {...getTableProps()} responsive bordered striped>
          <thead>
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th {...column.getHeaderProps(column.getSortByToggleProps())}>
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
            {page.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </Table>

        {/* Pagination Controls */}
        <Row className="mt-2">
          <Col>
            <Button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
              {"<<"}
            </Button>{" "}
            <Button onClick={() => previousPage()} disabled={!canPreviousPage}>
              {"<"}
            </Button>{" "}
            <Button onClick={() => nextPage()} disabled={!canNextPage}>
              {">"}
            </Button>{" "}
            <Button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
              {">>"}
            </Button>{" "}
            <span>
              Page{" "}
              <strong>
                {pageIndex + 1} of {pageOptions.length}
              </strong>
            </span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              {[10, 20, 30, 40, 50].map((size) => (
                <option key={size} value={size}>
                  Show {size}
                </option>
              ))}
            </select>
          </Col>
        </Row>
      </Container>

      {/* Modal for Confirmation */}
      <Modal show={modalOpen} onHide={() => setModalOpen(false)} centered>
        <Modal.Body>
          <p>Are you sure you want to left this person?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleSubmit}>
            Left
          </Button>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PageList_StaffMaster;
