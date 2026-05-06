import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import {
    Modal,
    ModalHeader,
    ModalBody,
    Form,
    Button,   
  } from "reactstrap";
import { Fn_AddEditData, Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import GoodTable from "./GoodTable";

const FieldPost = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modalAdd, setModalAdd] = useState(false);
  const [tenderArray, setTenderArray] = useState([]);
  const toggleAdd = () => setModalAdd(!modalAdd);
  const [selectedOption, setSelectedOption] = useState(""); 
  const [state, setState] = useState({
    id: 0,
    Name: "",
    F_RelativeMaster : "",
    RelativeName: "",
    MobileNo : "",
    Aadhar: "",
    BankPassBook : "",
    PoliceVerification: "", 
    F_JoiningPost : "",
    JoiningDate: "",
    AadharNo: "",
    JoiningArray : [],
    RelativeArray: [], 
    formData: {},
    isProgress: true,
  });

  const API_URL_SAVE = `${API_WEB_URLS.User_JoiningForm}/0/token`;
  const API_URL_GET = `${API_WEB_URLS.SupervisorReport}/0/token`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/JoiningPost`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/RelativeMaster`;

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "JoiningArray",
      `${API_URL1}/Id/0`
    );

    Fn_FillListData(
      dispatch,
      setState,
      "RelativeArray",
      `${API_URL2}/Id/0`
    );
  }, [dispatch]);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setState((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = async () => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData1 = new FormData();
    formData1.append("Name", state.Name);
    formData1.append("F_RelativeMaster", state.F_RelativeMaster);
    formData1.append("RelativeName", state.RelativeName);
    formData1.append("MobileNo", state.MobileNo );
    formData1.append("Aadhar", state.Aadhar);
    formData1.append("BankPassBook", state.BankPassBook);
    formData1.append("PoliceVerification", state.PoliceVerification);
    formData1.append("F_JoiningPost", state.F_JoiningPost);
    formData1.append("UserId", obj.Id);
    formData1.append("JoiningDate", state.JoiningDate);
    formData1.append("AadharNo", state.AadharNo);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData1 } },
      API_URL_SAVE,
      true,
      "NewTender",
      navigate,
      "#"
    );
  };
 

  const handleRadioChange = (value) => {
    setSelectedOption(value);  
    
    fetchDataBasedOnSelection(value);
  };

  const fetchDataBasedOnSelection = (value) => {
     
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

      default:
        console.log("No valid option selected");
        break;
    }
  };

  return (
    <div style={{marginTop: "90px"}}>

<div
        style={{
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginTop: "15px",
          width: "50%",
          marginLeft: "300px",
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

      <Breadcrumbs title="FIELD POST" breadcrumbItem="FIELD POST" />
      {tenderArray.length > 0 && (
        <GoodTable
          gridData={tenderArray}
          toggleAdd={toggleAdd}
          headerBgColor="#C8A1E0"
       SerialNoColor="#C6EBC5"   
        />
      )}
       
  <Modal isOpen={modalAdd} toggle={toggleAdd} size="lg">
  <ModalHeader toggle={toggleAdd}>JOINING FORM (DUE-1)</ModalHeader>
  <ModalBody>
    <Form  onSubmit={handleSubmit} >

    <table style={{ borderCollapse: "collapse", width: "60%",  align : "center"}}>
            <thead>
              <tr>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#608BC1",
                    color: "white",
                  }}
                >
                  PARTICULAR
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#608BC1",
                    color: "white",
                  }}
                >
                  TYPE HERE
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  POST
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <select
                    id="SelectFirm"
                    name="F_JoiningPost"
                    value={state.F_JoiningPost}
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  >
                    <option value="">Select</option>
                    {state.JoiningArray &&
                      state.JoiningArray.length > 0 &&
                      state.JoiningArray.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
                  </select>
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                 Name
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="text"
                    value={state.Name}
                    name="Name"
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  RELATIVE NAME 
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="text"
                    value={state.RelativeName}
                    name="RelativeName"
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  RELATIVE TYPE
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <select
                    id="SelectRelative"
                    name="F_RelativeMaster"
                    value={state.F_RelativeMaster}
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  >
                    <option value="">Select</option>
                    {state.RelativeArray &&
                      state.RelativeArray.length > 0 &&
                      state.RelativeArray.map((data) => (
                        <option key={data.Id} value={data.Id}>
                          {data.Name}
                        </option>
                      ))}
                  </select>
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  MOBILE NO.
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="phone"
                    value={state.MobileNo}
                    name="MobileNo"
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  AADHAAR NO.
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="number"
                    value={state.AadharNo}
                    name="AadharNo"
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  JOINING DATE
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="date"
                    value={state.JoiningDate}
                    name="JoiningDate"
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
              <td style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",}} >
                        
               </td>
               <td style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",}} >
                        SCAN
               </td>
               </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  AADHAAR SCAN
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  
                  <input
                    type="file"
                    // value={state.Aadhar}
                    id="Aadhar"
                    name="Aadhar"
                    onChange={handleFileChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

            

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                 BANK PASSBOOK 
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="file"
                    // value={state.BankPassBook}
                    name="BankPassBook"
                    id="BankPassBook"
                    onChange={handleFileChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  POLICE VERIFICATION
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <input
                    type="file"
                    // value={state.PoliceVerification}
                    name="PoliceVerification"
                    id="PoliceVerification"
                    onChange={handleFileChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  />
                </td>
              </tr>
              
              <tr>
                <td style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}></td>
                <td style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}><Button color="primary" onClick={handleSubmit}>
            Submit
          </Button></td>
              
              </tr>
            </tbody>
          </table>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default FieldPost;
