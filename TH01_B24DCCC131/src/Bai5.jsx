import React, { useState } from 'react';

const questions = [
  {
    question: 'ReactJS dùng để làm gì?',
    answers: ['Mobile App', 'Web UI', 'Hệ điều hành', 'Cơ sở dữ liệu'],
    correct: 1,
  },
  {
    question: 'Props trong React là gì?',
    answers: ['Trạng thái', 'Thuộc tính truyền vào', 'API', 'CSS'],
    correct: 1,
  },
  {
    question: 'State dùng để?',
    answers: ['Quản lý dữ liệu thay đổi', 'Định nghĩa component', 'Kết nối backend', 'Trang trí giao diện'],
    correct: 0,
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);


  const handleSelect = (idx) => {
    setSelected(idx);
    // Đánh giá đáp án và chuyển câu sau 0.7s
    setTimeout(() => {
      if (idx === questions[current].correct) {
        setCorrectCount(c => c + 1);
      }
      if (current < questions.length - 1) {
        setCurrent(c => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 700);
  };

  return (
    <div style={{ marginTop: 32 }}>
      <h2>Bài 5: Quiz App</h2>
      {!finished ? (
        <div>
          <div style={{ fontSize: 20, marginBottom: 8 }}>{questions[current].question}</div>
          <div style={{ marginBottom: 16 }}>
            {questions[current].answers.map((ans, idx) => (
              <button
                key={idx}
                style={{
                  marginRight: 6,
                  marginBottom: 6,
                  background: selected === idx ? '#d0eaff' : '',
                  border: '1px solid #888',
                  padding: '6px 12px',
                  cursor: selected !== null ? 'default' : 'pointer',
                }}
                onClick={() => selected === null && handleSelect(idx)}
                disabled={selected !== null}
              >
                {ans}
              </button>
            ))}
          </div>
          {/* Không cần nút Câu tiếp theo, tự động chuyển */}
        </div>
      ) : (
        <div style={{ marginTop: 16, fontSize: 18 }}>
          Bạn trả lời đúng {correctCount}/{questions.length} câu.
        </div>
      )}
    </div>
  );
}

export default Bai5;
