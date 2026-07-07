// 회원가입 모달 다이얼로그 로직
const readyDialog = document.querySelector("#readyDialog");
const openReadyButtons = document.querySelectorAll("[data-open-ready]");
const closeReadyButton = document.querySelector("[data-close-ready]");

openReadyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (readyDialog?.showModal) readyDialog.showModal();
  });
});

closeReadyButton?.addEventListener("click", () => {
  readyDialog?.close();
});

// 피드백 폼 제출 및 자동 평가 로직
const feedbackForm = document.querySelector("#feedbackForm");
const feedbackResult = document.querySelector("#feedbackResult");

feedbackForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.querySelector("#bookText")?.value.trim() || "";
  
  const hasToc = /목차|챕터|chapter|1\.|2\.|01|02/i.test(text);
  const hasReader = /독자|초보|대상|고객|문제|고민/i.test(text);
  
  const lengthScore = text.length > 450
    ? "✓ 원고 분량은 첫 피드백을 진행하기에 적절합니다."
    : "⚠ 원고 혹은 목차 분량이 다소 짧습니다. 최소 1개 챕터 또는 상세 목차를 추가로 채워주시면 더 정교한 분석이 가능합니다.";
  
  const tocScore = hasToc
    ? "✓ 구조적 흐름(목차 신호)이 탐지되었습니다. 각 챕터 하단에 '해결하고자 하는 독자의 고통'을 1문장씩 덧붙여 보세요."
    : "⚠ 목차 기호가 탐지되지 않았습니다. 독자가 단계별로 따라올 수 있도록 5~7개의 구체적 챕터로 구조를 나눠주세요.";
    
  const readerScore = hasReader
    ? "✓ 독자 및 문제를 의식한 타겟 지향적 표현이 확인되었습니다. 핵심 결과물을 책 머리말과 상세소개 초반에 굵게 배치해 보세요."
    : "⚠ 핵심 타겟 독자층이 다소 모호합니다. '정확히 어떤 어려움을 겪는 사람이, 무엇을 위해 읽는지'를 정의하고 글을 시작하십시오.";

  if (feedbackResult) {
    feedbackResult.textContent = `[분석 결과 피드백]\n\n1. 분량 체크\n${lengthScore}\n\n2. 목차 흐름 구성\n${tocScore}\n\n3. 타겟 독자성\n${readerScore}\n\n4. 종합 추천 보완 방향:\n- 책의 제목은 최종 해결 결과 중심으로 다듬으세요.\n- 목차는 이론 나열이 아닌 '실행 순서'대로 기획하세요.\n- 무료 배포/미리보기 PDF용으로 가장 실용적인 3페이지 가이드를 우선 작성해 신뢰를 얻어보세요.`;
    feedbackResult.classList.add("show");
  }
});

// Q&A 문의 제출 및 자동 답변 로직
const qandaForm = document.querySelector("#qandaForm");
const answerResult = document.querySelector("#answerResult");

qandaForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const nickname = document.querySelector("#nickname")?.value.trim() || "방문자";
  const question = document.querySelector("#question")?.value.trim() || "";
  
  const classQuestion = /수업|강의|오프라인|온라인|대면|비대면/i.test(question);
  const salesQuestion = /판매|구매|결제|가격|환불|주문|도서/i.test(question);
  const signupQuestion = /회원가입|가입|로그인|계정|회원/i.test(question);
  
  let answer = "죄송합니다. 확인 후 빠르게 메일 또는 등록하신 닉네임으로 피드백 드리겠습니다.";

  if (classQuestion) {
    answer = "준비 중인 클래스는 전체 온라인(VOD/실시간 줌)으로 기획 중입니다. 공식 런칭 일정이 확정되는 대로 알림판에 등록하겠습니다.";
  } else if (salesQuestion || signupQuestion) {
    answer = "현재 시스템은 구매/결제 기능을 제공하지 않는 카테고리 정보 탐색용 프로토타입입니다. 회원가입 및 거래는 정식 배포 버전에서 지원될 예정입니다.";
  }

  if (answerResult) {
    answerResult.textContent = `[${nickname}]님의 문의가 정상적으로 등록되었습니다.\n\n자동 응답 시스템 답변:\n${answer}\n\n(참고: 본 답변은 qanda.md 규칙에 근거해 자동 출력되었습니다.)`;
    answerResult.classList.add("show");
  }
});

// 3페이지 PDF 모형 미리보기 슬라이더 전환 로직
const prevPdfBtn = document.getElementById("prevPdfBtn");
const nextPdfBtn = document.getElementById("nextPdfBtn");
const pdfPageIndicator = document.getElementById("pdfPageIndicator");
const pdfPages = document.querySelectorAll(".pdf-page");

let currentPdfPage = 1;
const totalPdfPages = pdfPages.length;

function updatePdfViewer() {
  pdfPages.forEach((page) => {
    const pageNum = parseInt(page.getAttribute("data-page"), 10);
    if (pageNum === currentPdfPage) {
      page.classList.add("active");
    } else {
      page.classList.remove("active");
    }
  });

  if (pdfPageIndicator) {
    pdfPageIndicator.textContent = `Page ${currentPdfPage} / ${totalPdfPages}`;
  }

  if (prevPdfBtn) {
    prevPdfBtn.disabled = currentPdfPage === 1;
  }
  if (nextPdfBtn) {
    nextPdfBtn.disabled = currentPdfPage === totalPdfPages;
  }
}

// 이벤트 리스너 추가
if (prevPdfBtn && nextPdfBtn && pdfPages.length > 0) {
  prevPdfBtn.addEventListener("click", () => {
    if (currentPdfPage > 1) {
      currentPdfPage--;
      updatePdfViewer();
    }
  });

  nextPdfBtn.addEventListener("click", () => {
    if (currentPdfPage < totalPdfPages) {
      currentPdfPage++;
      updatePdfViewer();
    }
  });

  // 초기 상태 로드
  updatePdfViewer();
}
