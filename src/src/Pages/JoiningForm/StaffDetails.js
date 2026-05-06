import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import 'bootstrap/dist/css/bootstrap.min.css';
import New_Table from "../New Tender/New_Table";
//import TenderTable from "../New Tender/TenderTable";
import { Fn_FillListData } from "../../store/Functions";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import "bootstrap/dist/css/bootstrap.min.css";

const StaffDetails = () => {   
    const navigate = useNavigate();  
    const dispatch = useDispatch();
    const[tenderArray, setTenderArray ]= useState(false);
   
      const [state, setState] = useState({
        id: 0, 
        StaffArray: [],
        formData: {},
        isProgress: true,
        });
       
    const API_URL1 = API_WEB_URLS.MASTER + "/0/token/Staff_Master";
     

   useEffect(() => {
    Fn_FillListData(
      dispatch,
      setTenderArray,
      "gridData",
      `${API_URL1}/Id/0`
    )
  }, []);
     
    
return(
      <div >
         <div style={{ marginTop: "80px" }}>
        <Breadcrumbs title="STAFF DETAILS" breadcrumbItem="STAFF DETAILS" />
        </div>
         
         
        {tenderArray.length > 0 && (
                     <New_Table
                       data={tenderArray}
                       headerBgColor="#f8d7da"
                       SerialNoColor="#cce5ff" 
                     />
   )} 
        </div>  
    )
    }
 export default StaffDetails;