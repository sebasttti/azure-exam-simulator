var currentExam = {
  questions: [],
};

var isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function startExam(event) {
  event.preventDefault();

  const examPametersVerification = verifyExamParameters();

  if (!examPametersVerification) {
    return;
  }

  //Obtenermos la varialbe que tiene las preguntas

  const certificationName = document.getElementById('certification').value;

  const questions = window[certificationName]['questions'];

  const questionsAmount = document.getElementById('questionsAmount').value;

  const examQuestions = sortQuestionsRandomly(questions,questionsAmount)

  currentExam.questions = examQuestions;

  renderExam(examQuestions);
}

function sortQuestionsRandomly(questions, amount) {
  const shuffled = [...questions];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, amount);
}

function renderExam(questions) {
  const examDiv = document.getElementById('exam');

  let html = `
        <form id="examForm">
    `;

  questions.forEach((question, index) => {
    html += `
            <div class="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">

                <div class="mb-3 flex justify-between">
                    <span class="text-sm text-gray-500 dark:text-gray-400">
                        ${question.domain}
                    </span>

                    <span class="text-sm text-gray-500 dark:text-gray-400">
                        ${question.difficulty}
                    </span>
                </div>

                <h3 class="mb-5 text-lg font-semibold text-gray-900 dark:text-white">
                    ${index + 1}. ${question.question}
                </h3>

                <div class="space-y-3">
        `;

    question.options.forEach((option, optionIndex) => {
      html += `
                <label 
                    class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700">

                    <input
                        type="radio"
                        name="question_${question.id}"
                        value="${option}"
                        class="h-4 w-4"
                    >

                    <span class="text-gray-700 dark:text-gray-300">
                        ${option}
                    </span>

                </label>
            `;
    });

    html += `
                </div>

            </div>
        `;
  });

  html += `
            <button
                type="button"
                onclick="finishExam(event)"
                class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                Finish exam
            </button>

        </form>
    `;

  examDiv.innerHTML = html;
  examDiv.classList.remove('hidden');
}

function finishExam(event) {
  event.preventDefault();

  const examDiv = document.getElementById('results');

  let html = '';
  let score = 0;

  currentExam.questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="question_${question.id}"]:checked`);

    const userAnswer = selected ? selected.value : null;

    const isCorrect = userAnswer === question.answer;

    if (isCorrect) {
        score++;
    }

    html += `
            <div class="mb-6 rounded-xl border p-6 dark:border-gray-700">

                <h3 class="mb-3 font-semibold text-gray-900 dark:text-white">
                    ${index + 1}. ${question.question}
                </h3>

                <p class="mb-2 text-sm text-gray-600 dark:text-gray-400">
                    Your answer:
                    <strong>
                        ${userAnswer ?? 'Sin responder'}
                    </strong>
                </p>

                <p class="mb-2 text-sm text-gray-600 dark:text-gray-400">
                    Correct answer:
                    <strong>
                        ${question.answer}
                    </strong>
                </p>

                <p class="${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} font-medium">

                    ${isCorrect ? '✅ Correct' : '❌ Incorrect'}

                </p>

                <p class="mt-3 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}">

                    ${question.explanation}

                </p>

            </div>
        `;
  });

  html += `<button
                type="button"
                onclick="window.location.reload()"
                class="mt-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                Reload page
            </button>`

  //save attempt

  const attempt = {
    certification: document.getElementById('certification').value,
    date: new Date().toLocaleDateString(),
    totalQuestions: currentExam.questions.length,
    correctAnswers: score,
    score: Math.round((score / currentExam.questions.length) * 100),
  };

  saveAttempt(attempt);

  renderAttempts();

  examDiv.innerHTML = html;
  examDiv.classList.remove('hidden');
  examDiv.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function verifyExamParameters() {
  //Verificamos que la opcion de preguntas no este vacia
  const questionsAmount = document.getElementById('questionsAmount').value;

  if (!questionsAmount) {
    errorMessage('You must select a questions amount');
    return false;
  }

  //verificamos que el examen este cargado

  const certification = document.getElementById('certification').value;

  if (!certification) {
    errorMessage('You must select a certification');
    return false;
  }

  if (!window[certification]) {
    errorMessage('Certification questions list is not available');
    return false;
  }

  return true;
}

function errorMessage(message) {
  Swal.fire({
    icon: 'error',
    text: message,
    background: isDark ? '#1f2937' : '#ffffff',
    color: isDark ? '#f9fafb' : '#111827',
  });
}

function successMessage(message) {
  Swal.fire({
    icon: 'success',
    text: message,
    background: isDark ? '#1f2937' : '#ffffff',
    color: isDark ? '#f9fafb' : '#111827',
  });
}

function getAttempts() {
  const attempts = localStorage.getItem('attempts');

  if (!attempts) {
    return [];
  }

  const parsedAttempts = JSON.parse(attempts);

  if (!Array.isArray(parsedAttempts) || parsedAttempts.length === 0) {
    return [];
  }

  return parsedAttempts;
}

function saveAttempt(attempt) {
  const attempts = getAttempts();

  attempts.push(attempt);

  localStorage.setItem('attempts', JSON.stringify(attempts));
}

function renderAttempts() {
  const attemptsDiv = document.getElementById('attempts');

  const attempts = getAttempts();

  if (attempts.length === 0) {
    attemptsDiv.innerHTML = `
            <p class="text-gray-500 dark:text-gray-400">
                No attempts recorded yet.
            </p>
        `;
    return;
  }

  let html = `
        <div class="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">

            <table class="w-full text-left border-collapse">

                <thead class="bg-gray-100 dark:bg-gray-800">
                    <tr class="border-b border-gray-200 dark:border-gray-700">

                        <th class="p-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Certification
                        </th>

                        <th class="p-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Date
                        </th>

                        <th class="p-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Questions
                        </th>

                        <th class="p-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Score
                        </th>

                        <th class="p-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Options
                        </th>

                    </tr>
                </thead>

                <tbody class="bg-white dark:bg-gray-900">
    `;

  attempts.forEach((attempt, index) => {
    html += `
            <tr class="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">

                <td class="p-3 text-gray-700 dark:text-gray-300">
                    ${attempt.certification.replaceAll('_', ' ')}
                </td>

                <td class="p-3 text-gray-700 dark:text-gray-300">
                    ${attempt.date}
                </td>

                <td class="p-3 text-gray-700 dark:text-gray-300">
                    ${attempt.totalQuestions}
                </td>

                <td class="p-3 font-semibold ${attempt.score >= 70 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}">
                    ${attempt.score}%
                </td>

                <td class="p-3 text-gray-700 dark:text-gray-300 flex gap-2">
                    <button type="button" onclick="deleteAttempt(${index})">🗑️</button>
                </td>

            </tr>
        `;
  });

  html += `
                </tbody>

            </table>

        </div>
    `;

  attemptsDiv.innerHTML = html;
}

function deleteAttempt(index) {
  Swal.fire({
    title: 'Delete attempt?',
    text: 'This action cannot be undone.',
    icon: 'warning',
    background: isDark ? '#1f2937' : '#ffffff',
    color: isDark ? '#f9fafb' : '#111827',
    showCancelButton: true,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#dc2626',
    cancelButtonColor: '#6b7280',
  }).then((result) => {
    if (!result.isConfirmed) {
      return;
    }

    const attempts = getAttempts();

    attempts.splice(index, 1);

    localStorage.setItem('attempts', JSON.stringify(attempts));

    renderAttempts();
  });
}

function fillCertificationSelect(){
   const select = document.getElementById('certification');

  select.innerHTML = '';

  Object.entries(window)
    .filter(([key]) => key.startsWith('questions_'))
    .forEach(([key, certification]) => {
      const option = document.createElement('option');

      option.value = key;
      option.textContent = `${certification.name} - ${certification.description} (${certification.questions.length} questions)`;

      select.appendChild(option);
    });
}