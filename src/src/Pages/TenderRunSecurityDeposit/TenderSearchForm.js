import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import THeader from "../New Tender/THeader";
import { Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_GetReport } from "../../store/Functions";
import WorkStartForm from "./WorkStartForm";
import SecurityDepositDemandVerify from "./SecurityDepositDemandVerify";
import ViewPaymentSet from "./ViewPaymentSet";
import TenderRun from "./TenderRun";
import TenderHold1 from "./TenderHold1";
import TenderHold2 from "./TenderHold2";
import Department from "./Department";
import ViewPaymentReceived from "./ViewPaymentReceieved";
import TenderEnd from "./TenderEnd";
import Finish from "./Finish";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import Application from "./Application";
import ViewSecurityDepositReport from "./ViewSecurityDepositReport";
import ViewTenderRunDept from "./ViewTenderRunDept";
import DueWorkStartForm from "./DueWorkStartForm";
 
const TenderSearchForm = () => {
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [headerState, setHeaderState] = useState({ F_PostMaster: "" });
  const[F_PostMaster, setF_Postmaster] = useState();
  const [state, setState] = useState({
    ParticularArray: [],
    PartnerArray : [],
    FirmPartnerArray : [],
    F_FirmMaster : [],
    F_PartnerMaster : [],
    F_PostMaster : []
  });

  const arr = [
    {
        "Id": 30,
        "Name": "1. WORK START FORM" ,
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
      "Id": 75,
      "Name": "2. DUE WORK - 1 START FORM" ,
      "F_PostGroupMaster": 11,
      "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
  },
    {
        "Id": 31,
        "Name": "3. VIEW SECURITY DEPOSIT DEMAND VERIFY",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
        "Id": 32,
        "Name": "4. VIEW PAYMENT SENT",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
        "Id": 33,
        "Name": "5. TENDER RUN",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
        "Id": 34,
        "Name": "6. TENDER HOLD-1",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
        "Id": 35,
        "Name": "7. TENDER HOLD-2",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
      "Id": 36,
      "Name": "8. TENDER END",
      "F_PostGroupMaster": 11,
      "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
  },
  //   {
  //     "Id":  54,
  //     "Name": "9. VIEW SECURITY DEPOSIT REPORT",
  //     "F_PostGroupMaster": 11,
  //     "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
  // },
    {
        "Id": 53,
        "Name": "10. APPLICATION",
        "F_PostGroupMaster": 11,
        "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
    },
    {
      "Id": 37,
      "Name": "11. DEPARTMENT",
      "F_PostGroupMaster": 11,
      "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
  },{
  "Id": 56,
  "Name": "12. VIEW PAYMENT DEMAND VERIFY RUN",
  "F_PostGroupMaster": 11,
  "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
},{
  "Id": 49,
  "Name": "13. VIEW PAYMENT RECEIVED IN BANK",
  "F_PostGroupMaster": 11,
  "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
},
{
  "Id": 38,
  "Name": "14. FINISH",
  "F_PostGroupMaster": 11,
  "PostGroupName": "TENDER RUN/SECURITY DEPOSIT"
}, 
 
  ]
 
  const API_URL7 = `${API_WEB_URLS.MASTER}/0/token/PostMaster`;
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL_GET = `${API_WEB_URLS.GetTenderRun}/0/token`;
  
  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "PartnerArray",
      `${API_URL5}/Id/0` 
    ) 
  }, []);
   
const handleChange = (e) => {
  const { name, value } = e.target;
  setState(prevState => ({
      ...prevState,
      [name]: value,     
  }));

  if (name === 'F_PartnerMaster') {
      Fn_FillListData(dispatch, setState, "FirmPartnerArray", API_URL6 + "/Id/" + value);
  } 

  else if (name === 'F_FirmMaster') {
    setState(prevState => ({
      ...prevState,
      ['ParticularArray']: arr,
  }));
  } 
  else if (name === 'F_PostMaster') { 
      
  let vformData = new FormData();
  vformData.append("F_FirmMaster",  state.F_FirmMaster || 0);
  vformData.append("F_PartnerMaster",  state.F_PartnerMaster || 0);
  vformData.append("F_PostMaster", value ); 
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
    <div style={{ marginTop: "70px" }}>
      
      <div style={{ marginBottom: "-20px" }}>
        <Breadcrumbs title="TENDER RUN/SECURITY DEPOSIT" breadcrumbItem="TENDER RUN/SECURITY DEPOSIT" />
      </div>

    <THeader
        F_PostMaster={F_PostMaster}
        PartnerOptions = {state.PartnerArray}
        handleChange={handleChange}
        PostOptions={state.ParticularArray}
        FirmOptions = {state.FirmPartnerArray}
        F_FirmMaster = {state.F_FirmMaster}
        F_PartnerMaster = {state.F_PartnerMaster}
        partner = {true}
        firm = {true}
      />

      {state.F_PostMaster  == 30 && <WorkStartForm tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 75 && <DueWorkStartForm tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 31 && <SecurityDepositDemandVerify tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 32 && <ViewPaymentSet tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 33 && <TenderRun  tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 34 && <TenderHold1 tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster  == 35 && <TenderHold2 tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 37 && <Department tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 49 && <ViewPaymentReceived tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 36 && <TenderEnd tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 38 && <Finish tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster  == 53 && <Application tenderArray={tenderArray} HeaderState={headerState} />}
      {/* {state.F_PostMaster  == 54 && <ViewSecurityDepositReport tenderArray={tenderArray} HeaderState={headerState} />} */}
      {state.F_PostMaster  == 56 && <ViewTenderRunDept tenderArray={tenderArray} HeaderState={headerState} />}
    </div>
  );
};
export default TenderSearchForm;
