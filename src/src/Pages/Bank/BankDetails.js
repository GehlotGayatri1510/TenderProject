import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Fn_GetReport, Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import TenderTable from "./TenderTable";
import { Input, Label, Modal, ModalHeader, ModalBody, ModalFooter, Button, Form, FormGroup, Table } from "reactstrap";

const BankDetails = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [tenderArray1, setTenderArray1] = useState([]);
  const [modal, setModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [modalTitle, setModalTitle] = useState("");
  const [currentAction, setCurrentAction] = useState(""); // To track which action was clicked

  const [state, setState] = useState({
    id: 0,
    F_FirmMaster: "",
    Name: "",
    FromDate: "",
    ToDate: "",
    FirmArray: [],
    isProgress: true,
  });
 
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/firmmaster`;
  const API_URL_GET = `${API_WEB_URLS.GetAllBankBalance}/0/token`;
  const API_URL_GET1 = `${API_WEB_URLS.GetBankDetails}/0/token`;

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "FirmArray",
      `${API_URL1}/Id/0`
    )
  }, [dispatch]);

   
  useEffect(() => {   
      const vformData = new FormData();
      vformData.append("FromDate", '01-01-2000');
      vformData.append("ToDate", '01-01-2000' );

      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
     
  }, [state.FromDate, state.ToDate, dispatch]); 

  const toggle = () => setModal(!modal);

  const handleAddBalance = (row) => {
    setSelectedRow(row);
    setModalTitle("Add Balance Details");
    setCurrentAction("addBalance");
    const vformData = new FormData();
    vformData.append("Id", row.Id);
    vformData.append("Type", "Dr");
    
    Fn_GetReport(
      dispatch,
      (response) => {
        setTenderArray1(response);
        toggle();
      },
      "tenderData",
      API_URL_GET1,
      { arguList: { id: row.Id, formData: vformData } },
      true
    );
  };

  const handleLessBankCharges = (row) => {
    setSelectedRow(row);
    setModalTitle("Less Bank Charges Details");
    setCurrentAction("lessCharges");
    const vformData = new FormData();
    vformData.append("Id", 0);
    
    Fn_GetReport(
      dispatch,
      (response) => {
        setTenderArray1(response);
        toggle();
      },
      "tenderData",
      API_URL_GET1,
      { arguList: { id: row.Id, formData: vformData } },
      true
    );
  };

  const handleBankWithdraw = (row) => {
    setSelectedRow(row);
    setModalTitle("Bank Withdraw Details");
    setCurrentAction("bankWithdraw");
    const vformData = new FormData();
    vformData.append("Type", "Cr");
    vformData.append("Id", row.Id);
    
    Fn_GetReport(
      dispatch,
      (response) => {
        setTenderArray1(response);
        toggle();
      },
      "tenderData",
      API_URL_GET1,
      { arguList: { id: row.Id, formData: vformData } },
      true
    );
  };

  const renderModalContent = () => {
    if (!tenderArray1.length) return <div className="text-center">No data available</div>;

    return (
      <Table bordered hover>
        <thead>
          <tr>
            {/* <th>Voucher No</th> */}
            <th>Date</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {tenderArray1.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {/* <td>{row.VoucherNo}</td> */}
              <td>{row.VoucherDate}</td>
              <td>{row.Amount?.toFixed(2)}</td>
              <td style={{ 
                color: row.Type === 'Cr' ? 'green' : 'red',
                fontWeight: 'bold'
              }}>
                {row.Type}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  };
 
  return (
    <div style={{marginTop : "20px"}}>
      <Breadcrumbs title="BANK DETAILS" breadcrumbItem="BANK DETAILS" />

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#3D3BF3"
          SerialNoColor="#A2D2DF"
          handleAddBalance={handleAddBalance}
          handleLessBankCharges={handleLessBankCharges}
          handleBankWithdraw={handleBankWithdraw} 
        />
      )}

      <Modal isOpen={modal} toggle={toggle} size="lg">
        <ModalHeader toggle={toggle}>{modalTitle}</ModalHeader>
        <ModalBody>
          {renderModalContent()}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggle}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default BankDetails;
