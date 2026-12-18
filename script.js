// const slider = document.querySelector('#slider');
// const sliderItems = Array.from(slider.children);

// sliderItems.forEach(function (slide, index){
//     console.log(slide);

//     if (index !== 0) {
//         slide.classList.add('hidden');
//     }

//     slide.dataset.index = index;

//     slide.addEventListener('click', function(){
//         slide.classList.add('hidden');

//         // let nextSlideIndex;
//         // if(index + 1 === sliderItems.length){
//         //     nextSlideIndex = 0;
//         // }else{
//         //     nextSlideIndex = index + 1;
//         // }
//         // тоже самое что if  A
//         //                    |
//         //                    |
//         //Тернарный оператор
//         let nextSlideIndex = index + 1 === sliderItems.length ? 0 : index + 1;

//         // const nextSlideIndex = +slide.dataset.index + 1;

//         const nextSlide = slider.querySelector(`[data-index="${nextSlideIndex}"]`);
//         nextSlide.classList.remove('hidden');
//     })
// });
console.log("JavaScript подключен!");
const galleries = {
  village: [

    { src: "./Photo/5287622435719027439Дача.jpg", big: true },
    { src: "./Photo/5296255358638695190Дача.jpg", big: false },
    { src: "./Photo/5296255358638695222Дача.jpg", big: false },
    { src: "./Photo/5296255358638695186Дача.jpg", big: false },
    { src: "./Photo/5296255358638695067Дача.jpg", big: true },
    { src: "./Photo/5296255358638695076Дача.jpg", big: false },
    { src: "./Photo/5296255358638695160Дача.jpg", big: false },
    { src: "./Photo/5287622435719027447Дача.jpg", big: false },
    { src: "./Photo/5296255358638695222Дача.jpg", big: false },
    { src: "./Photo/5287622435719027441Дача.jpg", big: false }
  ],

  kaliningrad: [
    // {title: "Our trip in Kaliningrad"},
    { src: "./Photo/5354799430785243331Калининград.jpg", big: true },
    { src: "./Photo/5354799430785243334Калининград.jpg", big: false },
    { src: "./Photo/5354799430785243380Калининград.jpg", big: false },
    { src: "./Photo/5354799430785243472Калининград.jpg", big: false },
    { src: "./Photo/5355020282298571484Калининград.jpg", big: true },
    { src: "./Photo/5357554643715692390Калининград.jpg", big: false },
    { src: "./Photo/5357554643715692415Калининград.jpg", big: false },
    { src: "./Photo/5357554643715692437Калининград.jpg", big: false },
    { src: "./Photo/5357554643715692449Калининград.jpg", big: false },
    { src: "./Photo/5357554643715692535Калининград.jpg", big: false }
  ],

  zelenogradsk: [
    { src: "./Photo/5359815939702070864Зеленоградск.jpg", big: true },
    { src: "./Photo/5359815939702070803Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070743Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070671Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070684Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070895Зеленоградск.jpg", big: true },
    { src: "./Photo/5359815939702070842Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070966Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070985Зеленоградск.jpg", big: false },
    { src: "./Photo/5359815939702070666Зеленоградск.jpg", big: false }
  ],

  sakura: [
    { src: "./Photo/5452131116358768611Сакура.jpg", big: true },
    { src: "./Photo/5452131116358768532Сакура.jpg", big: false },
    { src: "./Photo/5452131116358768576Сакура.jpg", big: false },
    { src: "./Photo/5458768932480160990Комарово.jpg", big: false },
    { src: "./Photo/5458768932480160924Комарово.jpg", big: false },
    { src: "./Photo/5458768932480161062Комарово.jpg", big: true },
    { src: "./Photo/5458768932480161069Комарово.jpg", big: false },
    { src: "./Photo/5458768932480161086Комарово.jpg", big: false },
    { src: "./Photo/5458768932480160986Комарово.jpg", big: false },
    { src: "./Photo/5458768932480161011Комарово.jpg", big: false }
  ],

  okeanarium: [
    { src: "./Photo/5289707513492217684Океанариум2.png", big: true },
    { src: "./Photo/5289707513492217484Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217472Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217517Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217577Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217754Океанариум.jpg", big: true },
    { src: "./Photo/5289707513492217667Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217656Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217832Океанариум.jpg", big: false },
    { src: "./Photo/5289707513492217831Океанариум.jpg", big: false }
  ],

  beardrick: [
    { src: "./Photo/.jpg", big: true },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: true },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false },
    { src: "./Photo/.jpg", big: false }
  ]
}


//--------------------------Mini-test---------------------------------------------


const questions = [
  {
    question: "What was I wearing when we first met?",
    answer: [
      "Белая футболка и черные шорты",
      "Розовая майка и черные шорты",
      "Белая футболка и белые шорты",
      "Белая футболка и широкие черные шорты"
    ],
    correct: 2
  },
  {
    question: "What is the name of the station where the dacha is located?",
    answer: [
      "Куолемаярви",
      "Каннельярви",
      "Калевала",
      "Коральярви"
    ],
    correct: 0
  },
  {
    question: "Where did we go on our first mini date?",
    answer: [
      "В музей советских игровых автоматов",
      "Просто гуляли по парку 300-летия",
      "На озерки собирали домик",
      "В кинотеатр"
    ],
    correct: 2
  },
  {
    question: "When did I first come to your coffee shop?",
    answer: [
      "В тот же день когда вернулся домой",
      "На следующий день после возвращения домой",
      "Через два дня после возвращения домой",
      "Через неделю после возвращения домой"
    ],
    correct: 0
  },
  {
    question: "What date was our first romantic evening?",
    answer: [
      "20.08.2025",
      "21.08.2025",
      "19.08.2025",
      "23.08.2025"
    ],
    correct: 2
  },
  {
    question: "Where did we have our first sex?",
    answer: [
      "В комнате где спала тетя Надя",
      "Во втором доме",
      "В бане",
      "В комнате где мы спали"
    ],
    correct: 1
  },
  {
    question: "What time did we go to the lake?",
    answer: [
      "Примерно 2 PM",
      "Примерно 3 PM",
      "Примерно 4 PM",
      "Примерно 5 PM"
    ],
    correct: 2
  },
  {
    question: "What did I give you for the very first time?",
    answer: [
      "Наушники Marshall",
      "Серебрянное кольцо",
      "Цветы",
      "Лабубу мармелад и цветы"
    ],
    correct: 3
  },
  {
    question: "Where did we spend my birthday?",
    answer: [
      "Не далеко от Янино",
      "Не далеко от Сосново",
      "Не далеко от Сертолово",
      "Не далеко от Рощино"
    ],
    correct: 1
  },
  {
    question: "What was the name of the restaurant we really liked in Kaliningrad?",
    answer: [
      "Ростерхит",
      "Königsbäcker",
      "Облака в Зеленоградске",
      "Мангал House в Зеленоградске"
    ],
    correct: 1
  },
];

const totalQuestions = document.getElementById("total-questions");

const startScreen = document.getElementById("test-start");
const quizScreen = document.getElementById("test-quiz");
const resultScreen = document.getElementById("test-result");

const startButton = document.getElementById("test-start_btn");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-test");

const questionTitle = document.getElementById("question-title");
const answerList = document.getElementById("answer-list");

const questionCounter = document.getElementById("question-counter");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");

const correctAnswers = document.getElementById("correct-answers");
const resultMessage = document.getElementById("result-message");
const resultTitle = document.getElementById("result-title");

const resultProgressFill = document.getElementById("result-progress-fill");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


function showQuestion() {
  const question = questions[currentQuestion];

  questionTitle.textContent = question.question;
  questionCounter.textContent = `Question ${currentQuestion + 1}/${questions.length}`;

  const progress = (currentQuestion / questions.length) * 100;

  progressFill.style.width = `${progress}%`;
  progressPercent.textContent = `${Math.round(progress)}%`;

  answerList.innerHTML = "";

  selectedAnswer = null;
  nextButton.disabled = true;
  nextButton.hidden = true;

  question.answer.forEach((answer, index) => {
    const button = document.createElement("button");

    button.classList.add("mini-test_answer");
    button.textContent = answer;
    button.dataset.answer = index;

    button.addEventListener("click", function () {
      selectedAnswer = index;

      const allAnswers = answerList.querySelectorAll(".mini-test_answer");

      allAnswers.forEach(answerButton => {
        answerButton.classList.remove("selected");
      });

      button.classList.add("selected");

      nextButton.disabled = false;
      nextButton.hidden = false;
    });

    answerList.appendChild(button);
  });
}

nextButton.addEventListener("click", function () {
  if (selectedAnswer=== null) {return;}
  const question = questions[currentQuestion];

  if (selectedAnswer === question.correct) {
    score++;
  }
  currentQuestion++;

  if (currentQuestion < questions.length){
    showQuestion();
  }else{
    showResult();
  }
  
});

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  correctAnswers.textContent = score;
  const resultProgress = (score / questions.length) * 100;
  resultProgressFill.style.width = `${resultProgress}%`;

  if (score == questions.length){
    resultTitle.textContent = "Perfect!";
    resultMessage.textContent = "You answered all questions correctly! Maybe you really do love me!";
  }else if(score >= questions.length/2 && score <= 9){
    resultTitle.textContent = "Well done!";
    resultMessage.textContent = "Almost everything is correct, but there were some mistakes! We’ll fix them quickly!!!";
  }else {
    resultTitle.textContent = "Good try!";
    resultMessage.textContent = "You made some mistakes, but that’s okay! We’ll fix them quickly!!!";
  }

  totalQuestions.textContent = questions.length;

  progressFill.style.width = "100%";
  progressPercent.textContent = "100%";
}

startButton.addEventListener("click", function() {
  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
});

restartButton.addEventListener("click", function() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  resultScreen.hidden = true;
  quizScreen.hidden = true;
  startScreen.hidden = false;

  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
});

//----------------------------------------------------------------------------


const futureCarousel = document.querySelector(".future-main");

const futureSlides = document.querySelectorAll(
  ".future-carousel-main"
);

if (futureCarousel && futureSlides.length) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        // Запускаем анимацию
        entry.target.classList.add("is-visible");

      } else {

        // Сбрасываем анимацию,
        // когда слайд покидает область просмотра
        entry.target.classList.remove("is-visible");

      }

    });

  }, {
    root: futureCarousel,
    threshold: 0.6
  });

  futureSlides.forEach((slide) => {
    observer.observe(slide);
  });

}

// Индикаторы карусели Future
const futureIndicators = document.querySelectorAll(".future-indicator");

if (futureCarousel && futureSlides.length && futureIndicators.length) {

  // Обновляем активную точку
  function updateFutureIndicator() {

    const slideWidth = futureCarousel.clientWidth;

    if (!slideWidth) return;

    const currentIndex = Math.round(
      futureCarousel.scrollLeft / slideWidth
    );

    futureIndicators.forEach((indicator, index) => {
      indicator.classList.toggle(
        "active",
        index === currentIndex
      );
    });
  }

  // Переход к выбранному слайду при нажатии
  futureIndicators.forEach((indicator) => {

    indicator.addEventListener("click", () => {

      const slideIndex = Number(indicator.dataset.slide);

      futureCarousel.scrollTo({
        left: slideIndex * futureCarousel.clientWidth,
        behavior: "smooth"
      });

    });

  });

  // Обновляем индикатор во время прокрутки
  futureCarousel.addEventListener("scroll", updateFutureIndicator);

  // Обновляем положение при изменении размера окна
  window.addEventListener("resize", updateFutureIndicator);

  updateFutureIndicator();
}


document.querySelectorAll('.swiper-slide').forEach(slide => {
  console.log(
    slide,
    getComputedStyle(slide).cursor
  );
});

// document.querySelectorAll('.repeat-btn').forEach(btn => {
//   btn.addEventListener('click', () => {
//     window.location.href = 'index.html';
//   });
// });
var swiper = new Swiper('.mySwiper', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,

  slidesPerView: 'auto',
  initialSlide: 2,
  // loop: true,
  // loopAdditionalSlides: 1,


  coverflowEffect: {
    rotate: 0,
    stretch: 40,
    depth: 100,
    modifier: 2.5,
    slideShadows: true,
  },
  // pagination: {
  //   el: '.swiper-pagination',
  // },
  // autoplay:{
  //     delay:5000,
  //     disableOnInteraction:false,
  // }
});

const modal = document.getElementById('modal');
const galleryContainer = document.querySelector('.gallery-container')

document.querySelectorAll('.content').forEach(card => {
  card.addEventListener('click', () => {

    const galleryId = card.dataset.gallery;
    galleryContainer.innerHTML = '';
    galleries[galleryId].forEach(photo => {
      const img = document.createElement('img');
      img.src = photo.src;
      img.classList.add('modal-photo');

      if (photo.big) {
        img.classList.add('gallery-big');
      }

      galleryContainer.appendChild(img);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

const closeBtn = document.querySelector('.close-btn');
closeBtn.addEventListener('click', () => {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

const viewer = document.getElementById('imageViewer');
const viewerImage = document.getElementById('viewerImage');

document.addEventListener('click', e => {

  if (e.target.classList.contains('modal-photo')) {

    viewerImage.src = e.target.src;
    viewer.classList.add('active');
  }

});



//---------------mini-test continued------
viewer.addEventListener('click', () => {
  viewer.classList.remove('active');
});

startButton.addEventListener("click", function() {
  startScreen.hidden = true;
  quizScreen.hidden = false;

  showQuestion();
});