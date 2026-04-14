import express from "express";
import cors from "cors";

const app = express();

app.use(cors()); // enable cors

app.get("/departments", (req, res) => {

  res.json({
    status: "success",
    data: {
      departments: [
        {
          id: 1,
          name: "Ringframe",
          machines: [
            {
              machineId: "RF-01",
              status: "Running",
              operators: [
                { id: 1, name: "Arun" },
                { id: 2, name: "Kumar" }
              ]
            },
            {
              machineId: "RF-02",
              status: "Stopped",
              operators: [
                { id: 3, name: "Ravi" }
              ]
            }
          ]
        },
        {
          id: 2,
          name: "Blowroom",
          machines: [
            {
              machineId: "BR-01",
              status: "Running",
              operators: [
                { id: 4, name: "Suresh" }
              ]
            }
          ]
        }
      ]
    }
  });

});

app.listen(5000, () => {
  console.log("API running on port 5000");
});