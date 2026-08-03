const observed = document.querySelectorAll('.section, .footer');
document.querySelector('.hero h1').innerHTML = '데이터를 배우며<br>한 걸음씩<br>나아가고 있습니다.';
const experienceDetails = [
  '기상청 기상 데이터를 바탕으로 축산물 등급과 관계가 있을 수 있는 변수를 살펴보고, Python으로 데이터를 전처리·분석했습니다.',
  '데이터 이해, 데이터 분석 기획, 데이터 분석 영역의 기초 개념을 학습한 뒤 ADsP 자격을 취득했습니다.',
  '관심 있는 공공 데이터를 선정해 수집부터 시각화까지 직접 진행하는 분석 프로젝트를 준비하고 있습니다.'
];
document.querySelectorAll('.experience-card').forEach((card, index) => {
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-expanded', 'false');
  const trigger = document.createElement('div');
  trigger.className = 'card-trigger';
  trigger.innerHTML = '<span>자세히 보기</span><b>+</b>';
  const detail = document.createElement('div');
  detail.className = 'card-detail';
  detail.innerHTML = `<div><p>${experienceDetails[index]}</p></div>`;
  card.append(trigger, detail);
  const toggle = () => {
    const open = card.classList.contains('is-open');
    document.querySelectorAll('.experience-card.is-open').forEach((item) => {
      item.classList.remove('is-open');
      item.setAttribute('aria-expanded', 'false');
    });
    if (!open) {
      card.classList.add('is-open');
      card.setAttribute('aria-expanded', 'true');
    }
  };
  card.addEventListener('click', toggle);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
  });
});
const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }); }, { threshold: 0.12 });
observed.forEach((section) => { section.classList.add('reveal'); observer.observe(section); });
