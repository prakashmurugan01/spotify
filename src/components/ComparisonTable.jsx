import React from "react";
import { Container, Table } from "react-bootstrap";
import { BsCheckCircle } from "react-icons/bs";

const ComparisonTable = () => {
  const features = [
    "Ad-free music listening",
    "Download to listen offline",
    "Play songs in any order",
    "High audio quality",
    "Listen with friends in real time",
    "Organise listening queue",
    "Listening insights (Your Sound Capsule)",
  ];

  return (
    <section className="bg-dark text-white py-5">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold">Experience the difference</h2>
          <p className="text-light">
            Go Premium and enjoy full control of your listening. Cancel anytime.
          </p>
        </div>

        <Table striped bordered hover responsive variant="dark" className="align-middle text-center">
          <thead>
            <tr>
              <th className="text-start">What you'll get</th>
              <th>Spotify's Free plan</th>
              <th>Spotify's Premium plans</th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, idx) => (
              <tr key={idx}>
                <td className="text-start">
                  <a href="#" className="text-white text-decoration-underline">{feature}</a>
                </td>
                <td>—</td>
                <td>
                  <BsCheckCircle className="text-white" size={20} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </section>
  );
};

export default ComparisonTable;
