import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import New_Table from "../New Tender/New_Table";
import { API_WEB_URLS } from "../../constants/constAPI";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from "react-redux";
import { Fn_GetReport } from "../../store/Functions";

const ViewSecurityDepositReport = (props) => {
  const [selectedOption, setSelectedOption] = useState("");  
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
   
  const API_URL_GET = `${API_WEB_URLS.TenderRunReport}/0/token`;

//   useEffect(()=>{
//     const HeaderState = props.HeaderState;
//     const obj = JSON.parse(localStorage.getItem("YesBank"));
//     if(HeaderState && HeaderState.F_PostMaster && HeaderState.F_PostMaster > 0){
//     let vformData = new FormData();
//     // vformData.append("F_FirmMaster", HeaderState.F_FirmMaster || 0);
//     // vformData.append("F_PartnerMaster", HeaderState.F_PartnerMaster || 0);
//     // vformData.append("F_PostMaster",  HeaderState.F_PostMaster); 54
//     vformData.append("F_PostMaster",  HeaderState.F_PostMaster); 
//     vformData.append("UserId", obj.Id);
//     Fn_GetReport(
//         dispatch, 
//         setTenderArray, 
//         'tenderArray',
//         API_URL_GET, 
//         { arguList: { id: 0, formData: vformData } }, 
//         true
//     );
//     }
   
// },[props.HeaderState])


useEffect(()=>{
  console.log(
    'page load first time'
  )
})


  const handleRadioChange = (value) => {
    setSelectedOption(value);  
    
    fetchDataBasedOnSelection(value);
  };

  const fetchDataBasedOnSelection = (value) => {
    console.log("Fetching data for:", value);

    let postMasterValue = parseInt(value);  
    
    let vformData = new FormData();
    vformData.append("F_PostMaster", postMasterValue);

    Fn_GetReport(
      dispatch, 
      setTenderArray, 
      'tenderData',
      API_URL_GET, 
      { arguList: { id: 0, formData: vformData } }, 
      true
    );

    switch (postMasterValue) {
      case 33:
        console.log("Fetching data Tender Run");
        break;

      case 34:
        console.log("Fetching data for Tender Hold-1");
        break;

      case 35:
        console.log("Fetching data for Tender Hold-2");
        break;

      // case 36:
      //   console.log("Fetching data for Tender End");
      //   break;

      default:
        console.log("No valid option selected");
        break;
    }
  };

  return (
    <div className="page-content">
      <div
        style={{
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginTop: "15px",
          width: "60%",
          marginLeft: "200px",
          paddingLeft: "30px",
          border: "solid",
        }}
      >
  <center><h5>Select an Option:</h5></center>
  <div style={{ display: "flex", justifyContent: "flex-start", gap: "20px" }}>
    <div>
      <input
        type="radio"
        id="option1"
        name="radioGroup"
        value="33"
        onChange={() => handleRadioChange("33")}
        checked={selectedOption === "33"}
      />
      <label htmlFor="option1">TENDER RUN</label>
    </div>
    <div>
      <input
        type="radio"
        id="option2"
        name="radioGroup"
        value="34"
        onChange={() => handleRadioChange("34")}
        checked={selectedOption === "34"}
      />
      <label htmlFor="option2">TENDER HOLD-1</label>
    </div>
    <div>
      <input
        type="radio"
        id="option3"
        name="radioGroup"
        value="35"
        onChange={() => handleRadioChange("35")}
        checked={selectedOption === "35"}
      />
      <label htmlFor="option3">TENDER HOLD-2</label>
    </div>
    {/* <div>
      <input
        type="radio"
        id="option4"
        name="radioGroup"
        value="36"
        onChange={() => handleRadioChange("36")}
        checked={selectedOption === "36"}
      />
      <label htmlFor="option4">TENDER END</label>
    </div> */}
    <div>
      <input
        type="radio"
        id="option5"
        name="radioGroup"
        value="0"
        onChange={() => handleRadioChange("0")}
        checked={selectedOption === "0"}
      />
      <label htmlFor="option4">TENDER ALL REPORT</label>
    </div>
  </div>
</div>
<Breadcrumbs title="VIEW SECURITY DEPOSIT REPORT" breadcrumbItem="VIEW SECURITY DEPOSIT REPORT" />
 
      {tenderArray.length > 0 && (
        <New_Table
          data={tenderArray}
          headerBgColor="#f8d7da"
              
        />
      )}
    </div>
  );
};
export default ViewSecurityDepositReport;
