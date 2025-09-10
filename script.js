// Lunia 스타일 팝업 탭/슬라이드, 닫기, 오늘 하루 안보기(쿠키)
function setCookie(name, value, hours) {
  var d = new Date();
  d.setTime(d.getTime() + (hours*60*60*1000));
  document.cookie = name + "=" + value + ";expires=" + d.toUTCString() + ";path=/";
}
function getCookie(name) {
  var v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
  return v ? v[2] : null;
}
function showPopup() {
  if(getCookie('popup01') !== 'Y') {
    document.getElementById('popup_bg').style.display = 'flex';
  }
}
function closePopup() {
  document.getElementById('popup_bg').style.display = 'none';
}
document.addEventListener('DOMContentLoaded', function() {
  showPopup();
  const tabs = document.querySelectorAll('.popup-tab');
  const slides = document.querySelectorAll('.popup-slide');
  let current = 0;
  function showSlide(idx) {
    tabs.forEach((tab, i) => tab.classList.toggle('active', i === idx));
    slides.forEach((slide, i) => slide.classList.toggle('active', i === idx));
    current = idx;
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => showSlide(i);
  });
  document.getElementById('closeBtn').onclick = closePopup;
  document.getElementById('closeTodayChk').onclick = function() {
    if(this.checked) {
      setCookie('popup01', 'Y', 24);
      closePopup();
    }
  };
}); 