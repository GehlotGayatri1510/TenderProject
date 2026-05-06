import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import "bootstrap/dist/css/bootstrap.min.css";
import TenderTable from "./TenderTable";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Input, Row, Col, Label } from "reactstrap";

const TenderCopyView = () => {
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    PartnerArray: [],
    WorkTypeArray: [],
    FirmArray: [],
    YearArray: [],
    FirmPartnerArray: [],
    F_FirmMaster: null,
    F_PartnerMaster: null,
    F_WorkTypeMaster: null,
    Year: "",
  });

  const Year = [
    { Id: 1, Name: 2024 },
    { Id: 2, Name: 2025 },
    { Id: 3, Name: 2026 },
    { Id: 4, Name: 2027 },
    { Id: 5, Name: 2028 },
    { Id: 6, Name: 2029 },
    { Id: 7, Name: 2030 },
    { Id: 8, Name: 2031 },
  ];

  const API_URL_GET = `${API_WEB_URLS.GetTenderFileData}/0/token`;
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/WorkTypeMaster";
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "PartnerArray", `${API_URL5}/Id/0`);
  }, [dispatch]);

  useEffect(() => {
    console.log(tenderArray, "tenderArray");
  }, [tenderArray]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (name === "F_PartnerMaster") {
      Fn_FillListData(
        dispatch,
        setState,
        "FirmPartnerArray",
        `${API_URL6}/Id/${value}`
      );
    } else if (name === "F_FirmMaster") {
      Fn_FillListData(
        dispatch,
        setState,
        "WorkArray",
        `${API_URL1}/Id/${value}`
      );
    } else if (name === "Year") {
      setState((prevState) => ({
        ...prevState,
        YearArray: Year,
      }));
    } else if (name === "F_WorkTypeMaster") {
      let vformData = new FormData();
      vformData.append("F_FirmMaster", state.F_FirmMaster);
      vformData.append("F_PartnerMaster", state.F_PartnerMaster);
      vformData.append("Year", state.Year);
      vformData.append("F_WorkTypeMaster", value);

      Fn_GetReport(
        dispatch,
        setTenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: state.id, formData: vformData } },
        true
      );
    }
  };

  return (
    <div className="page-content">
      <div
        style={{
          paddingRight: "100px",
          paddingLeft: "100px",
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginBottom: "-5px",
        }}
      >
        <Row>
          <Col>
            <Label for="SelectPartner">PARTNER</Label>
            <Input
              type="select"
              id="SelectPartner"
              name="F_PartnerMaster"
              value={state.F_PartnerMaster || ""}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state.PartnerArray &&
                state.PartnerArray.map((data) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>

          <Col>
            <Label for="SelectFirm">FIRM</Label>
            <Input
              type="select"
              id="SelectFirm"
              name="F_FirmMaster"
              value={state.F_FirmMaster || ""}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state.FirmPartnerArray &&
                state.FirmPartnerArray.map((data) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>

          <Col>
            <Label for="Select_Year">YEAR</Label>
            <Input
              type="select"
              id="Select_Year"
              name="Year"
              value={state.Year || ""}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {Year.map((data) => (
                <option key={data.Id} value={data.Name}>
                  {data.Name}
                </option>
              ))}
            </Input>
          </Col>

          <Col>
            <Label for="SelectWork">WORK LIST</Label>
            <Input
              type="select"
              id="SelectWork"
              name="F_WorkTypeMaster"
              value={state.F_WorkTypeMaster || ""}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {state.WorkArray &&
                state.WorkArray.map((data) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>
        </Row>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Breadcrumbs
          title="TENDER COPY VIEW"
          breadcrumbItem="TENDER COPY VIEW"
        />

        {tenderArray.length > 0 && <TenderTable data={tenderArray} />}
      </div>
    </div>
  );
};

export default TenderCopyView;
