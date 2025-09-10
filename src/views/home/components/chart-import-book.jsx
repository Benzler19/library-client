import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { BookModel } from "../../../models";
import { Enum } from "../../../components/customComponent";

const book_model = new BookModel();
const language = localStorage.getItem("language") || "th";

const ChartImportBook = (props) => {
  //   const { year } = props;
  const [state, setState] = useState({});

  const fetchData = async () => {
    try {
      let book = await book_model.getCountBookByCategory();
      setState({ ...state, book: book.data, enumCatagory: Enum.category });
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const generateSeriesData = () => {
    if (!state.enumCatagory || !state.book) return { name: [], data: [] };
  
    const categoryMap = state.enumCatagory.reduce((map, cat) => {
      map[cat.id] = language === "th" ? cat.name : cat.en;
      return map;
    }, {});
  
    const result = {
      name: [],
      data: [],
    };
  
    const bookMap = state.book.reduce((map, entry) => {
      map[entry.category] = parseInt(entry.count_book, 10);
      return map;
    }, {});
  
    state.enumCatagory.forEach((cat) => {
      const count = bookMap[cat.id] || 0;
      result.name.push(categoryMap[cat.id]);
      result.data.push(count);
    });
  
    Object.keys(bookMap).forEach((bookCategory) => {
      if (!categoryMap[bookCategory]) {
        result.name.push(bookCategory);
        result.data.push(bookMap[bookCategory]);
      }
    });
  
    return result;
  };

  const seriesData = generateSeriesData();
  
  const chartData = {
    series: [
      {
        name: language === "th" ? "จำนวน" : "Quantity",
        data: seriesData.data,
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 350,
        stacked: false,
        toolbar: {
          show: false,
        },
      },
      title: {
        text: language == "th" ? "จำนวนหนังสือในการยืมแยกตามหมวดหมู่" : "Number of books borrowed by category",
        style: {
          fontSize: "20px",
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
      legend: {
        show: true,
        position: "bottom",
        offsetY: 5,
        fontFamily: "Noto Sans Thai",
        itemMargin: {
          horizontal: 7,
          vertical: 0,
        },
        formatter: function (val, opts) {
          const index = opts.seriesIndex;
          return `${seriesData.name[index]}`;
        },
      },
      tooltip: {
        x: {
          formatter: function (val, opts) {
            const index = opts.dataPointIndex;
            return `${seriesData.name[index]}`;
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          distributed: true,
          borderRadius: 6,
          borderRadiusApplication: "end", // 'around', 'end'
          borderRadiusWhenStacked: "last", // 'all', 'last'
          dataLabels: {
            position: "top",
            total: {
              enabled: true,
              style: {
                fontSize: "10px",
                fontFamily: "Noto Sans Thai",
              },
            },
          },
        },
      },
      xaxis: {
        type: "category",
        categories: seriesData.name.map((name) => name.split(' ')[0]),
        labels: {
          style: {
            colors: "#000000",
            fontFamily: "Noto Sans Thai",
          },
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        tickAmount: 10,
        min: 0,
        labels: {
          style: {
            colors: "#000000",
            fontSize: "10px",
            fontFamily: "Noto Sans Thai",
          },
          formatter: function (value) {
            return value.toFixed(0);
          },
        },
        axisBorder: {
          show: true,
          offsetX: 0,
          offsetY: 0,
        },

        title: {
          text: language == "th" ? "เล่ม" : "book",
          rotate: -90,
          offsetX: 10,
          offsetY: 0,
          style: {
            colors: "#000000",
            fontSize: "12px",
            fontFamily: "Noto Sans Thai",
          },
        },
      },
      // colors: ['#33b2df', '#546E7A', '#d4526e', '#13d8aa', '#A5978B', '#2b908f', '#f9a3a4', '#90ee7e',
      //   '#f48024', '#69d2e7'
      // ],
      colors: [
        '#8BADD3',
        '#E4A0B7',
        '#AEDCAE',
        '#FFA778',
        '#FF7B7B',
        '#F9E795',
        '#BEA9DF',
        '#D2A599',
        '#AFD7F6',
        '#A1ACB0'
      ]
    },
  };
  return (
    // <div className="max-lg:h-96 lg:h-full w-full ">
    //   <Chart options={chartData.options} series={chartData.series} type="bar" width="100%" height="100%" />
    // </div>
    <div className="max-lg:h-96 lg:h-full w-full ">
      {chartData.series.length === 0 ? (
        <p className="mt-6 text-xl text-center">ไม่มีการยืมหนังสือ</p>
      ) : (
        <Chart options={chartData.options} series={chartData.series} type="bar" width="100%" height="100%" />
      )}
    </div>
  );
};

export default ChartImportBook;
