import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { UserModel } from "../../../models";

const user_model = new UserModel();
const language = localStorage.getItem("language") || "th";

const ChartMemberType = (props) => {
  const [state, setState] = useState({ member: []});

  const fetchData = async () => {
    try {    
      let member = await user_model.getCountMemberBy();
      setState({ ...state, member: member.data });
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const generateSeriesData = () => {
    let generalStudentsCount = 0;
    let membersCount = 0;

    state.member?.forEach((entry) => {
      if (entry.user_status === 0) {
        generalStudentsCount += entry.count;
      } else if (entry.user_status === 1) {
        membersCount += entry.count;
      }
    });

    return {
      series: [generalStudentsCount, membersCount],
      labels: language === "th" ? ["นักเรียนทั่วไป", "สมาชิก"] : ["General students", "Members"],
    };
  };

  const seriesData = generateSeriesData();

  const chartData = {
    series: seriesData.series,
    options: {
      chart: {
        type: "pie",
        height: 350,
        stacked: false,
        toolbar: {
          show: false,
        },
      },
      title: {
        text: language == "th" ? "จำนวนสมาชิกแยกตามประเภท" : "Number of members by type",
        style: {
          fontSize: "16px",
          fontWeight: "bold",
          fontFamily: "Noto Sans Thai",
          color: "#263238",
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: "bottom",
              offsetY: 0,
            },
          },
        },
      ],
      labels: seriesData.labels,
      legend: {
        show: true,
        position: "right",
        fontFamily: "Noto Sans Thai",
      },
      
      colors: [
        '#96CFCF',
        '#A9B5E3',
      ]
    },
  };
  return (
    <div className="max-lg:h-60 lg:h-full w-full ">
      {chartData.series.length === 0 ? (
        <p className="mt-6 text-xl text-center">ไม่มีสมาชิก</p>
      ) : (
        <Chart options={chartData.options} series={chartData.series} type="pie" width="100%" height="100%" />
      )}
    </div>
  );
};

export default ChartMemberType;
