import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import BankDetails from "./BankDetails";
import CreateBank from "./CreateBank";
import BankLedger from "./BankLedger";
import { Label, Input, Row, Col } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const BankAllSearch = () => {
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);

  const [state, setState] = useState({
    F_LedgerGroupMaster: "",
    F_PostMaster: "",
    ParticularArray: [],
    BankArray: [],
    F_YearMaster: 0, // Add default value for F_YearMaster
  });

  // Define API URLs
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/PostMaster`;

  // Fetch ParticularArray on component mount
  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "ParticularArray",
      `${API_URL2}/TBL.F_PostGroupMaster/3`
    );
  }, [dispatch]);

   
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (name === "F_PostMaster") { 
      const formData = new FormData();
      formData.append("F_PostMaster", value);
      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        { arguList: { id: 0, formData } },
        true
      );
    }
  };

  return (
    <div style={{ marginTop: "70px" }}>
      
      <div style={{ marginBottom: "-20px" }}>
        <Breadcrumbs title="BANK ALL SEARCH" breadcrumbItem="BANK ALL SEARCH" />
      </div>
  
      <div
        style={{
          paddingRight: "300px",
          paddingLeft: "300px",
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          color: "black",
          marginBottom: "-5px",
          marginTop: "20px",
        }}
      >
        <Row>
          <Col>
            <Label for="SelectParticular">PARTICULAR</Label>
            <Input
              type="select"
              id="SelectParticular"
              name="F_PostMaster"
              value={state.F_PostMaster}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state.ParticularArray?.map((data) => (
                <option key={data.Id} value={data.Id}>
                  {data.Name}
                </option>
              ))}
            </Input>
          </Col>
        </Row>
      </div>

      {state.F_PostMaster === "58" && (
        <BankDetails tenderArray={tenderArray} HeaderState={state} />
      )}
      {state.F_PostMaster === "59" && (
        <BankLedger tenderArray={tenderArray} HeaderState={state} />
      )}
    </div>
  );
};

export default BankAllSearch;