"use client";
import { useLazyGetCandidateStatsQuery } from "@/lib/features/candidate";
import React, { useEffect, useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import VoteImg from "/public/assets/vote-img.jpg";
import Image from "next/image";
import Vote from "./Vote";
import VoteSkeleton from "./VoteSkeleton";
import {
  OfficesTableData,
  useLazyGetOfficesQuery,
} from "@/lib/features/offices";

interface Props {
  total_votes: string | undefined;
}

const Votes = ({ total_votes }: Props) => {
  const [getCandidateStats, result] = useLazyGetCandidateStatsQuery();
  const [getAllOffices, { data, isSuccess, isFetching }] =
    useLazyGetOfficesQuery();

  useEffect(() => {
    getAllOffices();
    getCandidateStats("1");
  }, []);

  if (result.data) console.log(result.data);

  const [offices, setOffices] = useState<OfficesTableData[]>([]);

  useEffect(() => {
    if (isSuccess) {
      setOffices(data.payload.table_data);
    }
  }, [isFetching]);

  const officeNames = [...offices]
    .sort((a, b) => parseInt(a.id) - parseInt(b.id))
    .map((el) => el.name);

  // const offices = [
  //   "President",
  //   "Vice President",
  //   "General Secretary",
  //   "Financial Secretary",
  //   "Public Relations Officer",
  // ];

  const [office, setOffice] = useState("0");

  const changeOffice = async (direction: "forward" | "backward") => {
    const officesLength = offices.length;

    if (direction === "forward") {
      const newOffice = (parseInt(office) + 1) % officesLength;
      setOffice(newOffice.toString());
      await getCandidateStats((newOffice + 1).toString());
    } else {
      const newOffice =
        office !== "0" ? (parseInt(office) - 1) % officesLength : 4;
      setOffice(newOffice.toString());
      await getCandidateStats((newOffice + 1).toString());
    }
  };

  const sortedByVotes = result.data
    ? [...result.data?.payload].sort(
        (a, b) => parseInt(a.total_votes) - parseInt(b.total_votes)
      )
    : null;

  return (
    <div className="w-[40%] text-white">
      <div className=" flex bg-[#22222266] px-6 py-4 rounded-xl items-center">
        <div className="w-[60%] text-lg">
          <h1 className="font-semibold mb-2">Ongoing Elections</h1>
          <p className="text-[#f9f9f970] mb-6">President Student Council</p>
        </div>
        <div className="w-[40%] rounded-xl overflow-hidden">
          <Image src={VoteImg} alt="vote-img" />
        </div>
      </div>
      <div className="bg-[#22222266] mt-4 rounded-xl px-6 py-4 min-h-[15rem] flex flex-col justify-between">
        <div className="flex justify-between 400 mb-6">
          <div className="text-lg">
            <h1 className="font-semibold mb-2">Total Votes</h1>
            <p className="text-[#f9f9f970]">{total_votes}</p>
          </div>

          <button className="text-blue-600">Show all</button>
        </div>
        <div className="flex flex-col items-center">
          {result.isFetching ? (
            <VoteSkeleton />
          ) : (
            sortedByVotes?.map((el, index) => (
              <Vote
                key={index}
                index={index}
                candidate_id={el.candidate_id}
                firstname={el.firstname}
                middlename={el.middlename}
                lastname={el.lastname}
                total_votes={el.total_votes}
                voters_path={el.voters_path}
              />
            ))
          )}
        </div>
        <div className="flex  items-center justify-between ">
          <div
            className="cursor-pointer"
            onClick={() => changeOffice("backward")}
          >
            <IoIosArrowBack />
          </div>
          <p className="text-sm text-[#f9f9f970]">
            {officeNames[parseInt(office)]}
          </p>
          <div
            className="cursor-pointer"
            onClick={() => changeOffice("forward")}
          >
            <IoIosArrowForward />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Votes;
