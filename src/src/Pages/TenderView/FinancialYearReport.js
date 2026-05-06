import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import "bootstrap/dist/css/bootstrap.min.css";
import TenderTable from "../Reports/TenderTable";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useNavigate, useLocation } from "react-router-dom";
import { Input, Row, Col, Label } from "reactstrap";

const FinancialYearReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    StartDate: "",
    EndDate: "",
  });

  const API_URL_GET = `${API_WEB_URLS.GetCompanyTenderWorkingReport}/0/token`;
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  
  useEffect(() => {
    if (state.StartDate && state.EndDate) {
      const vformData = new FormData();
      vformData.append("StartDate", state.StartDate);
      vformData.append("EndDate", state.EndDate);

      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  }, [state.StartDate, state.EndDate, dispatch]);  

  return (
    <div className="page-content">
      <div
        style={{
          paddingRight: "300px",
          paddingLeft: "300px",
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginBottom: "-5px",
        }}
      >
        <Row>
          <Col>
            <Label for="Select_SDate">START DATE</Label>
            <Input
              type="date"
              id="Select_SDate"
              name="StartDate"
              value={state.StartDate}
              onChange={handleChange}
            />
          </Col>

          <Col>
            <Label for="SelectDate">END DATE</Label>
            <Input
              type="date"
              id="SelectDate"
              name="EndDate"
              value={state.EndDate}
              onChange={handleChange}
            />
          </Col>
        </Row>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Breadcrumbs
          title="COMPANY TENDER WORKING REPORT"
          breadcrumbItem="COMPANY TENDER WORKING REPORT"
        />

        {tenderArray.length > 0 && (
          <TenderTable
            data={tenderArray}
             
          />
        )}
      </div>
    </div>
  );
};

export default FinancialYearReport;
