import React from "react";
import { PieChart } from "@mui/x-charts/PieChart";

function PieChartView() {

  // sample data
  const data = [
    { id: 0, value: 10, label: "Running" },
    { id: 1, value: 5, label: "Idle" },
    { id: 2, value: 3, label: "Maintenance" },
  ];

  return (
    <div>
      <h2>Machine Status Pie Chart</h2>

      <PieChart
        width={400}
        height={300}
        series={[{ data: data }]}
      />
    </div>
  );
}

export default PieChartView;