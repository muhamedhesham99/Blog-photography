import React from "react";

export default function QuestionAndAnswer_ArticleDetails({ question, index }) {
  const getQuestion = question.split("\n\n")[0]; // question after split
  const getAnswer = question.split("\n\n")[1]; // answer after split

  return (
    <>
      <h2 id={`section-${index + 1}`} className="section-header">
        {getQuestion}
        <i className="fas fa-camera section-icon float-end ms-3"></i>
      </h2>
      <p>{getAnswer}</p>
    </>
  );
}
