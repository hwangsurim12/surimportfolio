setTimeout(()=>{
 

    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");
  
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
      });
  
      navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("open");
        });
      });
    }

    // Project Detail Modal Data (All paths are relative)
    const projectData = {
      starbucks: {
        title: "스타벅스 브랜드 영상",
        overview: "개요: 스타벅스 브랜드 프로모션 모션그래픽 (약 26초)",
        tools: [
          { label: "Ae", cls: "tool-ae" },
          { label: "Pr", cls: "tool-pr" },
          { label: "Ai", cls: "tool-ai" }
        ],
        intent: "일상의 여유·사람과의 연결·품질·지속가능성 가치를 담아 일상을 풍요롭게 하는 브랜드 이미지 전달",
        keyword: "Comfort · Relaxation · Quality · Connection · Eco-friendly 키워드 중심 전개",
        motion: "- 기하학적 도형·분할 프레임과 아웃라인 반복·마스크 확대 모션 활용",
        font: "폰트: 나눔스퀘어라운드, 카페24 써라운드, 레코체",
        colors: ["#007042", "#3b2418", "#ffffff", "#787878", "#ad7558", "#b6ffe1"],
        image: "./images/브랜드 프로모션 썸네일 사진.jpg"
      },
      dior: {
        title: "디올 쿠션 Ai 영상",
        overview: "개요: 디올(Dior) 뷰티 AI 브랜드 필름 (약 15초) / 생성형 AI",
        tools: [
          { label: "Pr", cls: "tool-pr" }
        ],
        intent: "기획 의도: 촉촉한 광채·밀착력 표현과 함께 '나의 취향에 맞춰 선택하는 디올' 이라는 커스터마이징 무드 전달",
        keyword: "비주얼 & 연출: 파스텔 핑크·화이트·블루 케이스 디테일 및 쿠션 텍스처 클로즈업 윤기 있는 피부 글로우 표현과 밝은 대리석·자연광 공간 연출",
        colors: ["#f2c1ce", "#f2f1ef", "#b3cce3"],
        image: "./videos/디올 ai 영상 제작 썸네일 사진.jpg"
      }
    };
  
   

},1000);
