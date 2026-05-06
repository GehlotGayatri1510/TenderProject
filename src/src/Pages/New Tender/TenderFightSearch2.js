import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import THeader from "./THeader";
import { Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_GetReport } from "../../store/Functions";
import ViewEmd1 from "./ViewEmd1";
import TenderFees from "./TenderFees";
import ProcessingFees from "./ProcessingFees";
import Department from "./Department";
import PaymentReceivedBank from "./PaymentReceivedBank";
import SendToFinish from "./SendToFinish";
import EndTrashProcessingFees from "./EndTrashProcessingFees";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import Application from "./Application";
import ViewTenderFightDept from "./ViewTenderFightDept";
import NotAward from "./NotAward";

const TenderFightSearch2 = () => {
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
    "Id": 73,
    "Name": "1. NOT AWARD",
    "F_PostGroupMaster": 17,
    "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 23,
  "Name": "2. TRASH EMD - 1",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 24,
  "Name": "3. TRASH TENDER FEES - 2",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 25,
  "Name": "4. TRASH PROCESSING FEES - 3",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 29,
  "Name": "5. TENDER & PROCESSING END FINISH",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 52,
  "Name": "6. APPLICATION",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 26,
  "Name": "7. DEPARTMENT",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 55,
  "Name": "8. VIEW PAYMENT DEMAND VERIFY",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 27,
  "Name": "9. VIEW PAYMENT RECEIVED IN BANK",
  "F_PostGroupMaster": 17,
  "PostGroupName": "TENDER FIGHT"
},
{
  "Id": 28,
  "Name": "10. SEND TO FINISH",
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
        <Breadcrumbs title="TENDER FIGHT SEARCH(NOT AWARD)" breadcrumbItem="TENDER FIGHT SEARCH(NOT AWARD)" />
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
         
      {state.F_PostMaster == 23 && <ViewEmd1 tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 24 && <TenderFees tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 25 && <ProcessingFees  tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 26 && <Department  tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 27 && <PaymentReceivedBank tenderArray={tenderArray} HeaderState={headerState} />}  
      {state.F_PostMaster == 28 && <SendToFinish tenderArray={tenderArray} HeaderState={headerState} />}
      {state.F_PostMaster == 29 && <EndTrashProcessingFees tenderArray={tenderArray} HeaderState={headerState} />}   
      {state.F_PostMaster == 52 && <Application tenderArray={tenderArray} HeaderState={headerState} />}   
      {state.F_PostMaster == 55 && <ViewTenderFightDept tenderArray={tenderArray} HeaderState={headerState} />}   
      {state.F_PostMaster == 73 && <NotAward tenderArray={tenderArray} HeaderState={headerState} />}   
    </div>
  );
};
 
export default TenderFightSearch2;
