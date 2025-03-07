"use client";
import DashboardLayout from "@/components/DashboardLayout";
import React, { useEffect } from "react";

import { useState } from "react";
import { FileButton, Group, Modal, Button } from "@mantine/core";
import {
  useBulkUploadVotersMutation,
  useLazyGetAllVoterQuery,
} from "@/lib/features/voters";
import Spinner from "@/components/Spinner";
import { notifications } from "@mantine/notifications";
import { errorColor, successColor } from "@/utils/constants";
import { FaRegTrashAlt } from "react-icons/fa";

type Props = {};
const csvTemplate = `firstname,lastname,middlename,email,matric_number,status\nJohn,Doe,Michael,johndoe@example.com,123456,1\nJane,Smith,Ann,janesmith@example.com,654321,1`;

const voters_data = [
  {
    id: "62",
    firstname: "Samuel",
    lastname: "Adelowo",
    middlename: "Damilare",
    email: "samueladelowo92@gmail.com",
    matric_number: "214850",
    status: "1",
    voters_path: null,
    created_at: "2024-09-29 08:58:12",
    username: "samuel192",
    password: "password123"
  },
  {
    id: "61",
    firstname: "Iyanuoluwa",
    lastname: "Oluwatade",
    middlename: "Isaac",
    email: "iyanuoluwaoluwatade@gmail.com",
    matric_number: "214907",
    status: "1",
    voters_path: null,
    created_at: "2024-09-29 08:58:12",
    username: "iyanuoluwa",
    password: "password456"
  },
];

const VoterPage = (props: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [getAllVoters, result] = useLazyGetAllVoterQuery();
  const [bulkUploadVoters, { isError, isLoading, isSuccess, data, error }] =
    useBulkUploadVotersMutation();
  const [paginationData, setPaginatioData] = useState({
    start: 0,
    len: 100,
  });
  const [showTemplate, setShowTemplate] = useState(false);

  useEffect(() => {
    getAllVoters({
      start: paginationData.start,
      len: paginationData.len,
    });
  }, []);

  useEffect(() => {
    if (isError) {
      notifications.show({
        message: (error as any).data?.message || "Something went wrong",
        color: errorColor,
      });
    }

    if (isSuccess) {
      if (data.status) {
        notifications.show({
          title: "Success",
          message: "csv uploaded successfully",
          color: successColor,
        });
      } else {
        notifications.show({
          message: data?.message,
          color: errorColor,
        });
      }
    }
  }, [isError, isSuccess]);

  const [selectedVoters, setSelectedVoters] = useState<string[]>([]);

  const handleSelectVoter = (id: string) => {
    if (selectedVoters.includes(id)) {
      setSelectedVoters(selectedVoters.filter((el) => el !== id));
    } else {
      setSelectedVoters([...selectedVoters, id]);
    }
  };

  const isVoterSelected = (id: string) => {
    return selectedVoters.includes(id);
  };

  const [showMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const handleDeleteMultipleVoters = async () => {};

  const [showSingleDeleteModal, setShowSingleDeleteModal] = useState(false);
  const handleDeleteSingleVoter = async () => {};
    
  const downloadTemplate = () => {
    const blob = new Blob([csvTemplate], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "voter_template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="py-[5rem] px-[3rem] text-white">
      <DashboardLayout>
        <div className="w-[70%] px-[5rem]">
          <>
            <Group justify="center">
              <FileButton onChange={setFile} accept=".csv">
                {(props) => (
                  <button
                    className="py-2 px-4 disabled:opacity-50 w-[9rem] flex justify-center rounded-md bg-blue-600"
                    {...props}
                  >
                    Upload Voters
                  </button>
                )}
              </FileButton>
              <Button color="blue" onClick={() => setShowTemplate(true)}>
                View Template
              </Button>
              <Button color="green" onClick={downloadTemplate}>
                Download Template
              </Button>
            </Group>

            {file && (
              <div className="text-center">
                <p className="mt-4 text-white">Selected File: {file.name}</p>
                <button
                  onClick={() => {
                    if (file) {
                      bulkUploadVoters(file);
                    }
                  }}
                  disabled={isLoading}
                  className="w-[5rem] flex text-sm justify-center mx-auto bg-blue-400 disabled:bg-blue-100 px-4 py-2 rounded-md mt-4"
                >
                  {isLoading ? (
                    <div className="w-[1rem] py-1">
                      <Spinner />
                    </div>
                  ) : (
                    "Submit"
                  )}
                </button>
              </div>
            )}
            <Modal
              opened={showTemplate}
              onClose={() => setShowTemplate(false)}
              title="CSV Template Format"
            >
              <pre className="bg-gray-900 p-4 text-white rounded-md overflow-x-auto">
                {csvTemplate}
              </pre>
            </Modal>
          </>

          <div className="mt-[3.5rem]">
            <h1 className="font-bold text-2xl">Registered Voters</h1>

            {selectedVoters.length ? (
              <div className="flex justify-between items-center mt-4">
                <p className="text-lg">
                  Selected Voters: {selectedVoters.length}
                </p>
                <button
                  onClick={() => setShowMultipleDeleteModal(true)}
                  className="py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300"
                >
                  Delete
                </button>
              </div>
            ) : null}

            <div className="">
              {result.isFetching ? (
                <div className="mt-[2rem]">
                  <div className="animate-pulse mt-4 bg-gray-500 w-full h-[5rem] rounded-md"></div>
                  <div className="animate-pulse mt-4 bg-gray-500 w-full h-[5rem] rounded-md"></div>
                  <div className="animate-pulse mt-4 bg-gray-500 w-full h-[5rem] rounded-md"></div>
                  <div className="animate-pulse mt-4 bg-gray-500 w-full h-[5rem] rounded-md"></div>
                  <div className="animate-pulse mt-4 bg-gray-500 w-full h-[5rem] rounded-md"></div>
                </div>
              ) : (
                <div className="mt-[2rem]">
                  {result.data?.payload.table_data.map((el) => (
                    <div
                      key={el.id}
                      className="bg-[#22222266] cursor-pointer w-full flex items-center rounded-md px-6 py-6 mb-6"
                    >
                      <input
                        type="checkbox"
                        className="mr-4 h-6 w-6 text-blue-600 bg-gray-300 rounded border-gray-300 focus:ring-blue-500"
                        checked={isVoterSelected(el.matric_number)}
                        onClick={(e) => {
                          handleSelectVoter(el.matric_number);
                        }}
                      />
                      <div className="mr-auto">
                        <p className="mb-2">
                          {el.firstname}&nbsp;
                          {el.lastname}
                        </p>
                        <p className="text-[#b3b3b386]">{el.email}</p>
                        <p className="text-[#b3b3b386]">Username: {el.username}</p>
                        <p className="text-[#b3b3b386]">Password: ********</p>
                      </div>
                      <div className="">{el.matric_number}</div>
                      <div className="ml-4 my-auto">
                        <button
                          onClick={() => setShowSingleDeleteModal(true)}
                          className="text-red-600 hover:text-red-800 "
                        >
                          <FaRegTrashAlt size="20" />
                        </button>
                      </div>

                      {showSingleDeleteModal ? (
                        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                          <div className="bg-white p-6 rounded-md shadow-md text-black">
                            <h2 className="text-xl font-bold mb-4">
                              Delete Voter
                            </h2>
                            <p>
                              Are you sure you want to delete this voter "
                              {el.matric_number}"?
                            </p>
                            <div className="mt-4 flex justify-end">
                              <button
                                onClick={() => {
                                  setShowSingleDeleteModal(false);
                                }}
                                className="py-2 px-4 bg-gray-300 text-black rounded-md mr-2"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={handleDeleteSingleVoter}
                                className="py-2 px-4 bg-red-600 text-white rounded-md"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {result.data
                ? Array.from({
                    length: Math.floor(result.data.payload.length / 100) + 1,
                  }).map((el, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        getAllVoters({
                          len: 100,
                          start: index * 100,
                        });
                        setPaginatioData({
                          ...paginationData,
                          start: index * 100,
                        });
                      }}
                      className={`${
                        paginationData.start === index * 100
                          ? "bg-blue-600 text-white"
                          : "bg-gray-300 text-black"
                      } px-4 py-2 rounded-md transition-colors duration-300 hover:bg-blue-500 hover:text-white`}
                    >
                      {index + 1}
                    </button>
                  ))
                : null}
            </div>
          </div>
        </div>

        {showMultipleDeleteModal ? (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-md shadow-md text-black">
              <h2 className="text-xl font-bold mb-4">Delete Voters</h2>
              <p>
                Do you want to delete these voters{" "}
                {JSON.stringify(
                  selectedVoters.length > 5
                    ? selectedVoters.slice(0, 5).concat("...")
                    : selectedVoters
                )}
                ?
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedVoters([]);
                    setShowMultipleDeleteModal(false);
                  }}
                  className="py-2 px-4 bg-gray-300 text-black rounded-md mr-2"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteMultipleVoters}
                  className="py-2 px-4 bg-red-600 text-white rounded-md"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </DashboardLayout>
    </div>
  );
};

export default VoterPage;
