const container = document.querySelector('.project');

    fetch('./data.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('JSON 파일을 불러오지 못했습니다.');
        }
        return response.json();
      })
      .then((data) => {
        // JSON 배열의 각 항목을 기존 HTML 구조로 변환해 삽입
        container.innerHTML = data.map((item) => `
        <div>
            <img src="" alt="">
            <p>영상제목 01</p>
            <p>기여도 : 100%</p>
            <P>날짜 : 2026-12-02</P>
            <p>내용 : 광고영상물인데..콘셉트는 이런저런..어쩌구저쩌구...</p>
        </div>
        `).join('');
      })
      .catch((error) => {
        console.error('에러 발생:', error);
      });