import React, { useState, useEffect } from "react";

import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_FillListData } from "../../store/Functions";
import RCDisplayPage from "../../common/RCDisplayPage";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const PageList_BankAccountMaster = (props) => {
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
  const obj = JSON.parse(localStorage.getItem("authUser"));
  const modalTitle = "Bank Account Master";
  const breadCrumbTitle = "Bank Account Master";
  const breadcrumbItem = "Bank Account Master";
  const rtPage_Add = "/CreateBank";
  const rtPage_Edit = "/CreateBank";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/ViewLedgerMaster";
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
    // Transform the data to group banks by firm
    const transformedData = gridData.map(item => {
      const bankDetails = item.BankDetails.split('\r\n')
        .filter(detail => detail.trim())
        .map(detail => {
          const bankInfo = detail.split(',').reduce((acc, curr) => {
            const [key, value] = curr.split(':').map(str => str.trim());
            acc[key] = value;
            return acc;
          }, {});
          
          return {
            BankId: bankInfo['BankId'] || '',
            BankName: bankInfo['BankName'] || '',
            IFSC: bankInfo['IFSC'] || '',
            AccountNo: bankInfo['A/C'] || '',
            Address: bankInfo['Address'] || '',
            Mobile: bankInfo['Mobile'] || ''
          };
        });

      return {
        Id: item.Id,
        Firm: item.Firm,
        Banks: bankDetails
      };
    });
    
    setFilteredData(transformedData);
  }, [gridData]);

  const handleSearchChange = (event) => {
    const searchValue = event.target.value.toLowerCase();
    const filteredData = gridData.map(item => {
      const bankDetails = item.BankDetails.split('\r\n')
        .filter(detail => detail.trim())
        .map(detail => {
          const bankInfo = detail.split(',').reduce((acc, curr) => {
            const [key, value] = curr.split(':').map(str => str.trim());
            acc[key] = value;
            return acc;
          }, {});
          
          return {
            BankId: bankInfo['BankId'] || '',
            BankName: bankInfo['BankName'] || '',
            IFSC: bankInfo['IFSC'] || '',
            AccountNo: bankInfo['A/C'] || '',
            Address: bankInfo['Address'] || '',
            Mobile: bankInfo['Mobile'] || ''
          };
        });

      return {
        Id: item.Id,
        Firm: item.Firm,
        Banks: bankDetails
      };
    }).filter(item => {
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
    const headers = [
      "S.No",   "Firm Name",
      "Bank ID", "Bank Name", "IFSC Code",
      "Account No", "Address", "Mobile No"
    ];
  
    const baseStyle = {
      padding: "10px",
      textAlign: "left",
      fontWeight: "bold",
      whiteSpace: "nowrap",
      border: "1px solid #dee2e6",
      minWidth: "200px",
      backgroundColor: "#f8d7da",
    };
  
    return (
      <>
        <tr style={{ backgroundColor: "#dfeff5" }}>
          {headers.map((_, idx) => (
            <th
              key={`num-${idx}`}
              style={{
                ...baseStyle,
                textAlign: "Left",
                backgroundColor: "#C6EBC5",
              }}
            >
              {idx + 1}
            </th>
          ))}
        </tr>
        <tr>
          {headers.map((title, idx) => (
            <th key={`head-${idx}`} style={baseStyle}>
              {title}
            </th>
          ))}
        </tr>
      </>
    );
  };
  
  
  const renderGridBody = (formData, index) => {
    const cellStyle = {
      padding: "10px",
      whiteSpace: "nowrap",
      border: "1px solid #dee2e6",
      minWidth: "200px",
      backgroundColor: "#FAF4E2",
      color: "#333",
    };
  
    const firmCellStyle = {
      ...cellStyle,
      fontWeight: "bold",
      backgroundColor: "#fdf7e9",
    };
  
    return formData.Banks.map((bank, bankIndex) => (
      <tr
        key={`${formData.Id}-${bank.BankId}-${bankIndex}`}
        style={{
          backgroundColor: index % 2 === 0 ? "#FAF4E2" : "#f6f9fc",
        }}
      >
        {bankIndex === 0 && (
          <>
            <td style={firmCellStyle} rowSpan={formData.Banks.length}>
              {index + 1}
            </td>
             
            <td style={firmCellStyle} rowSpan={formData.Banks.length}>
              {formData.Firm}
            </td>
          </>
        )}
        <td style={cellStyle}>{bank.BankId}</td>
        <td style={cellStyle}>{bank.BankName}</td>
        <td style={cellStyle}>{bank.IFSC}</td>
        <td style={cellStyle}>{bank.AccountNo}</td>
        <td style={cellStyle}>{bank.Address}</td>
        <td style={cellStyle}>{bank.Mobile}</td>
      </tr>
    ));
  };
  
  const renderModalBody = (selectedFormData) => {
    return (
      <>
        <p className="mb-4"></p>
      </>
    );
  };

  return (
    <div className="page-content" style={{ padding: '30px' }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        margin: '0 auto',
        maxWidth: '1400px',
        padding: '20px'
      }}>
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
          gridBody={(formData) => renderGridBody(formData, filteredData.indexOf(formData))}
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
        isAdd={true}
        isPagination={true}
      />
      </div>
    </div>
  );
};

export default PageList_BankAccountMaster;
