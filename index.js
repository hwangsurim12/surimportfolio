// index.js
async function loadJsonData() {
    const container = document.querySelector('.creation-grid')
    try {
    const response = await fetch('./data.json');
    const items = await response.json();

    container.innerHTML = items.map(user => `
         <article class="creation-card" data-project="starbucks">
            <div class="card-thumb" role="button" tabindex="0" aria-label="스타벅스 브랜드 영상 상세정보 보기">
              <img src="${user.img}" alt="스타벅스 브랜드 영상 썸네일" />
              <div class="card-overlay">
                <span>&rarr; 상세정보 보기</span>
              </div>
            </div>
            <h3 class="card-title">${user.title}</h3>
            <p class="card-tags">${user.tags}</p>
          </article>
    `).join('');

    detailPopup(items);

    } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}


function detailPopup(items){

   const modal = document.getElementById("projectModal");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalTitle = document.getElementById("modalTitle");
    const modalOverview = document.getElementById("modalOverview");
    const modalTools = document.getElementById("modalTools");
    const modalIntent = document.getElementById("modalIntent");
    const modalKeyword = document.getElementById("modalKeyword");
    const modalMotion = document.getElementById("modalMotion");
    const modalFont = document.getElementById("modalFont");
    const modalColors = document.getElementById("modalColors");
    const modalImg = document.getElementById("modalImg");
    const modalVideoFrame = document.getElementById("modalVideoFrame");
    const videoNotice = document.getElementById("videoNotice");
  
    const openModal = (key) => {
      const data = items[key];
      if (!data) return;

      
  
      modalTitle.textContent = data.title;
      modalOverview.textContent = data.detail.concept.overview;
      modalTools.innerHTML = data.detail.concept.tools
        .map((t) => `<span class="tool-badge"><img src="${t}"/></span>`)
        .join("");
      modalIntent.textContent = data.detail.concept.intent;
      modalKeyword.textContent = data.detail.concept.visualMotion.keyword;
      modalMotion.textContent = data.detail.concept.visualMotion.description;
      (data.detail.design.fonts.length) ? modalFont.textContent = '폰트: ' + data.detail.design.fonts : modalFont.textContent='';
      modalColors.innerHTML = data.detail.design.colors
        .map((hex) => `<span class="swatch" style="background-color: ${hex};" title="${hex}"></span>`)
        .join("");
      modalImg.src = data.detail.media.videoSrc;
      modalImg.alt = data.title;
      videoNotice.hidden = true;
  
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    };

  
    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };
  
    document.querySelectorAll(".creation-card").forEach((card,key) => {
      
      const thumb = card.querySelector(".card-thumb");
      

  
      if (thumb) {
        thumb.addEventListener("click", () => openModal(key));
        thumb.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(key);
          }
        });
      }
    });
  
    if (modalVideoFrame) {
      modalVideoFrame.addEventListener("click", () => {
        videoNotice.hidden = false;
      });
    }
  
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
}



loadJsonData();