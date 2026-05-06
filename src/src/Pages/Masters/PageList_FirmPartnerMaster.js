import React, { useState, useEffect } from "react";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_FillListData } from "../../store/Functions";
import RCDisplayPage from "../../common/RCDisplayPage";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const PageList_FirmPartnerMaster = (props) => {
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);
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
  const obj = JSON.parse(localStorage.getItem("YesBank"));
  const modalTitle = "Firm PartnerMaster";
  const breadCrumbTitle = "Firm Partner Master";
  const breadcrumbItem = "Firm Partner Master";
  const rtPage_Add = "/AddFirmPartner";
  const rtPage_Edit = "/AddFirmPartner";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/FirmPartner_Master";
  const dispatch = useDispatch();

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setGridData,
      "gridDataSearch",
      API_URL + "/Id/0",
      setSearchKey,
      setSearchKeyArray
    );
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

  const btnAdd_onClick = (event, values) => {
    // props.history.push(`${rtPage_Add}`);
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
    
        <th style={thStyle}>1. Id</th>
        <th style={thStyle}>2. Partner Name</th>
        <th style={thStyle}>3. Firm Name</th>
      </>
    );
  };
  
  

  const renderGridBody = (formData, index) => {
   
  
    return (
      <>
     
        <td style={tdStyle}>{formData.Id}</td>
        <td style={tdStyle}>{formData.PName}</td>
        <td style={tdStyle}>{formData.FName}</td>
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


  const tableContainerStyle = {
    width: "95%",
    margin: "0 auto",
    border: "1px solid #ccc",
    borderCollapse: "collapse",
  };
  
  const thStyle = {
    backgroundColor: "#d2f4d2",
    color: "black",
    padding: "8px",
    textAlign: "left",
    border: "1px solid #ccc",
  };
  
  const tdStyle = {
    padding: "-10px -10px",
    textAlign: "left",
    border: "1px solid #ccc",
    backgroundColor: "#FAF4E2",
    minHeight: "40px", 
  };

  return (
    <div className="page-content">
      <RCDisplayPage
        SearchKeyArray={SearchKeyArray}
        currentPage={currentPage}
        searchKey={searchKey}
        Isbreadcrumb={true}
        breadCrumbTitle={breadCrumbTitle}
        breadcrumbItem={breadcrumbItem}
        obj={obj}
        isSearchBox={true}
        isSNo={false}
        isCheckBox={false}
        isViewDetails={false}
        gridData={filteredData}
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
        // toggleDeleteConfirm={toggleDeleteConfirm}
        // toggleDeleteSuccess={toggleDeleteSuccess}
        btnDelete_onClick={btnDelete_onClick}
        isOpenModal={modal}
        modalTitle={modalTitle}
        selectedFormData={selectedFormData}
        modalBody={renderModalBody}
        // togglemodal={togglemodal}
        isAdd={true}
        // isEdit={true}
        // isDelete={true}
        isPagination={true}
      />
    </div>
  );
};

export default PageList_FirmPartnerMaster;
