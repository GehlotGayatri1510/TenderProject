import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Button } from "reactstrap";
import { Fn_AddEditData, Fn_FillListData } from "../../store/Functions";

import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const NewJoiningForm = () => {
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
  const [errors, setErrors] = useState({});

  const API_URL_SAVE = `${API_WEB_URLS.User_JoiningForm}/0/token`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/JoiningPost`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/RelativeMaster`;

  
  useEffect(() => {
    Fn_FillListData(dispatch, setState, "JoiningArray", `${API_URL1}/Id/0`);

    Fn_FillListData(dispatch, setState, "RelativeArray", `${API_URL2}/Id/0`);
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setState((prev) => ({ ...prev, [name]: files[0] }));
  };

  
  // const handleSubmit = async () => {
 

  //   const obj = JSON.parse(localStorage.getItem("YesBank"));
  //   const formData1 = new FormData();
  //   formData1.append("Name", state.Name);
  //   formData1.append("F_RelativeMaster", state.F_RelativeMaster);
  //   formData1.append("RelativeName", state.RelativeName);
  //   formData1.append("MobileNo", state.MobileNo);
  //   formData1.append("Aadhar", state.Aadhar);
  //   formData1.append("BankPassBook", state.BankPassBook);
  //   formData1.append("PoliceVerification", state.PoliceVerification);
  //   formData1.append("Photo", state.Photo);
  //   formData1.append("F_JoiningPost", state.F_JoiningPost);
  //   formData1.append("UserId", obj.Id);
  //   formData1.append("JoiningDate", state.JoiningDate);
  //   formData1.append("AadharNo", state.AadharNo);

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
  // };

  const handleSubmit = async () => {
    // Simple validation check
    if (
      !state.Name ||
      !state.F_RelativeMaster ||
      !state.RelativeName ||
      !state.MobileNo ||
      !state.Aadhar ||
      !state.BankPassBook ||
      !state.PoliceVerification ||
      !state.Photo ||
      !state.F_JoiningPost ||
      !state.JoiningDate ||
      !state.AadharNo
    ) {
      alert("Please fill your form.");
      return;
    }
  
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData1 = new FormData();
    formData1.append("Name", state.Name);
    formData1.append("F_RelativeMaster", state.F_RelativeMaster);
    formData1.append("RelativeName", state.RelativeName);
    formData1.append("MobileNo", state.MobileNo);
    formData1.append("Aadhar", state.Aadhar);
    formData1.append("BankPassBook", state.BankPassBook);
    formData1.append("PoliceVerification", state.PoliceVerification);
    formData1.append("Photo", state.Photo);
    formData1.append("F_JoiningPost", state.F_JoiningPost);
    formData1.append("UserId", obj.Id);
    formData1.append("JoiningDate", state.JoiningDate);
    formData1.append("AadharNo", state.AadharNo);
  
    try {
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
  
      window.location.reload();
    } catch (error) {
      // Log full error if needed
      console.error("API Error:", error);
  
      // Check for specific message
      if (error?.response?.data?.Message?.includes("Duplicate Mobile Number")) {
        alert("Duplicate Mobile No");
      } else {
        alert(error?.response?.data?.Message || "Duplicate Mobile Number. Please try again.");
      }
    }
  };
  
  

  return (
    <div style={{ marginTop: "90px", paddingBottom: "100px" }}>
      <Breadcrumbs title="JOINING FORM" breadcrumbItem="JOINING FORM" />
      <div style={{ paddingLeft: "400px", backgroundcolor: "#1C325B" }}>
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
                  JOINING FORM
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
                POST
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                Name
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
                RELATIVE NAME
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                RELATIVE TYPE
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                MOBILE NO.
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                AADHAAR NO.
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                JOINING DATE
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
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
                SCAN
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
                PHOTO
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                
                <input
                  type="file"
                  id="Photo"
                  name="Photo"
                  onChange={handleFileChange}
                  accept="image/*" // Allows only image files (jpg, jpeg, png, etc.)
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
                AADHAAR SCAN
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                <input
                  type="file" 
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                BANK PASSBOOK
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                <input
                  type="file"
                  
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
                  backgroundColor: "#FAF9F6",
                }}
              >
                POLICE VERIFICATION
              </td>
              <td
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#FAF9F6",
                }}
              >
                <input
                  type="file"
                  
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
                <Button color="success" onClick={handleSubmit}>
                  Submit
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NewJoiningForm;
