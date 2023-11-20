import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

export default function QuickpayslipSettings() {
  const [editCompany, setEditCompany] = useState(true);
  const [editRegulated, setEditRegulated ] = useState(true);
  const columns = [
    "ORDINARY TIME",
    "MATERNITY LEAVE",
    "PAID SICK LEAVE RATE",
    "DOUBLE OVERTIME RATE",
    "RECUPERATED HOURS",
    "BONUS",
    "HOLIDAY RATE",
    "OVERTIME RATE",
  ];

  const [values, setValues] = useState({
    "ORDINARY TIME": 80,
    "MATERNITY LEAVE": 80,
    "PAID SICK LEAVE RATE": 80,
    "DOUBLE OVERTIME RATE": 160,
    "RECUPERATED HOURS": 80,
    "BONUS": 80,
    "HOLIDAY RATE": 80,
    "OVERTIME RATE": 80,
  });

  console.log(values);

  const handleChange = (columnName, value) => {
    setValues((prevValues) => ({
      ...prevValues,
      [columnName]: value,
    }));
  };
  return (
    <Paper className="m-24 p-24">
      <section>
        <div className="flex justify-between items-center">
          <Typography variant="h6" className="font-semibold mb-16">
            Company Payslip Settings
          </Typography>
          <Button
            onClick={() => setEditCompany(!editCompany)}
            variant="contained"
            color="secondary"
            size="small"
          >
            {editCompany ? "Edit" : "Cancel"}
          </Button>
        </div>
        <div className="mt-24 grid sm:grid-cols-2 gap-24">
          <TextField
            label="NUMBER OF WORKING DAYS (PER WEEK)"
            defaultValue={"5"}
            fullWidth
            disabled={editCompany}
          />
          <TextField
            label="WORKING HOURS PER DAY"
            defaultValue={"5"}
            fullWidth
            disabled={editCompany}
          />
          <TextField
            label="LUNCH & OTHERS PER DAY"
            defaultValue={"5"}
            fullWidth
            disabled={editCompany}
          />
          <TextField
            label="WORKING HOURS PER WEEK"
            defaultValue={"5"}
            fullWidth
            disabled={editCompany}
          />
        </div>
        {!editCompany && (
          <Button
            onClick={() => setEditCompany(!editCompany)}
            variant="contained"
            color="secondary"
            className="mt-16"
          >
            Update
          </Button>
        )}
      </section>
      <section className="mt-48">
        <div className="flex justify-between items-center">
          <Typography variant="h6" className="font-semibold mb-16">
            REGULATED MINIMUM BASE RATE
          </Typography>
          <Button
            onClick={() => setEditRegulated(!editRegulated)}
            variant="contained"
            color="secondary"
            size="small"
          >
            {editRegulated ? "Edit" : "Cancel"}
          </Button>
        </div>
        <div className="mt-24">
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell key={index}>{column}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {columns.map((column, index) => (
                    <TableCell key={index}>
                      <TextField
                        variant="outlined"
                        fullWidth
                        type="number"
                        value={values[column]}
                        disabled={editRegulated}
                        onChange={(e) => handleChange(column, e.target.value)}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        {!editRegulated && (
          <Button
            onClick={() => setEditRegulated(!editRegulated)}
            variant="contained"
            color="secondary"
            className="mt-16"
          >
            Update
          </Button>
        )}
      </section>
    </Paper>
  );
}
