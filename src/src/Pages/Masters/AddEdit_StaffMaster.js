import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Button, Row } from "reactstrap";
import {
  Fn_AddEditData,
  Fn_FillListData,
  Fn_DisplayData,
} from "../../store/Functions";

import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const AddEdit_StaffMaster = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    id: 0,
    Name: "",
    F_RelativeMaster: "",
    RelativeName: "",
    MobileNo: "",
    Aadhar: "",
    BankPassBook: "",
    PoliceVerification: "",
    F_JoiningPost: "",
    JoiningDate: "",
    AadharNo: "",
    Photo: "",
    JoiningArray: [],
    RelativeArray: [],
    formData: {},
    isProgress: true,
  });

  const LeftArray = [
    { Id: 0, Name: "Current" },
    { Id: 1, Name: "Left" },
  ];

  const API_URL_SAVE = `${API_WEB_URLS.User_JoiningForm}/0/token`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/JoiningPost`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/RelativeMaster`;
  //const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/StaffMasterEdit/Id`;
  
  const API_URL = API_WEB_URLS.MASTER + "/0/token/StaffMasterrr";

  
  useEffect(() => {
    Fn_FillListData(dispatch, setState, "JoiningArray", `${API_URL1}/Id/0`);
    Fn_FillListData(dispatch, setState, "RelativeArray", `${API_URL2}/Id/0`);
  }, [dispatch]);

  
  

  return (
    <div style={{ marginTop: "90px", paddingBottom: "100px" }}>
      <Breadcrumbs title="LEFT FORM" breadcrumbItem="LEFT FORM" />
      {/* <div style={{ paddingLeft: "400px", backgroundcolor: "#1C325B" }}>
        <table style={{ borderCollapse: "collapse", width: "60%" }}>
          <thead>
            <tr>
              <th
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#c3e6cb",
                  color: "black",
                }}
              >
                LEFT STAFF
              </th>
              <th
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#c3e6cb",
                  color: "black",
                }}
              >
                
              </th>
              
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                LEFT
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                <select
                   id="SelectLeft"
                  name="isLeft"
                  value={state.isLeft}
                  onChange={handleChange}
                  style={{
                    border: "1px solid #ccc",
                    padding: "4px 8px",
                    width: "100%",
                  }}
                >
                  <option value="">Select</option>
                  {LeftArray.map((data) => (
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
                  backgroundColor: "#FAF9F6",
                }}
              ></td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                <Button color="success" onClick={handleLeft}>
                  Submit
                </Button>
              </td>
            </tr>
          </tbody>
        </table>

        
      </div> */}
    </div>
  );
};

export default AddEdit_StaffMaster;
