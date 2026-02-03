import React from "react";
import { Link } from "react-router-dom";

export default function BodyPrivacy({ privacy_service_body }) {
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
          <h3>مقدمة</h3>
        </div>
        <p>
          مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية.
          ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة
          موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 2 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            2
          </span>
          <h3>المعلومات التي نجمعها</h3>
        </div>
        <ul>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            <span className="text-white fw-bolder ">بيانات الهوية: </span>
            تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه.
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            <span className="text-white fw-bolder "> بيانات الاتصال: </span>
            تشمل عنوان البريد الإلكتروني.
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            <span className="text-white fw-bolder "> البيانات التقنية: </span>
            تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل.
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            <span className="text-white fw-bolder "> بيانات الاستخدام: </span>
            تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا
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
          <h3>كيف نستخدم معلوماتك</h3>
        </div>
        <ul>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لتقديم خدمتنا والحفاظ عليها
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لإخطارك بالتغييرات في خدمتنا
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لتقديم دعم العملاء
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لمراقبة استخدام خدمتنا
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            لاكتشاف ومنع ومعالجة المشاكل التقنية
          </li>
        </ul>
      </div>
      {/* End Question */}

      {/* Start Question 4 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            4
          </span>
          <h3>ملفات تعريف الارتباط</h3>
        </div>
        <p>
          نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على
          موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة
          عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط،
          فقد لا تتمكن من استخدام بعض أجزاء موقعنا.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 5 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            5
          </span>
          <h3>أمان البيانات</h3>
        </div>
        <p>
          لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها
          أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى
          بياناتك الشخصية لأولئك الذين لديهم حاجة عملية للمعرفة.
        </p>
      </div>
      {/* End Question */}

      {/* Start Question 6 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            6
          </span>
          <h3>حقوقك</h3>
        </div>
        <ul>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            طلب الوصول إلى بياناتك الشخصية
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            طلب تصحيح بياناتك الشخصية
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            طلب مسح بياناتك الشخصية
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            الاعتراض على معالجة بياناتك الشخصية
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            طلب تقييد معالجة بياناتك الشخصية
          </li>
          {/*list*/}
          <li className="listQuestions mb-2">
            <i
              className="fa-solid fa-circle-check  ms-2"
              style={{
                color: "rgb(255, 105, 0)",
              }}
            ></i>
            الحق في سحب الموافقة
          </li>
        </ul>
      </div>
      {/* End Question */}

      {/* Start Question 7 */}
      <div className="mb-5">
        <div className="d-flex justify-content-start align-items-center mb-2">
          <span className="numberCount d-inline-block d-flex justify-content-center align-items-center ms-3">
            7
          </span>
          <h3>تواصل معنا</h3>
        </div>
        <p>
          لقد إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:
        </p>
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
          to={"/terms"}
          className="text-decoration-none"
          style={{ color: "darkorange" }}
          onClick={() => window.scrollTo(0, 0)}
        >
          شروط الخدمة
        </Link>
      </div>
    </div>
  );
}
