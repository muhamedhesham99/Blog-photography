import React from "react";
import HeadPrivacyAndService from "../headPrivacyAndService/HeadPrivacyAndService";
import BodyPrivacy from "../bodyPrivacy/BodyPrivacy";

export default function Privacy() {
  /***************************** Start Hero Section *********************************/
  const privacy_service_data = {
    namePage: "سياسة الخصوصية",
    icon: "fa-solid fa-lock",
    firstPart: "سياسة الخصوصية",
    paragraphHead: "آخر تحديث: 15 يناير 2026",
  }; //data of privacy_service_data section of privacy
  /***************************** End Hero Section *********************************/

  /***************************** Start BodyPrivacyAndService Section *********************************/
  const privacy_service_body = {
    paragraphIcon: "fa-shield",
    paragraphStyle: "warningPrivacy",
    paragraphTitle: "خصوصيتك تهمنا",
    paragraph: "نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه.",
  }; //data of privacy_service_data section of privacy
  /***************************** End BodyPrivacyAndService Section *********************************/
  return (
    <>
      <HeadPrivacyAndService dataPage={privacy_service_data} />
      <section className="privacy_service_body">
        <div className="container py-5">
          <div className="row justify-content-center">
            <BodyPrivacy
              privacy_service_body={privacy_service_body}
            />
          </div>
        </div>
      </section>
    </>
  );
}


