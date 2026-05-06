import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import {
  Button,
} from "reactstrap";
import { Fn_AddEditData, Fn_FillListData } from "../../store/Functions";

import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const CreateBank = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    id: 0,
    F_FirmMaster: "",
    F_LedgerGroupMaster: "",
    Name: "",
    Address: "",
    IFSC: "",
    AccNo: 0,
    BankMobileNo : 0,
    FirmArray: [],
    BankArray: [],
    isProgress: true,
  });
 
  const API_URL_SAVE = `${API_WEB_URLS.LedgerMaster}/0/token`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/firmmaster`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/LedgerGroupBankMaster`;

 
  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "FirmArray",
      `${API_URL1}/Id/0`
    );

    Fn_FillListData(
      dispatch,
      setState,
      "BankArray",
      `${API_URL2}/Id/0`
    );
  }, [dispatch]);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

 
  // const handleSubmit = async () => {
  //   const obj = JSON.parse(localStorage.getItem("YesBank"));
  //   const formData1 = new FormData();
  //   formData1.append("Name", state.Name);
  //   formData1.append("F_FirmMaster", state.F_FirmMaster);
  //   formData1.append("UserId", obj.Id);
  //   formData1.append("F_LedgerGroupMaster", state.F_LedgerGroupMaster);
  //   formData1.append("AccountNo", state.AccNo);
  //   formData1.append("IFSC", state.IFSC);
  //   formData1.append("Bank_Address", state.Address);
  //   formData1.append("BankMobileNo", state.BankMobileNo);

  //   await Fn_AddEditData(
  //     dispatch,
  //     setState,
  //     { arguList: { id: 0, formData: formData1 } },
  //     API_URL_SAVE,
  //     true,
  //     "NewTender",
  //     navigate,
  //     "#"
  //   );

  //   window.location.reload();
  //   //toggleView();
  // };

  const handleSubmit = async () => {
    try {
      const obj = JSON.parse(localStorage.getItem("YesBank"));
      const formData1 = new FormData();
      formData1.append("Name", state.Name);
      formData1.append("F_FirmMaster", state.F_FirmMaster);
      formData1.append("UserId", obj.Id);
      formData1.append("F_LedgerGroupMaster", state.F_LedgerGroupMaster);
      formData1.append("AccountNo", state.AccNo);
      formData1.append("IFSC", state.IFSC);
      formData1.append("Bank_Address", state.Address);
      formData1.append("BankMobileNo", state.BankMobileNo);
  
      const result = await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: 0, formData: formData1 } },
        API_URL_SAVE,
        true,
        "NewTender",
        navigate,
        "#"
      );
  
      // Optional: check result if Fn_AddEditData returns a custom error response
      if (result?.error) {
        alert("Error: " + result.error);
        return;
      }
  
      window.location.reload();
      // toggleView();
    } catch (error) {
      // Show error popup for network/backend errors
      alert("Duplicate Data, Plese Check your form.");
      console.error("Submit Error:", error);
    }
  };
  
 
  return (
    <div className="page-content">
      <Breadcrumbs title="CREATE BANK" breadcrumbItem="CREATE BANK" />     
      <div style={{ paddingLeft: "400px", backgroundcolor: "#1C325B"}}>
      <table style={{ borderCollapse: "collapse", width: "60%" }}>
            <thead>
              <tr>
                <td
                  colSpan="2"
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#c3e6cb",
                    color: "black",
                    textAlign: "center",
                    fontWeight: "bold"
                  }}
                >
                  CREATE BANK
                </td>
              </tr>
              <tr>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                     backgroundColor: "#c3e6cb",
                    color: "black",
                  }}
                >
                  PARTICULAR
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#c3e6cb",
                    color: "black",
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
                     backgroundColor: "#FAF9F6",
                  }}
                >
                  Firm Name
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <select
                    id="SelectFirm"
                    name="F_FirmMaster"
                    value={state.F_FirmMaster}
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  >
                    <option value="">Select</option>
                    {state.FirmArray &&
                      state.FirmArray.length > 0 &&
                      state.FirmArray.map((data) => (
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
                >
                  Ledger Type
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <select
                    id="SelectBank"
                    name="F_LedgerGroupMaster"
                    value={state.F_LedgerGroupMaster}
                    onChange={handleChange}
                    style={{
                      border: "1px solid #ccc",
                      padding: "4px 8px",
                      width: "100%",
                    }}
                  >
                    <option value="">Select</option>
                    {state.BankArray &&
                      state.BankArray.length > 0 &&
                      state.BankArray.map((data) => (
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
                >
                  Bank Name
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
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
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  Account No
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <input
                    type="number"
                    value={state.AccNo}
                    name="AccNo"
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
                    backgroundColor: "#FAF9F6",
                  }}
                >
                 Mobile No
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <input
                    type="number"
                    value={state.BankMobileNo}
                    name="BankMobileNo"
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
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  IFSC Code
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <input
                    type="text"
                    value={state.IFSC}
                    name="IFSC"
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
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  Address
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}
                >
                  <input
                    type="text"
                    value={state.Address}
                    name="Address"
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
                    backgroundColor: "#FAF9F6",
                  }}></td>
                <td style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#FAF9F6",
                  }}><Button color="success" onClick={handleSubmit}>
            Submit
          </Button></td>
              
              </tr>
            </tbody>
          </table>
      </div>
  
    </div>
  );
};

export default CreateBank;
