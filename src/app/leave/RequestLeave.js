import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { toast } from "react-toastify";
import PostHeader from "src/helpers/PostHeader";

export default function RequestLeave() {
  const [selectedDates, setSelectedDates] = useState([]);

  const handleDateChange = (event) => {
    const selectedDate = event.target.value;
    setSelectedDates((prevSelectedDates) => [
      ...prevSelectedDates,
      selectedDate,
    ]);
  };
  const handleRequestLeave = (e) => {
    e.preventDefault();
    const form = e.target;
    const leave_type = form.leave_type.value;
    const leave_message = form.leave_message.value;
    const dates = selectedDates;
    const postData = { leave_type, leave_message, dates };
    console.log(postData);
    const requestOptions = {
        method: "POST",
        headers: PostHeader,
        body: JSON.stringify(postData),
      };
  
      fetch(`https://tellpe.com/api/v1/leave-store`, requestOptions)
        .then((response) => response.json())
        .then((jsonResponse) => {
          if (jsonResponse.status === "success") {
            form.reset();
            toast.success(jsonResponse.message);
          } else if (jsonResponse.status === "error") {
            toast.error(jsonResponse.message);
          }
        })
        .catch((error) => console.error(error));
  };
  return (
    <form onSubmit={handleRequestLeave}>
      <div className="grid sm:grid-cols-2 gap-16">
        <div>
          <p className="mb-8 font-semibold">Select Dates:</p>
          <TextField type="date" onChange={handleDateChange} fullWidth />
        </div>
        <div>
          <p className="mb-8 font-semibold">Selected Dates:</p>
          <ul className="grid grid-cols-4 md:grid-cols-6 gap-6">
            {selectedDates.map((date, index) => (
              <li
                key={index}
                className="p-4 bg-gray-300 font-semibold rounded-full w-fit text-sm"
              >
                {date}
              </li>
            ))}
          </ul>
        </div>
        <FormControl className="w-full">
          <InputLabel id="leave-label">Leave reason</InputLabel>
          <Select
            defaultValue=""
            labelId="leave-label"
            name="leave_type"
            id="leave_type"
            label="Leave reason"
          >
            <MenuItem value={1}>Annual</MenuItem>
            <MenuItem value={2}>Sick</MenuItem>
            <MenuItem value={3}>Unpaid</MenuItem>
            <MenuItem value={4}>Maternity</MenuItem>
          </Select>
        </FormControl>
        <TextField label="Enter Message" name="leave_message"/>
        <div>
          <input
            className="relative m-0 block w-full min-w-0 flex-auto cursor-pointer rounded border border-solid border-neutral-300 bg-clip-padding px-3 py-[8px] font-normal leading-[2.15] text-neutral-700 transition duration-300 ease-in-out file:-mx-3 file:-my-[0.32rem] file:cursor-pointer file:overflow-hidden file:rounded-none file:border-0 file:border-solid file:border-inherit file:bg-navy file:px-3 file:py-[8px] file:text-white file:transition file:duration-150 file:ease-in-out file:[border-inline-end-width:1px] file:[margin-inline-end:0.75rem] hover:file:bg-neutral-200 focus:border-primary focus:text-neutral-700 focus:shadow-te-primary focus:outline-none dark:border-neutral-600 dark:text-neutral-200 dark:file:bg-neutral-700 dark:file:text-neutral-100 dark:focus:border-primary"
            id="formFileLg"
            type="file"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          className="mt-16"
          type="submit"
          variant="contained"
          color="secondary"
        >
          Submit
        </Button>
      </div>
    </form>
  );
}
