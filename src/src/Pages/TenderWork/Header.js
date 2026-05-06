import React from 'react';
import {  Label, Input, Row, Col } from 'reactstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = (props) => {
const{
    FirmOptions,
    PartnerOptions,
    PostOptions,
    F_FirmMaster,
    F_PartnerMaster,
    F_PostMaster,
    handleHeader,
    partner,
    firm,
} =props;

return( 
<div className="page-content">
<div style={{ paddingRight: "300px", paddingLeft: "300px", paddingBottom: "10px", backgroundColor: '#c3e6cb', marginTop: '-70px' }}>
 
    <Row>  
     {partner &&
        <Col>
        <Label for="SelectPartner">Partner</Label>
        <Input
        type="select"
        id="SelectPartner"
        name="F_PartnerMaster"
        value={F_PartnerMaster}
        onChange={handleHeader}
        
         >
        <option value="">Select</option>
        {PartnerOptions && PartnerOptions.length > 0 &&
          PartnerOptions.map((data, i) => (
            <option key={data.Id} value={data.Id}>
              {data.Name}
            </option>
          ))}
        </Input>
        </Col>  
       }


       {firm &&
         <Col> 
         <Label for="SelectFirm">Firm</Label>
         <Input
         type="select"
         id="SelectFirm"
         name="F_FirmMaster"
         value={F_FirmMaster}
         onChange={handleHeader} 
         
        >
        <option value="">Select</option>
        { FirmOptions && FirmOptions.length > 0 &&
         FirmOptions.map((data, i) => (
        <option key={data.Id} value={data.Id}>
        {data.Name}
        </option>
        ))}
        </Input>
        </Col>
       }  
        
        <Col>
       <Label for="SelectPost">Post</Label>
        <Input
        type="select"
        id="selectPost"
        name="F_PostMaster"
        value={F_PostMaster}
         onChange={handleHeader}
        >
        <option value="">Select</option>
        {PostOptions && PostOptions.length > 0 &&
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
)
}
export default Header;