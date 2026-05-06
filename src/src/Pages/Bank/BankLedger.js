import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Fn_GetReport, Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { Col, Input, Label, Row } from "reactstrap";

const BankLedger = () => {
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    FromDate: "",
    ToDate: "",
    F_LedgerMaster: "",
    BankArray: [],
  });

  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/LedgerBankMaster`;
  const API_URL_GET = `${API_WEB_URLS.GetBankLedgerDetails}/0/token`;
  

 const handleChange = (e) => {
    const { name, value } = e.target;
  
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    
    if (name === "FromDate"  || name === "ToDate") { 
        Fn_FillListData(
          dispatch,
          setState,
          "BankArray",
          `${API_URL1}/TBL.F_LedgerGroupMaster/4`
        );
     
    }
   
    if (name === "F_LedgerMaster"  ) {
      const formData = new FormData();
      formData.append("FromDate", state.FromDate);
      formData.append("ToDate", state.ToDate);
      formData.append("F_LedgerMaster", value);

      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: formData } },
        true
      );
    }
  };
 
 
  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs title="BANK LEDGER" breadcrumbItem="BANK LEDGER" />

      <div>
        <Row>
          <Col style={{
          padding: "10px",
           
           
          color: "black",
          marginBottom: "5px",
        }}>
            <Label for="FromDate">FROM DATE</Label>
            <Input
              type="date"
              id="FromDate"
              name="FromDate"
              value={state.FromDate}
              onChange={handleChange}
            />
          </Col>

          <Col style={{
          padding: "10px",
           
          
          color: "black",
          marginBottom: "5px",
        }}>
            <Label for="ToDate">TO DATE</Label>
            <Input
              type="date"
              id="ToDate"
              name="ToDate"
              value={state.ToDate}
              onChange={handleChange}
            />
          </Col>

          <Col style={{
          padding: "10px",
          
        
          color: "black",
          marginBottom: "5px",
        }}>
            <Label for="SelectBank">BANK</Label>
            <Input
              type="select"
              id="SelectBank"
              name="F_LedgerMaster"
              value={state.F_LedgerMaster}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state.BankArray?.map((data) => (
                <option key={data.Id} value={data.Id}>
                {data.Name}
                </option>
              ))}
            </Input>
          </Col>
        </Row>
      </div>

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#3D3BF3"
          SerialNoColor="#A2D2DF"
        />
      )}
    </div>
  );
};
export default BankLedger;
