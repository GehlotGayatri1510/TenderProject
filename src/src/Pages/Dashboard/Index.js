import React from "react";

import { Container } from "reactstrap";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import TableComponent from "./TableComponent";

const Dashboard = () => {
  document.title = "Dashboard | Tender";
  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="Welcome!" breadcrumbItem="Welcome !" />
          <TableComponent/>
          
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
