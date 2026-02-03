import React from "react";
import HeadPrivacyAndService from "../headPrivacyAndService/HeadPrivacyAndService";
import BodyService from "../bodyService/BodyService";

export default function ServicesPage() {
  /***************************** Start Hero Section *********************************/
  const privacy_service_data = {
    namePage: "شروط الخدمة",
    icon: "fa-regular fa-file-lines",
    firstPart: "شروط الخدمة",
    paragraphHead: "آخر تحديث: 15 يناير 2026",
  }; //data of privacy_service_data section of services
  /***************************** End Hero Section *********************************/

  /***************************** Start BodyPrivacyAndService Section *********************************/
  const privacy_service_body = {
    paragraphIcon: "fa-triangle-exclamation",
    paragraphStyle: "warningService",
    paragraphTitle: "إشعار مهم",
    paragraph:
      "يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بهذه الشروط.",
  }; //data of privacy_service_data section of services
  /***************************** End BodyPrivacyAndService Section *********************************/

  return (
    <>
      <HeadPrivacyAndService dataPage={privacy_service_data} />
      <section className="privacy_service_body">
        <div className="container py-5">
          <div className="row justify-content-center">
            <BodyService privacy_service_body={privacy_service_body} />
          </div>
        </div>
      </section>
    </>
  );
}
