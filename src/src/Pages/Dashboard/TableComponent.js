import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { API_WEB_URLS } from '../../constants/constAPI';
import { Fn_GetReport } from '../../store/Functions';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormGroup,
  Label,
  Input,
  Card,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const TableComponent = () => {
  const API_URL = API_WEB_URLS.GetDashboard + "/0/token";
  const API_URL1 = API_WEB_URLS.GetPostAssignDashBoardMaster+ "/0/token";

  const [modal1, setModal1] = useState(false);
    //const toggleModal = () => setModal1(!modal1);

  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    UserId: '',
    IdlistArray: [],
    formData: {},
    OtherDataScore: [],
    isProgress: true,
  });

  const dispatch = useDispatch();

  useEffect(() => {
   
    let vformData = new FormData();
    vformData.append("F_PostGroupmaster", 0);

    Fn_GetReport(dispatch, setState, "FillArray", API_URL, { arguList: { id: 0, formData: vformData } }, true);
  }, [dispatch]);

  
  const toggleModal = (row) => {
    let formData = new FormData();
    
    console.log(row.StaffIds, 'staffIds');
    formData.append("StaffId", row.StaffIds);
    
    Fn_GetReport(
      dispatch, 
      setState,
      "IdlistArray", 
      API_URL1, 
      { arguList: { id: 0, formData: formData } }, 
      true
    );
    
    setModal1(!modal1);
  };

  console.log(state.IdlistArray, 'IdlistArray');

  

  let lastHeading = null;
  let headingSerial = 0;
  let particularSerial = 0;

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Arial, sans-serif',
    fontSize: '16px',
  };

  const thStyle = {
    backgroundColor: "#c3e6cb",
    color: 'black',
    padding: '12px',
    border: '1px solid #ddd',
    textAlign: 'left',
  };

  const tdStyle = {
    padding: '8px',
    border: '1px solid #ddd',
    textAlign: 'left',
  };

  const trStyle = {
    backgroundColor: '#f9f9f9',
  };

  return (
    <div style={{ overflowX: 'auto', margin: '20px 0' }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>S. No</th>
            <th style={thStyle}>Heading</th>
            <th style={thStyle}>Particular</th>
            <th style={thStyle}>File Incharge</th>
            <th style={thStyle}>Post Status</th>
            <th style={thStyle}>User Name</th>
            <th style={thStyle}>Password</th>
          </tr>
        </thead>
        <tbody>
          {state.FillArray.length > 0 &&
            state.FillArray.map((row, index) => {
              const showHeading = row.Heading !== lastHeading;

              if (showHeading) {
                headingSerial += 1; // Increment heading serial for a new heading
                particularSerial = 0; // Reset particular serial for a new heading
              }

              particularSerial += 1; // Increment particular serial for each particular
              lastHeading = row.Heading;

              return (
                <tr key={index} style={index % 2 === 0 ? null : trStyle}>
                  <td style={tdStyle}>{index + 1}</td>
                  {showHeading ? (
                    <td
                      style={tdStyle}
                      rowSpan={state.FillArray.filter(item => item.Heading === row.Heading).length}
                    >
                      {`${headingSerial}. ${row.Heading}`}
                    </td>
                  ) : null}
                  <td style={tdStyle}>{`${particularSerial}. ${row.Particular}`}</td>
                  <td style={tdStyle}>{row.StaffNames}</td>
                  <td style={tdStyle} >
                    <Button color="success" onClick={() => toggleModal(row)}>
                      View Assigned Post
                    </Button>
                  </td>
                  <td style={tdStyle}>{row.Username}</td>
                  <td style={tdStyle}>OTP</td>
                </tr>
              );
            })}
        </tbody>
      </table>

      <Modal isOpen={modal1} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Post Master Names</ModalHeader>
        <ModalBody>
          {state.IdlistArray.length > 0 ? (
            <div>
              {state.IdlistArray.map((item, index) => (
                <Card key={index} className="mb-2 p-3">
                  <div><strong>Post Master Name:</strong> {item.PostMasterName}</div>
                  <div><strong>User Name:</strong> {item.StaffName}</div>
                  <div><strong>Group Name:</strong> {item.PostGroupMasterName}</div>
                  <div><strong>Department Name:</strong> {item.DepartmentMasterName}</div>
                </Card>
              ))}
            </div>
          ) : (
            <div>No data found</div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default TableComponent;
