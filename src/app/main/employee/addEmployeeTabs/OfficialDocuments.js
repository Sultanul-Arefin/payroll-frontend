import React, { useState } from "react";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import { TextField } from "@mui/material";

export default function OfficialDocuments() {
  const [contactLetter, setContractLetter] = useState(null);
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-16">
      <div className="flex flex-col gap-8 p-8 items-center">
        <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
          {contactLetter && (
            <img
              src={URL.createObjectURL(contactLetter)}
              alt="preview_image"
              className="min-h-full"
            />
          )}
          <div className="absolute top-0 h-full w-full flex justify-center items-center">
            <div className="flex gap-2">
              <label htmlFor="user_image">
                <CameraAltIcon className="text-white cursor-pointer" />
              </label>
              <DeleteIcon
                className="text-white cursor-pointer"
                onClick={() => setContractLetter(null)}
              />
            </div>
          </div>
          <TextField
            type="file"
            id="user_image"
            accept="image/jpeg, image/jpg, image/png"
            onChange={(e) => setContractLetter(e.target.files[0])}
            name="user_image"
            className="hidden"
          />
        </div>
        <p className="font-semibold">Passport</p>
      </div>
      <div className="flex flex-col gap-8 p-8 items-center">
        <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
          {contactLetter && (
            <img
              src={URL.createObjectURL(contactLetter)}
              alt="preview_image"
              className="min-h-full"
            />
          )}
          <div className="absolute top-0 h-full w-full flex justify-center items-center">
            <div className="flex gap-2">
              <label htmlFor="user_image">
                <CameraAltIcon className="text-white cursor-pointer" />
              </label>
              <DeleteIcon
                className="text-white cursor-pointer"
                onClick={() => setContractLetter(null)}
              />
            </div>
          </div>
          <TextField
            type="file"
            id="user_image"
            accept="image/jpeg, image/jpg, image/png"
            onChange={(e) => setContractLetter(e.target.files[0])}
            name="user_image"
            className="hidden"
          />
        </div>
        <p className="font-semibold">VISA</p>
      </div>
      <div className="flex flex-col gap-8 p-8 items-center">
        <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
          {contactLetter && (
            <img
              src={URL.createObjectURL(contactLetter)}
              alt="preview_image"
              className="min-h-full"
            />
          )}
          <div className="absolute top-0 h-full w-full flex justify-center items-center">
            <div className="flex gap-2">
              <label htmlFor="user_image">
                <CameraAltIcon className="text-white cursor-pointer" />
              </label>
              <DeleteIcon
                className="text-white cursor-pointer"
                onClick={() => setContractLetter(null)}
              />
            </div>
          </div>
          <TextField
            type="file"
            id="user_image"
            accept="image/jpeg, image/jpg, image/png"
            onChange={(e) => setContractLetter(e.target.files[0])}
            name="user_image"
            className="hidden"
          />
        </div>
        <p className="font-semibold">Work Permit</p>
      </div>
      <div className="flex flex-col gap-8 p-8 items-center">
        <div className="relative bg-gray-400 h-[200px] w-[200px] overflow-hidden shadow">
          {contactLetter && (
            <img
              src={URL.createObjectURL(contactLetter)}
              alt="preview_image"
              className="min-h-full"
            />
          )}
          <div className="absolute top-0 h-full w-full flex justify-center items-center">
            <div className="flex gap-2">
              <label htmlFor="user_image">
                <CameraAltIcon className="text-white cursor-pointer" />
              </label>
              <DeleteIcon
                className="text-white cursor-pointer"
                onClick={() => setContractLetter(null)}
              />
            </div>
          </div>
          <TextField
            type="file"
            id="user_image"
            accept="image/jpeg, image/jpg, image/png"
            onChange={(e) => setContractLetter(e.target.files[0])}
            name="user_image"
            className="hidden"
          />
        </div>
        <p className="font-semibold">Immigration Application</p>
      </div>
    </section>
  );
}
