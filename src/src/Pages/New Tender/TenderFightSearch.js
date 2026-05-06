import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import THeader from "./THeader";
import { Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import TimeForNextTender from "./TimeForNextTender";
import TenderOpen from "./TenderOpen";
import TenderSubmit from "./TenderSubmit";
import ViewDD from "./ViewDDFinal";
import ReadyForAction from "./ReadyForAction";
import ViewPaymentDemand from "./ViewPaymentDemand";
import { Fn_GetReport } from "../../store/Functions";
import TenderSearch from "./TenderSearch";
import TenderFinancialOpen from "./TenderFinancialOpen";
import BidAward from "./BidAward";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DDFinal from "./DDFinal";
import DueTenderSearch from "./DueTenderSearch";
import ViewBidNotAward from "./ViewBidNotAward";

const TenderFightSearch = () => {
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
        "Id": 70,
        "Name": "1. TENDER FIGHT SEARCH" ,
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },

    {
      "Id": 78,
      "Name": "2. TENDER DUE WORK - 1" ,
      "F_PostGroupMaster": 17,
      "PostGroupName": "TENDER FIGHT"
  },
    {
        "Id": 15,
        "Name": "3. TENDER READY FOR ACTION",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
    {
        "Id": 16,
        "Name":"4. VIEW PAYMENT DEMAND VERIFY (P.SENT)",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
    {
        "Id": 17,
        "Name": "5. VIEW PAYMENT SENT (BY BANK)",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
    {
      "Id": 71,
      "Name": "6. DD FINAL",
      "F_PostGroupMaster": 17,
      "PostGroupName": "TENDER FIGHT"
  },
    {
        "Id": 18,
        "Name": "7. TENDER SUBMIT",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
   
    {
        "Id": 19,
        "Name": "8. TENDER TECHNICAL OPEN",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
    {
        "Id": 20,
        "Name": "9. TENDER FINANCIAL OPEN",
        "F_PostGroupMaster": 17,
        "PostGroupName": "TENDER FIGHT"
    },
    
  {
    "Id": 22,
    "Name": "10. BID AWARD",
    "F_PostGroupMaster": 17,
    "PostGroupName": "TENDER FIGHT"
},

{
  "Id": 1,
  "Name": "11. VIEW BID NOT AWARD",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
  
  ]
   
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL_GET = `${API_WEB_URLS.GetTenderFight}/0/token`;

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
    <div className="page-content">
      
      <div style={{ marginBottom: "-20px" }}>
        <Breadcrumbs title="TENDER FIGHT SEARCH" breadcrumbItem="TENDER FIGHT SEARCH" />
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
      {state.F_PostMaster == 70 && <TenderSearch tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster == 78 && <DueTenderSearch tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster == 14 && <TimeForNextTender tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster == 15 && <ReadyForAction tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster == 16 && <ViewPaymentDemand tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster == 17 && <ViewDD tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster == 71 && <DDFinal tenderArray={tenderArray}  HeaderState={headerState} />}
      {state.F_PostMaster == 18 && <TenderSubmit  tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster == 19 && <TenderOpen  tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 20 && <TenderFinancialOpen  tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 22 && <BidAward  tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 1 && <ViewBidNotAward  tenderArray={tenderArray} HeaderState={headerState} />}  
         
    </div>
  );
};
 
export default TenderFightSearch;
