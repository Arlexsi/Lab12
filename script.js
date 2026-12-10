// Слова
let words = {
  easy: [
    ['cat', 'кіт'], ['dog', 'собака'], ['house', 'будинок'], ['water', 'вода'], ['book', 'книга'],
    ['sun', 'сонце'], ['milk', 'молоко'], ['table', 'стіл'], ['school', 'школа'], ['apple', 'яблуко']
  ],
  medium: [
    ['always', 'завжди'], ['weather', 'погода'], ['journey', 'подорож'], ['enough', 'достатньо'], ['often', 'часто'],
    ['bridge', 'міст'], ['health', 'здоров\'я'], ['answer', 'відповідь'], ['choose', 'обирати'], ['village', 'село']
  ],
  hard: [
    ['knowledge', 'знання'], ['environment', 'середовище'], ['although', 'хоча'], ['achievement', 'досягнення'], ['opportunity', 'можливість'],
    ['government', 'уряд'], ['behaviour', 'поведінка'], ['necessary', 'необхідний'], ['thorough', 'ретельний'], ['experience', 'досвід']
  ]
};

let level = 'easy';
let index = 0;
let right = 0;
let wrong = 0;
let answers = [];

// Показ слова
function showWord() {
  let list = words[level];
  let done = answers[index] !== undefined;

  $('#word').text(list[index][0]);
  $('#counter').text((index + 1) + '/' + list.length);
  $('#answer').val(done ? answers[index] : '').prop('disabled', done);
  $('#check').prop('disabled', done);
  $('#prev').prop('disabled', index === 0);
  $('#next').prop('disabled', index === list.length - 1);
  $('#message').text('');
  $('#right').text(right);
  $('#wrong').text(wrong);
}

// Перевірка відповіді
function checkAnswer() {
  if (answers[index] !== undefined) return;

  let answer = $('#answer').val().trim().toLowerCase().replace(/[’ʼ]/g, '\'');

  if (answer === '') {
    $('#message').text('Введіть переклад').css('color', 'red');
    return;
  }

  if (!/^[а-щьюяєіїґ' -]+$/.test(answer)) {
    $('#message').text('Пишіть українськими літерами').css('color', 'red');
    return;
  }

  let correct = words[level][index][1];
  answers[index] = answer;

  if (answer === correct) {
    right++;
    showWord();
    $('#message').text('Вірно!').css('color', 'green');
  } else {
    wrong++;
    showWord();
    $('#message').text('Невірно. Правильно: ' + correct).css('color', 'red');
  }
}

// Кнопки
$('#check').click(checkAnswer);

$('#answer').keydown(function (e) {
  if (e.key === 'Enter') checkAnswer();
});

$('#prev').click(function () {
  index--;
  showWord();
});

$('#next').click(function () {
  index++;
  showWord();
});

$('input[name="level"]').change(function () {
  level = $(this).val();
  index = 0;
  right = 0;
  wrong = 0;
  answers = [];
  showWord();
});

showWord();
