import React from "react";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  FormControl,
  InputLabel,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { MenuItem } from "@mui/base";

export default function PersonalInfo({ setGender, setUserImage, userImage }) {
  return (
    <div>
      <div className="relative bg-gray-500 rounded-full border h-[150px] w-[150px] overflow-hidden">
        {userImage && (
          <img src={URL.createObjectURL(userImage)} alt="preview_image" />
        )}
        <div className="absolute top-0 h-full w-full flex justify-center items-center">
          <div className="flex gap-2">
            <label htmlFor="user_image">
              <CameraAltIcon className="text-white cursor-pointer" />
            </label>
            <DeleteIcon
              className="text-white cursor-pointer"
              onClick={() => setUserImage(null)}
            />
          </div>
        </div>
        <TextField
          type="file"
          id="user_image"
          accept="image/jpeg, image/jpg, image/png"
          onChange={(e) => setUserImage(e.target.files[0])}
          name="user_image"
          className="hidden"
        />
      </div>
      <div>
        <Typography variant="h6" className="font-semibold my-16">
          Personal Information
        </Typography>
        <div className="grid sm:grid-cols-2 gap-16">
          <TextField required label="Enter Name" name="name" />
          <TextField required name="date_of_birth" type="date" />
          <FormControl fullWidth>
            <InputLabel id="gender-label">Select Gender</InputLabel>
            <Select
              defaultValue=""
              onChange={(e) => setGender(e.target.value)}
              labelId="gender-label"
              name="gender"
              id="gender"
              label="Select Gender"
              required
            >
              <MenuItem value={0}>Female</MenuItem>
              <MenuItem value={1}>Male</MenuItem>
              <MenuItem value={2}>Other</MenuItem>
            </Select>
          </FormControl>
          <TextField required label="Enter Phone Number" name="user_phone" />
          <TextField required label="Enter Area" name="user_area" />
          <TextField required label="Enter City" name="user_city" />
          <TextField required label="Enter Zip Code" name="zip_code" />
          <TextField required label="Enter Country" name="country_id" />
          <TextField required label="Enter Passport Number" name="passport" />
          <TextField required label="Enter NID Number" name="nid" />
          <TextField required label="Enter Tin Number" name="tin" />
        </div>
      </div>
    </div>
  );
}
