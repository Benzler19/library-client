import React, { useState, useEffect } from "react";
import { Card, Divider } from "primereact";
import { ChartMemberType, ChartTotalBook, ChartBorrowCate, ChartMemberAffiliation } from "./components";
import * as translater from "./components/translater";
import { BorrowModel } from "../../models";

const borrow_model = new BorrowModel();

const View = () => {
  const language = localStorage.getItem("language") || "th";
  const translate = translater.layout[0][language];
  const [state, setState] = useState({});
  const fetchData = async () => {
    const borrow = await borrow_model.getBorrowBy();
    const not_return = borrow.data.filter((item) => item.status_borrow === "1");
    setState({ ...state, borrow: borrow.data, not_return: not_return.length, });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const convert_format = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    return formattedDate;
  };

  return (
    <div className="lg:fixed lg:h-[calc(100vh_-_90px)] lg:w-[calc(100vw_-_180px)]">
      <div className="grid grid-cols-1 lg:grid-rows-[30%_70%] gap-3 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-full">
          <Card
            pt={{
              root: { className: "bg-[#f8f8f9] h-full" },
              body: { className: "h-full p-4" },
              content: { className: "lg:h-full p-0" },
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-full">
              <Card
                pt={{
                  root: { className: "rounded-md bg-[#9dcccd] text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <p className="text-lg sm:text-xl font-bold mt-2 ml-2">{translate.titleBorrow}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl sm:text-3xl ml-3">{state.borrow?.length || "0"}</p>
                  <img className="h-[4rem] sm:h-[3rem]" src="/image/return.png" />
                </div>
                <p className="text-lg ml-3 whitespace-pre-line leading-tight">{translate.textBorrow}</p>
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md bg-[#e69e9e] text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <p className="text-lg sm:text-xl font-bold mt-2 ml-2">{translate.titleNotReturn}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl sm:text-3xl ml-3">{state.not_return || "0"}</p>
                  <img className="h-[4rem] sm:h-[3rem]" src="/image/book.png" />
                </div>
                <p className="text-lg ml-3 whitespace-pre-line leading-tight">{translate.textNotReturn}</p>
              </Card>
            </div>
          </Card>
          <Card
            pt={{
              root: { className: "bg-[#f8f8f9] h-full" },
              body: { className: "h-full p-4" },
              content: { className: "lg:h-full p-0" },
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 h-full">
              <Card
                pt={{
                  root: { className: "rounded-md text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <ChartMemberType />
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <ChartMemberAffiliation />
              </Card>
            </div>
          </Card>
        </div>
        <div>
          <Card
            pt={{
              root: { className: "bg-[#f8f8f9] h-full" },
              body: { className: "h-full p-4" },
              content: { className: "lg:h-full p-0" },
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
              <Card
                pt={{
                  root: { className: "rounded-md bg-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0" },
                }}
              >
                <ChartTotalBook />
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md bg-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0" },
                }}
              >
                <ChartBorrowCate />
                {/* <ChartImportBook /> */}
              </Card>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default View;
