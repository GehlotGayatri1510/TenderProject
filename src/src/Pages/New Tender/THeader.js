import React, { useEffect } from "react";
import { Form, FormGroup, Label, Input, Row, Col } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const THeader = (props) => {
  const {
    PostOptions,
    PartnerOptions,
    FirmOptions,
    F_PostMaster,
    F_FirmMaster,
    F_PartnerMaster,
    handleChange,
    partner,
    firm,
  } = props;

  return (
    <div>
      <div
        style={{
          paddingRight: "300px",
          paddingLeft: "300px",
          paddingBottom: "10px",
          backgroundColor: "#c3e6cb",
          marginBottom: "-5px",
          marginTop: "30px",
        }}
      >
        <Row>

          {partner && (
            <Col>
              <Label for="SelectPartner">PARTNER</Label>
              <Input
                type="select"
                id="SelectPartner"
                name="F_PartnerMaster"
                value={F_PartnerMaster}
                onChange={(e) => handleChange(e)}
              >
                <option value="">Select</option>
                {PartnerOptions &&
                  PartnerOptions.length > 0 &&
                  PartnerOptions.map((data, i) => (
                    <option key={data.Id} value={data.Id}>
                      {data.Name}
                    </option>
                  ))}
              </Input>
            </Col>
          )}

          {firm && (
            <Col>
              <Label for="SelectFirm">FIRM</Label>
              <Input
                type="select"
                id="SelectFirm"
                name="F_FirmMaster"
                value={F_FirmMaster}
                onChange={(e) => handleChange(e)}
              >
                <option value="">Select</option>
                {FirmOptions &&
                  FirmOptions.length > 0 &&
                  FirmOptions.map((data, i) => (
                    <option key={data.Id} value={data.Id}>
                      {data.Name}
                    </option>
                  ))}
              </Input>
            </Col>
          )}
          
          <Col>
            <Label for="SelectParticular">PARTICULAR</Label>
            <Input
              type="select"
              id="SelectParticular"
              name="F_PostMaster"
              value={F_PostMaster}
              onChange={(e) => handleChange(e)}
            >
              <option value="">Select</option>
              {PostOptions &&
                PostOptions.length > 0 &&
                PostOptions.map((data, i) => (
                  <option key={data.Id} value={data.Id}>
                    {data.Name}
                  </option>
                ))}
            </Input>
          </Col>
        </Row>
      </div>
    </div>
  );
};
export default THeader;
