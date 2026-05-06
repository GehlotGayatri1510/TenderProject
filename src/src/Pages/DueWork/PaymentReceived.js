import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Label, Input, Row, Col } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import OldTenderSecurity_Emd from "./OldTenderSecurity_Emd";
import TenderSecurityReceived from "./TenderSecurityReceived";
import Trash123Emd from "./Trash123Emd";
import Breadcrumbs from "../../components/Common/Breadcrumb";

const PaymentReceived = () => {
  const dispatch = useDispatch();
  const [tenderArray, settenderArray] = useState([]);
  const [state, setState] = useState({
    PartnerArray: [],
    FirmArray: [],
    PostArray: [],
    FirmPartnerArray: [],
    F_FirmMaster: [],
    F_PartnerMaster: [],
    F_PostMaster: [],
    F_PartnerMaster: [],
    F_FirmMaster: [],
 
  });

  const PaymentReceivedArray = [
    {
      Id: 10,
      Name: "1. OLD TENDER SECURITY/EMD (P.RECEIVED)",
    },
    {
      Id: 27,
      Name: "2. TRASH- 1, 2, 3",
    },
    {
      Id: 49,
      Name: "3. TENDER SENT",
    },
  ];

  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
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
        PostArray: PaymentReceivedArray,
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
          title="PAYMENT RECEIVED"
          breadcrumbItem="PAYMENT RECEIVED"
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
              value={state.F_PartnerMaster}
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
              value={state.F_FirmMaster}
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
            <Label for="SelectParticular">PAYMENT RECEIVED</Label>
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
      {state.F_PostMaster == 10 && (
        <OldTenderSecurity_Emd tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 49 && (
        <TenderSecurityReceived tenderArray={tenderArray} />
      )}
      {state.F_PostMaster == 27 && <Trash123Emd tenderArray={tenderArray} />}
    </div>
  );
};
export default PaymentReceived;
