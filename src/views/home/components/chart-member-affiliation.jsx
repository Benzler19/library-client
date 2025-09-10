import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { UserModel } from "../../../models";
import { Enum } from "../../../components/customComponent"

const user_model = new UserModel();
const language = localStorage.getItem("language") || "th";

const ChartMemberAffiliation = (props) => {
  const [state, setState] = useState({ member: []});

  const fetchData = async () => {
    try {    
      let member = await user_model.getCountMemberByClasses();
      setState({ ...state, member: member.data, enum_classes: Enum.class_student });
    } catch (error) {
      console.log("error", error);
    }
  };
console.log('state', state)
  useEffect(() => {
    fetchData();
  }, []);

  const generateSeriesData = () => {
    if (!state.enum_classes || !state.member) return { series: [], labels: [] };
  
    const classesMap = state.enum_classes.reduce((map, classes) => {
      map[classes.id] =classes.name;
      return map;
    }, {});
  
    const result = {
      series: [],
      labels: [],
    };
  
    const memberMap = state.member.reduce((map, entry) => {
      map[entry.classes] = parseInt(entry.count, 10);
      return map;
    }, {});
  
    state.enum_classes.forEach((classes) => {
      const count = memberMap[classes.id] || 0;
      result.labels.push(classesMap[classes.id]);
      result.series.push(count);
    });
  
    Object.keys(memberMap).forEach((memberClasses) => {
      if (!classesMap[memberClasses]) {
        result.labels.push(memberClasses);
        result.series.push(memberMap[memberClasses]);
      }
    });
  
    return result;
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
        text: language == "th" ? "จำนวนสมาชิกแยกตามสังกัด" : "Number of members by affiliation",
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
        '#FFF1AC', '#FFB6B9', '#4ABBF3', '#D5A4CF', '#95E1D3', '#E2AF90',
        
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

export default ChartMemberAffiliation;
