import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Col, Row } from "reactstrap";
import { useDispatch } from "react-redux";
import ReactToggle from "react-toggle"; // Add this import if not already available
import 'react-toggle/style.css'; // Import the default toggle switch styles
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_AddEditData, Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import RCDisplayPage from "../../common/RCDisplayPage";
import { useNavigate } from "react-router-dom";

const Reports_StaffDetails = (props) => {
  const navigate = useNavigate();

  const [modal, setModal] = useState(false);
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    formData: {},
    gridData:[],
    OtherDataScore: [],
    isProgress: true,
  });
  const [selectedFormData, setSelectedFormData] = useState({});
  const [gridData, setGridData] = useState([]);
  const [confirm_alert, setConfirmAlert] = useState(false);
  const [success_dlg, setSuccessDlg] = useState(false);
  const [dynamic_title, setDynamicTitle] = useState("");
  const [dynamic_description, setDynamicDescription] = useState("");
  const [SearchKeyArray, setSearchKeyArray] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const obj = JSON.parse(localStorage.getItem("authUser"));
  const modalTitle = "Post Group Master";
  const breadcrumbItem = "Post Group Master";
  const rtPage_Add = "/AddPostGroup";
  const rtPage_Edit = "/EditPostGroup";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/PostGroupMaster";
  const API_URL_SAVE = `ctlGetStaffDetails/0/token`;
  const dispatch = useDispatch();

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0");
  }, []);

  useEffect(() => {
    setFilteredData([...gridData]);
  }, [gridData]);

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();

    const filteredData = gridData.filter((item) => {
      const searchKeyValue = item[searchKey]?.toLowerCase();
      return searchKeyValue?.includes(searchValue);
    });

    setFilteredData(filteredData);
    setCurrentPage(1);
  };

  const handleSearchKey = (item) => {
    setSearchKey(item);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const validationSchema = Yup.object({
    F_PostMaster: Yup.string().required("Post Master is required"),
    FromDate: Yup.date().required("From Date is required"),
    ToDate: Yup.date().required("To Date is required"),
    IsActive: Yup.boolean().required("Active status is required"),
  });

  const handleSubmit = (values) => {
    const formData = new FormData();
    formData.append("F_PostMaster", values.F_PostMaster);
    formData.append("FromDate", values.FromDate);
    formData.append("ToDate", values.ToDate);
    formData.append("IsActive", values.IsActive ); // Convert boolean to numeric

    Fn_GetReport(
      dispatch,
      setState,
      "gridData",
      API_URL_SAVE,
      { arguList: { id: 0, formData: formData } },
      true
    );
  };

  const btnAdd_onClick = (event, values) => {
    navigate(rtPage_Add, { state: { Id: 0 } });
  };

  const btnEdit_onClick = (e, formData) => {
    e.preventDefault();
    navigate(rtPage_Edit, { state: { Id: formData.Id } });
  };

  const btnDelete_onClick = (formData) => {
    // Fn_DeleteData(obj, formData.Id, API_URL, `${API_URL}/Id/0`);
  };

  const renderGridHeader = () => {
    return (
      <>
        <th>Name</th>
        <th>PostName</th>
        <th>FatherName</th>
        <th>DOB</th>
        <th>JoiningDate</th>
        <th>LeftDate</th>
        <th>TimePeriod</th>
        <th>MobileNo</th>
        <th>EmailId</th>
        <th>PerAddress</th>
        <th>TempAddress</th>
        <th>AadhaarNo</th>
        <th>BankAccountNo</th>
       
      </>
    );
  };

  const renderGridBody = (formData) => {
    return (
      <>
        <td>{formData.Name}</td>
        <td>{formData.PostName}</td>
        <td>{formData.FatherName}</td>
        <td>{formData.DOB}</td>
        <td>{formData.JoiningDate}</td>
        <td>{formData.LeftDate}</td>
        <td>{formData.TimePeriod}</td>
        <td>{formData.MobileNo}</td>
        <td>{formData.EmailId}</td>
        <td>{formData.PerAddress}</td>
        <td>{formData.TempAddress}</td>
        <td>{formData.AadhaarNo}</td>
        <td>{formData.BankAccountNo}</td>
      
      </>
    );
  };

  const renderModalBody = (selectedFormData) => {
    return (
      <>
        <p className="mb-4"></p>
      </>
    );
  };

  return (
    <div className="page-content">
      <Formik
        initialValues={{
          ...state.formData,
          IsActive: state.formData.IsActive || false, // Ensure default value for IsActive
        }}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ setFieldValue, values }) => (
          <Form className="form-horizontal">
            <Row>
              <Col lg="1" className="mb-3">
                <label htmlFor="FromDate" className="form-label">From Date</label>
              </Col>
              <Col lg='2'>
                <Field className="form-control" type="date" name="FromDate" />
                <ErrorMessage name="FromDate" component="div" className="text-danger" />
              </Col>
              <Col lg="1" className="mb-3">
                <label htmlFor="ToDate" className="form-label">To Date</label>
              </Col>
              <Col lg='2'>
                <Field className="form-control" type="date" name="ToDate" />
                <ErrorMessage name="ToDate" component="div" className="text-danger" />
              </Col>
              <Col lg="1" className="mb-3">
                <label htmlFor="F_PostMaster" className="form-label">Post Master</label>
              </Col>
              <Col lg='2'>
                <Field
                  className="form-control"
                  as="select"
                  name="F_PostMaster"
                >
                  <option value="">Select Post Master</option>
                  {state.FillArray.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_PostMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
              <Col lg="1" className="mb-3">
                <label htmlFor="IsActive" className="form-label">Active</label>
              </Col>
              <Col lg='2'>
                <ReactToggle
                  checked={values.IsActive}
                  onChange={() => setFieldValue('IsActive', !values.IsActive)}
                />
                <ErrorMessage name="IsActive" component="div" className="text-danger" />
              </Col>
            </Row>
            <button type="submit" className="btn btn-primary btn-block">
              Submit
            </button>
          </Form>
        )}
      </Formik>
      <RCDisplayPage
        SearchKeyArray={SearchKeyArray}
        currentPage={currentPage}
        searchKey={searchKey}
        Isbreadcrumb={false}
        obj={obj}
        isSearchBox={false}
        isSNo={false}
        isCheckBox={false}
        isViewDetails={false}
        gridData={state.gridData}
        gridHeader={renderGridHeader}
        gridBody={renderGridBody}
        handleSearchKey={handleSearchKey}
        handleSearchChange={handleSearchChange}
        handlePageChange={handlePageChange}
        btnAdd_onClick={btnAdd_onClick}
        btnEdit_onClick={btnEdit_onClick}
        confirm_alert={confirm_alert}
        success_dlg={success_dlg}
        dynamic_title={dynamic_title}
        dynamic_description={dynamic_description}
        btnDelete_onClick={btnDelete_onClick}
        isOpenModal={modal}
        modalTitle={modalTitle}
        selectedFormData={selectedFormData}
        modalBody={renderModalBody}
        isAdd={false}
        isEdit={true}
        isDelete={true}
        isPagination={true}
      />
    </div>
  );
};

export default Reports_StaffDetails;
