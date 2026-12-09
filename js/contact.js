// 예약 페이지 코드임

// 빵 고르기 모달임
const pickBtn = document.querySelector('.pick-btn');
const breadModal = document.querySelector('.bread-modal');
const doneBtn = document.querySelector('.done-btn');

// 빵 고르기 누르면 모달 열 것임
pickBtn.addEventListener('click', function () {
  breadModal.classList.add('open');
});

// 바깥 어두운 곳 누르면 닫을 것임
breadModal.addEventListener('click', function (e) {
  if (e.target === breadModal) {
    breadModal.classList.remove('open');
  }
});

// 선택 완료 누르면 고른 빵 보여 주고 닫을 것임
doneBtn.addEventListener('click', function () {
  breadModal.classList.remove('open');
});

// 빵 수량임 (가격은 모달 빵 순서대로 적어 둠)
const breads = document.querySelectorAll('.bread');
const prices = [3500, 4000, 4200, 6800, 3800, 5500];
const selectNum = document.querySelector('.select-num');
const selectText = document.querySelector('.select-text');

breads.forEach(function (bread) {
  const minus = bread.querySelector('.minus');
  const plus = bread.querySelector('.plus');
  const count = bread.querySelector('.count');

  // + 누르면 1개 늘릴 것임
  plus.addEventListener('click', function () {
    count.textContent = Number(count.textContent) + 1;
    updateModal();
  });

  // − 누르면 1개 줄일 것임 (0 밑으로는 안 감)
  minus.addEventListener('click', function () {
    if (Number(count.textContent) > 0) {
      count.textContent = Number(count.textContent) - 1;
    }
    updateModal();
  });
});

// 모달 아래 '몇 개 선택' 글자 바꿀 것임
function updateModal() {
  let num = 0;
  let text = '';

  breads.forEach(function (bread) {
    const n = Number(bread.querySelector('.count').textContent);
    const name = bread.querySelector('.bread-name').textContent;
    const minus = bread.querySelector('.minus');

    if (n > 0) {
      num = num + n;
      if (text !== '') {
        text = text + ', ';
      }
      text = text + name + ' ' + n;
      minus.classList.remove('off');
    } else {
      minus.classList.add('off');
    }
  });

  selectNum.textContent = num + '개 선택';
  selectText.textContent = text;
}

// 처음엔 − 버튼 흐리게 할 것임
updateModal();

