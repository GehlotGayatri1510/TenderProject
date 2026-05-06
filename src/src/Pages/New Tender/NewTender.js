import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Input } from "reactstrap";

const NewTender = (props) => {
  const {
    toggleAdd,
    addBtn,
    btn1,
    btn2,
    btn3,
    PartnerOptions,
    FirmOptions,
    handlebtn1,
    handlebtn2,
    handlebtn3,
    selectedRows,
    partner,
    firm,
    F_FirmMaster,
    F_PartnerMaster,
    getArray,
  } = props;

  return (
    <div className="page-content">
      <div
        style={{
          marginTop: "10px",
          marginRight: "8%",
          padding: "8px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
        }}
      >
        {addBtn && (
          <button
            className="arrow-btn"
            style={{ marginTop: "-10px" }}
            onClick={toggleAdd}
          >
            {addBtn}
          </button>
        )}
      </div>

      <div
        style={{
          padding: "8px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          marginRight: "16px",
          marginBottom: "-15px",
          marginTop: "-8px",
        }}
      >
        {btn1 && (
          <button
            className="arrow-btn"
            style={{ padding: "8px", marginBottom: "8px", marginRight: "27px" }}
            onClick={handlebtn1}
          >
            {btn1}
          </button>
        )}

        {partner && (
          <Input
            style={{ width: "20%", marginRight: "16px" }}
            name="F_PartnerMaster"
            value={F_PartnerMaster}
            type="select"
            onChange={getArray}
          >
            <option value="">Select Partner</option>
            {PartnerOptions &&
              PartnerOptions.length > 0 &&
              PartnerOptions.map((data) => (
                <option key={data.Id} value={data.Id}>
                  {data.Name}
                </option>
              ))}
          </Input>
        )}

        {firm && (
          <Input
            style={{ width: "20%" }}
            name="F_FirmMaster"
            value={F_FirmMaster}
            onChange={getArray}
            type="select"
          >
            <option value="">Select Firm</option>
            {FirmOptions &&
              FirmOptions.length > 0 &&
              FirmOptions.map((data) => (
                <option key={data.Id} value={data.Id}>
                  {data.Name}
                </option>
              ))}
          </Input>
        )}
      </div>

      <div
        style={{
          marginRight: "8%",
          padding: "8px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          marginTop: "-15px",
        }}
      >
        
        {btn2 && (
          <button
            className="arrow-btn"
            style={{ padding: "8px", marginBottom: "8px" }}
            onClick={() => handlebtn2(selectedRows, 2)}
          >
            {btn2}
          </button>
        )}

        {btn3 && (
          <button
            className="arrow-btn"
            style={{ padding: "8px", marginBottom: "8px" }}
            onClick={() => handlebtn3(selectedRows, 3)}
          >
            {btn3}
          </button>
        )}
      </div>
    </div>
  );
};

export default NewTender;
