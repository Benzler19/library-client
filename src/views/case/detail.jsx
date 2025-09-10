import React, { useEffect, useState, useRef } from "react";
import { DataTable, Column, Button, Menu } from "primereact";
import { SubcaseModel } from "../../models";
import { translateBook } from "./component/translater";
import { useParams } from "react-router-dom";
import Modal from "./component/modal"; // นำเข้าคอมโพเนนต์ Modal
import Swal from "sweetalert2";

const subcase_model = new SubcaseModel();

const Detail = () => {
  const { case_table_uuid } = useParams();
  const language = localStorage.getItem("language") || "th";
  const translate = translateBook.detail[language];
  const [state, setState] = useState({
    subcases: [],
    subcase_table_uuid: null,
  });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedRowData, setSelectedRowData] = useState(null);

  const menuRight = useRef(null);

  useEffect(() => {
    fetchData();
  }, [case_table_uuid]);

  const fetchData = async () => {
    try {
      const response = await subcase_model.getSubcaseByGroup();
      if (Array.isArray(response.data)) {
        const filterdata = response.data.filter(
          (item) => item.case_table_uuid === case_table_uuid
        );
        setState((prevState) => ({
          ...prevState,
          subcases: filterdata,
        }));
      } else {
        console.error("Expected an array but got:", response.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const menu = [
    {
      label: translate.menuEdit,
      icon: "pi pi-file-edit",
      command: async () => {
        const selectedData = state.subcases.find(
          (subcase) => subcase.subcase_table_uuid === state.subcase_table_uuid
        );
        setModalType("updateSubcase");
        setSelectedRowData(selectedData);
        setShowModal(true);
      },
    },
    {
      label: translate.menuDelete,
      icon: "pi pi-times-circle",
      command: () => {
        _onDelete(state.subcase_table_uuid);
      },
    },
  ];

  const openModal = (type) => {
    setModalType(type);
    setSelectedRowData(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRowData(null);
    fetchData(); // Refresh data after modal closes
  };

  const _onDelete = (code) => {
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันลบรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        const res = await subcase_model.deleteSubcaseById({
          subcase_table_uuid: code,
        });
        if (res.require) {
          Swal.fire({
            title: "ลบรายการแล้ว !",
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then(() => {
            location.reload();
          });
        } else {
          Swal.fire({
            title: "เกิดข้อผิดพลาด !",
            text: "ไม่สามารถดำเนินการได้ !",
            icon: "error",
          });
        }
      }
    });
  };

  return (
    <div>
      <Button
        className="h-6 text-xs"
        label="เพิ่ม Subcase"
        severity="success"
        onClick={() => openModal("subcase")}
      />
      <DataTable value={state.subcases}>
        <Column
          header={translate.datatableNo}
          body={(row, idx) => idx.rowIndex + 1}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="subcase_name"
          header={translate.casesubname}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_name"
          header={translate.bookName}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_id"
          header={translate.bookId}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_title"
          header={translate.bookTitle}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="synopsis"
          header={translate.Synopsis}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          header={translate.datatableManage}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
          body={(rowData) => (
            <div>
              <Button
                className="w-6 h-4 rotate-90"
                severity="secondary"
                icon="pi pi-ellipsis-v"
                text
                onClick={(event) => {
                  if (menuRight.current) {
                    menuRight.current.toggle(event);
                  }
                  setState({
                    ...state,
                    subcase_table_uuid: rowData.subcase_table_uuid,
                  });
                }}
                aria-controls="popup_menu"
                aria-haspopup
              />
              <Menu
                model={menu}
                popup
                ref={menuRight}
                id="popup_menu_right"
                popupAlignment="right"
              />
            </div>
          )}
        />
      </DataTable>
      <Modal
        show={showModal}
        type={modalType}
        onClose={closeModal}
        rowData={selectedRowData}
        case_table_uuid={case_table_uuid}
      />
    </div>
  );
};

export default Detail;
