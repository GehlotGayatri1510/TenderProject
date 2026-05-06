import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {Fn_GetReport, Fn_FillListData} from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import "bootstrap/dist/css/bootstrap.min.css";
import TenderTable from "./TenderTable";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Input,
  Row, Col, Label
} from "reactstrap";

const EmdSecurityDepositReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setstate] = useState( {
    F_FirmMaster:[],
    F_PartnerMaster:[],
    PartnerArray:[],
    FirmPartnerArray : []
  }
   );

  const API_URL_GET = `${API_WEB_URLS.EMDAndSecurityDepositReport}/0/token`; 
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setstate,
      "PartnerArray",
      `${API_URL5}/Id/0` 
    )  
    console.log(tenderArray, 'tenderarray');
   }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setstate(prevState => ({
        ...prevState,
        [name]: value,     
    }));

    if (name === 'F_PartnerMaster') {
        Fn_FillListData(dispatch, setstate, "FirmPartnerArray", API_URL6 + "/Id/" + value);
    } 

  else if (name === 'F_FirmMaster') { 
    let vformData = new FormData();
    vformData.append("F_PartnerMaster",  state.F_PartnerMaster || 0);
    vformData.append("F_FirmMaster",  value);
    
    Fn_GetReport(
        dispatch, 
        setTenderArray, 
        'tenderData',
        API_URL_GET, 
        { arguList: { id: 0, formData: vformData } }, 
        true
    );
    }
  }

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
          
        </Row>
      </div>

      <div style={{ marginTop: "20px" }}>

      <Breadcrumbs
        title="EMD AND SECURITY DEPOSIT REPORT"
        breadcrumbItem="EMD AND SECURITY DEPOSIT REPORT"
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
export default EmdSecurityDepositReport;
