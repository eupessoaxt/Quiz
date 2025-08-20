const explanations = {
  1: {
    correct: "Correto! O limite é de R$ 78 milhões de receita bruta anual para poder optar pelo Lucro Presumido.",
    wrong:   "Resposta incorreta. Apenas empresas com receita bruta igual ou inferior a R$ 78 milhões no ano anterior podem optar pelo Lucro Presumido."
  },
  2: {
    correct: "Acertou! Para serviços em geral a presunção é de 32%. Comércio e indústria usam 8%.",
    wrong:   "Não foi desta vez. Para a maioria dos serviços, o percentual de presunção é de 32%. Já atividades de comércio e indústria têm presunção de 8%."
  },
  3: {
    correct: "Isso aí! No Lucro Presumido não é possível compensar prejuízos fiscais de períodos anteriores.",
    wrong:   "Quase! Diferente do Lucro Real, o Lucro Presumido não possibilita abater prejuízos de exercícios anteriores, o que pode aumentar a carga tributária em anos de baixa lucratividade."
  }
};

const quizForm = document.getElementById('quiz');
const scoreArea = document.getElementById('scoreArea');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');

function gradeQuiz() {
  const sections = Array.from(document.querySelectorAll('.question'));
  let correctCount = 0;
  let answered = 0;

  sections.forEach((section, idx) => {
    const qNum = idx + 1;
    const correct = section.dataset.answer;
    const selected = quizForm.querySelector(`input[name="q${qNum}"]:checked`);
    const fb = document.getElementById(`fb${qNum}`);

    if (!selected) {
      fb.hidden = false;
      fb.className = 'feedback incorrect';
      fb.textContent = 'Selecione uma alternativa para corrigir esta questão.';
      return;
    }

    answered++;
    const isCorrect = selected.value === correct;
    if (isCorrect) {
      correctCount++;
      fb.hidden = false;
      fb.className = 'feedback correct';
      fb.textContent = explanations[qNum].correct;
      section.style.borderColor = '#34d399';
      section.style.backgroundColor = '#f0fdf4';
    } else {
      fb.hidden = false;
      fb.className = 'feedback incorrect';
      fb.textContent = explanations[qNum].wrong;
      section.style.borderColor = '#fca5a5';
      section.style.backgroundColor = '#fff7f7';
    }
  });

  if (answered < sections.length) {
    scoreArea.textContent = `Você respondeu ${answered}/${sections.length}. Complete todas as questões para ver a pontuação final.`;
    return;
  }

  const scorePercent = Math.round((correctCount / sections.length) * 100);
  scoreArea.textContent = `Resultado: ${correctCount}/${sections.length} (${scorePercent}%)`;
}

function resetQuizVisual() {
  document.querySelectorAll('.feedback').forEach(fb => {
    fb.hidden = true; fb.textContent = ''; fb.className = 'feedback';
  });
  document.querySelectorAll('.question').forEach(sec => {
    sec.style.borderColor = '#e2e8f0';
    sec.style.backgroundColor = '#ffffff';
  });
  scoreArea.textContent = '';
}

submitBtn.addEventListener('click', gradeQuiz);
resetBtn.addEventListener('click', () => {
  setTimeout(resetQuizVisual, 0);
});
