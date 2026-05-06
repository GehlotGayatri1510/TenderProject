import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Form, FormGroup, Label, Input, Row, Col } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import TenderEmd from "./TenderEmd";
import TenderSecurity2 from "./TenderSecurity2 ";
import TenderFightDept from "./TenderFightDept";
import TenderRunDept from "./TenderRunDept";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import ViewLabourDemandVerify from "./ViewLabourDemandVerify";
import OldPaymentDemand from "./OldPaymentDemand";

const PaymentDemandVerify = () => {
  const dispatch = useDispatch();
  const [F_FirmMaster, setF_FirmMaster] = useState(null);
  const [F_PartnerMaster, setF_PartnerMaster] = useState(null);
  const [tenderArray, settenderArray] = useState([]);
  const [state, setState] = useState({
    PartnerArray: [],
    FirmArray: [],
    PostArray: [],
    FirmPartnerArray: [],
    F_FirmMaster: [],
    F_PartnerMaster: [],
    F_PostMaster: [],
  });

  const PaymentDemandArray = [
    {
      Id: 76,
      Name: "1. OLD PAYMENT DEMAND(P.SENT)",
    },
    {
      Id: 16,
      Name: "2. EMD/PROCESSING/TENDER FEES(P.SENT)",
    },
    {
      Id: 31,
      Name: "3. SECURITY DEPOSIT AMOUNT (P.SENT)",
    },
    {
      Id: 55,
      Name: "4. DEPARTMENT EMD (P.RECEIVED)",
    },
    {
      Id: 56,
      Name: "5. SECURITY DEPOSIT AMOUNT (P.RECEIVED)",
    },
    {
      Id: 64,
      Name: "6. VIEW LABOUR DEMAND VERIFY",
    },
  ];

  const API_URL7 = `${API_WEB_URLS.MASTER}/0/token/PostMaster`;
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/PaymentDemandData";
  const API_URL_GET = `${API_WEB_URLS.GetPaymentDemandData}/0/token`;

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "PartnerArray", `${API_URL5}/Id/0`);
    console.log(tenderArray, "tenderarray");
  }, []);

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
        API_URL6 + "/Id/" + value
      );
    } else if (name == "F_FirmMaster") {
      setState((prevState) => ({
        ...prevState,
        PostArray: PaymentDemandArray,
      }));
    } else if (name === "F_PostMaster") {
      let vformData = new FormData();
      vformData.append("F_FirmMaster", state.F_FirmMaster || 0);
      vformData.append("F_PartnerMaster", state.F_PartnerMaster || 0);
      vformData.append("F_PostMaster", value);
      Fn_GetReport(
        dispatch,
        settenderArray,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <div style={{ marginBottom: "-20px" }}>
        <Breadcrumbs
          title="PAYMENT DEMAND VERIFY"
          breadcrumbItem="PAYMENT DEMAND VERIFY"
        />
      </div>
      <div
        style={{
          paddingRight: "300px",
          paddingLeft: "300px",
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginBottom: "-5px",
          marginTop: "30px",
        }}
      >
        <Row>
          <Col>
            <Label for="SelectPartner">PARTNER</Label>
            <Input
              type="select"
              id="SelectPartner"
              name="F_PartnerMaster"
              value={F_PartnerMaster}
              onChange={(e) => handleChange(e)}
            >
              <option value="">Select</option>
              {state.PartnerArray &&
                state.PartnerArray.length > 0 &&
                state.PartnerArray.map((data, i) => (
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
              value={F_FirmMaster}
              onChange={(e) => handleChange(e)}
            >
              <option value="">Select</option>
              {state.FirmPartnerArray &&
                state.FirmPartnerArray.length > 0 &&
                state.FirmPartnerArray.map((data, i) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>

          <Col>
            <Label for="SelectParticular">PAYMENT DEMAND</Label>
            <Input
              type="select"
              id="SelectParticular"
              name="F_PostMaster"
              value={state.F_PostMaster}
              onChange={(e) => handleChange(e)}
            >
              <option value="">Select</option>
              {state.PostArray &&
                state.PostArray.length > 0 &&
                state.PostArray.map((data, i) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>
        </Row>
      </div>
      {state.F_PostMaster == 76 && (
        <OldPaymentDemand HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 16 && (
        <TenderEmd HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 31 && (
        <TenderSecurity2 HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 55 && (
        <TenderFightDept HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 56 && (
        <TenderRunDept HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 64 && (
        <ViewLabourDemandVerify HeaderState={state} tenderArray={tenderArray} />
      )}
    </div>
  );
};
export default PaymentDemandVerify;
