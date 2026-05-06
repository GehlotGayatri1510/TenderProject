import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Label, Input, Row, Col } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import TenderEmd_Sent from "./TenderEmd_Sent";
import TenderSecuritySent from "./TenderSecuritySent";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import ViewLabourSentVerify from "./ViewLabourSentVerify";

const PaymentSent = () => {
  const dispatch = useDispatch();
  const [F_FirmMaster, setF_FirmMaster] = useState(null);
  const [F_PartnerMaster, setF_PartnerMaster] = useState(null);
  const [tenderArray, settenderArray] = useState([]);
  const [state, setState] = useState({
    PartnerArray: [],
    PostArray: [],
    FirmArray: [],
    PostArray: [],
    FirmPartnerArray: [],
    F_FirmMaster: [],
    F_PartnerMaster: [],
    F_PostMaster: [],

    ParticularArray: [
      {
        Id: 0,
        Name: "1. TENDER RUN",
      },
      {
        Id: 0,
        Name: "2. TENDER HOLD-2",
      },
    ],
  });

  const PaymentSentArray = [
    {
      Id: 17,
      Name: "1. EMD/PROCESSING/TENDER FEES(P.SENT)",
    },
    {
      Id: 32,
      Name: "2. SECURITY DEPOSIT AMOUNT (P.SENT)",
    },
    {
      Id: 67,
      Name: "3. VIEW LABOUR PAYMENT SENT",
    },
  ];

  const API_URL7 = `${API_WEB_URLS.MASTER}/0/token/PostMaster`;
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/PaymentSentData";
  const API_URL_GET = `${API_WEB_URLS.GetPaymentSentData2}/0/token`;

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
        PostArray: PaymentSentArray,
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
        <Breadcrumbs title="PAYMENT SENT" breadcrumbItem="PAYMENT SENT" />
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
            <Label for="SelectPost">PAYMENT SENT</Label>
            <Input
              type="select"
              id="SelectPost"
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

      {state.F_PostMaster == 17 && (
        <TenderEmd_Sent HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 32 && (
        <TenderSecuritySent HeaderState={state} tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 67 && (
        <ViewLabourSentVerify HeaderState={state} tenderArray={tenderArray} />
      )}
    </div>
  );
};
export default PaymentSent;
