import React from "react";
import { Link } from "react-router-dom";

export default function BodyService({ privacy_service_body }) {
  const { paragraphIcon, paragraphStyle, paragraphTitle, paragraph } =
    privacy_service_body;
  return (
    <div className="col-12">
      <div className={paragraphStyle}>
        <div className="fs-5 d-flex align-items-start justify-content-start">
          <div className="ms-3">
            <i className={`fa-solid ${paragraphIcon} mt-2`}></i>
          </div>
          <div className="fs-6">
            <h3>{paragraphTitle}</h3>
            <p>{paragraph}</p>
          </div>
        </div>
      </div>
      {/* Start Question 1 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            1
          </span>
          <h3>الموافقة على الشروط</h3>
        </div>
        <p>
          بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه
          وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه
          الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 2 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            2
          </span>
          <h3>رخصة الاستخدام</h3>
        </div>

        <p>
          يُمنح الإذن للوصول المؤقت إلى المواد على موقع عدسة للعرض الشخصي غير
          التجاري فقط. هذا منح ترخيص وليس نقل ملكية.
        </p>

        <h6 className="mb-3">بموجب هذا الترخيص لا يجوز لك:</h6>

        <ul>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            تعديل أو نسخ المواد
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            استخدام المواد لأي غرض تجاري أو للعرض العام
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            محاولة فك أو عكس هندسة أي برنامج على الموقع
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            إزالة أي حقوق نشر أو علامات ملكية من المواد
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر
          </li>
        </ul>
      </div>
      {/* End Question */}

      {/* Start Question 3 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            3
          </span>
          <h3>إخلاء المسؤولية</h3>
        </div>
        <p>
          المواد الموجودة على موقع عدسة مقدمة على أساس "كما هي". عدسة لا يقدم أي
          ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 4 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            4
          </span>
          <h3>القيود</h3>
        </div>
        <p>
          في أي حال من الأحوال، لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة
          عن استخدام أو عدم القدرة على استخدام المواد على الموقع.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 5 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            5
          </span>
          <h3>محتوى المستخدم</h3>
        </div>

        <p>
          إذا نشرت محتوى على موقعنا (مثل التعليقات)، فإنك تمنحنا ترخيصاً غير
          حصري وعالمي ومجاني لاستخدام هذا المحتوى وإعادة إنتاجه وتعديله وتوزيعه.
        </p>

        <h6 className="mb-3">يجب ألا يكون محتواك:</h6>

        <ul>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            أن يكون تشهيرياً أو فاحشاً أو مسيئاً
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            انتهاك حقوق الملكية الفكرية للآخرين
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            احتواء فيروسات أو أكواد ضارة
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            انتهاك أي قوانين أو لوائح معمول بها
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-xmark  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            الإعلان عن منتجات أو خدمات غير مصرح بها
          </li>
        </ul>
      </div>
      {/* End Question */}

      {/* Start Question 6 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            6
          </span>
          <h3>التعديلات</h3>
        </div>
        <p>
          قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا
          الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 7 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            7
          </span>
          <h3>معلومات الاتصال</h3>
        </div>
        <p>إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا:</p>
        <a
          href="mailto:hello@adasah.com"
          className="text-decoration-none"
          style={{ color: "darkorange" }}
        >
          <i className="fa-regular fa-envelope fs-5 ms-2"></i>
          <span>hello@adasah.com</span>
        </a>
      </div>
      {/* End Question */}

      <hr />

      <div className="text-center" style={{ color: "#737373" }}>
        باستخدام موقعنا، فإنك توافق على سياسة الخصوصية هذه. انظر أيضاً{" "}
        <Link
          to={"/privacy"}
          className="text-decoration-none"
          style={{ color: "darkorange" }}
          onClick={() => window.scrollTo(0, 0)}
        >
          سياسة الخصوصية
        </Link>
      </div>
    </div>
  );
}
