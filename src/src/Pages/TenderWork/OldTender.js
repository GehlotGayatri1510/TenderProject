import React, { useEffect, useState } from 'react'
import { API_WEB_URLS } from '../../constants/constAPI';
import { useDispatch } from 'react-redux';
import { Fn_FillListData } from '../../store/Functions';
import Header from './Header';
import Post_OldStartList from './Post_OldStartList';
import Post_OldEnd from './Post_OldEnd';
import Post_OldSuspense from './Post_OldSuspense';
import Post_ViewOldSecurity from './Post_ViewOldSecurity';
import Post_OldDue from './Post_OldDue';
import Post_ViewPaymentDemand from './Post_ViewPaymnetDemand';
import Breadcrumbs from "../../components/Common/Breadcrumb";
import DueOldStartList from './DueOldStartList';
 
function OldTender() {
    
    const dispatch = useDispatch();
    const [state, setState] = useState({
        id: 0,
        WorkTypeArray: [],     
        YearArray: [],
        CityArray: [],
        FirmArray: [],
        PostArray: [],
        PartnerArray: [],
        PaymentReceiptArray: [],
        F_TenderFileMasterH : null,
        FileArray: [], 
        formData: {},
        isProgress: true,
      });

    const[HeaderState, setHeaderState]= useState({
        F_FirmMaster: '',
        F_PostMaster: '',
        F_PartnerMaster: '',
        PaymentReceipt: '',
    });

    const API_URL = API_WEB_URLS.MASTER + "/0/token/WorkTypeMaster";
    const API_URL1 = API_WEB_URLS.MASTER + "/0/token/YearMaster";
    const API_URL2 = API_WEB_URLS.MASTER + "/0/token/CityMaster";
    const API_URL3 = API_WEB_URLS.MASTER + "/0/token/FileMaster";
    const API_URL4 = API_WEB_URLS.MASTER + "/0/token/TenderDepartmentMaster";
    const API_URL6 = API_WEB_URLS.MASTER + "/0/token/FirmPartnerMasterbyId";
    const API_URL7 = API_WEB_URLS.MASTER + "/0/token/PostMaster";
    const API_URL8 = API_WEB_URLS.MASTER + "/0/token/PartnerMaster";
     
    useEffect(( ) => {
        Fn_FillListData(dispatch, setState, "WorkTypeArray", API_URL + "/Id/0");      
        Fn_FillListData(dispatch, setState, "YearArray", API_URL1 + "/Id/0");
        Fn_FillListData(dispatch, setState, "CityArray", API_URL2 + "/Id/0"); 
        Fn_FillListData(dispatch, setState, "FileArray", API_URL3 + "/Id/0");
        Fn_FillListData(dispatch, setState, "DepartmentArray", API_URL4 + "/Id/0");
        Fn_FillListData(dispatch, setState, "PartnerArray", API_URL8 + "/Id/0");             
    }, []);

    const arr = [
      {
          "Id": 7,
          "Name": "1. OLD START LIST" ,
          "F_PostGroupMaster": 4,
          "PostGroupName": "OLD TENDER"
      },
      {
        "Id": 8,
        "Name": "2. OLD SUSPENSE" ,
        "F_PostGroupMaster": 4,
        "PostGroupName": "OLD TENDER"
    },
      {
          "Id": 9,
          "Name": "3. OLD DUE",
          "F_PostGroupMaster": 4,
          "PostGroupName": "OLD TENDER"
      },
      {
        "Id": 77,
        "Name": "4. DUE WORK - 1",
        "F_PostGroupMaster": 4,
        "PostGroupName": "OLD TENDER"
    },
      {
        "Id": 76,
        "Name": "5. VIEW OLD PAYMENT DEMAND",
        "F_PostGroupMaster": 4,
        "PostGroupName": "OLD TENDER"
    },
      {
          "Id": 10,
          "Name": "6. VIEW OLD SECURITY/EMD PAYMENT RECEIVED",
          "F_PostGroupMaster": 4,
          "PostGroupName": "OLD TENDER"
      },
      {
          "Id": 11,
          "Name": "7. OLD END/FINISH",
          "F_PostGroupMaster": 4,
          "PostGroupName": "OLD TENDER"
      },
      
       
      
    ]
    
    const handleHeader = async (e) => {
        const { name, value } = e.target;
        setHeaderState(prevState => ({
            ...prevState,
            [name]: value,     
        }));

        if(name=='F_PartnerMaster'){
            Fn_FillListData(dispatch, setState, "FirmArray", API_URL6 + "/Id/" +value  );
        }
        // else if(name=='F_FirmMaster'){
        //      Fn_FillListData(dispatch, setState, "PostArray", API_URL7 + "/TBL.F_PostGroupMaster/"+ 4   );
        // }  
        
        else if (name === 'F_FirmMaster') {
          setState(prevState => ({
            ...prevState,
            ['PostArray']: arr,
        }));
        } 
    };

  return (
    <div style={{ marginTop: "70px" }}>
      
      <div style={{ marginBottom: "-20px" }}>
        <Breadcrumbs title="OLD TENDER SEARCH" breadcrumbItem="OLD TENDER SEARCH" />
      </div>
          <Header       
            handleHeader = {handleHeader}  
             FirmOptions = {state.FirmArray}
             PostOptions = {state.PostArray}
             PartnerOptions = {state.PartnerArray}
             F_FirmMaster = {HeaderState.F_FirmMaster}
             F_PartnerMaster = {HeaderState.F_PartnerMaster}
             F_PostMaster = {HeaderState.F_PostMaster}
             payment ={false} 
             partner ={true} 
             particular ={false} 
             firm ={true} 
             post ={true} 
              
            />
            {HeaderState.F_PostMaster == 7 &&   <Post_OldStartList HeaderState= {HeaderState}/> }
            {HeaderState.F_PostMaster == 76 &&   <Post_ViewPaymentDemand HeaderState= {HeaderState}/> }
            {HeaderState.F_PostMaster == 8 &&   <Post_OldSuspense HeaderState= {HeaderState}/> }
            {HeaderState.F_PostMaster == 9 &&   <Post_OldDue HeaderState= {HeaderState}/> }
            {HeaderState.F_PostMaster == 10 &&   <Post_ViewOldSecurity HeaderState= {HeaderState}/> }
            {HeaderState.F_PostMaster == 11 &&   <Post_OldEnd HeaderState= {HeaderState}/> }  
            {HeaderState.F_PostMaster == 77 &&   <DueOldStartList HeaderState= {HeaderState}/> }  
    </div>
  )
}
export default OldTender