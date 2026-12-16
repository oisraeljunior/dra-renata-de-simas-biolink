import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import {
  buildQuizWhatsappMessage,
  quizConfig,
  type QuizAnswers,
} from '../data/quiz';
import { BackButton } from '../components/BackButton';
import { ProgressBar } from '../components/ProgressBar';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function Quiz() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [includeAnswers, setIncludeAnswers] = useState(true);
  const [answers, setAnswers] = useState<QuizAnswers>({
    origin: '',
    experience: '',
    priority: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const totalSteps = quizConfig.steps.length;
  const isFinalScreen = stepIndex >= totalSteps;
  const currentStep = !isFinalScreen ? quizConfig.steps[stepIndex] : null;
  const progress = isFinalScreen
    ? 100
    : ((stepIndex + 1) / (totalSteps + 1)) * 100;

  const handleBack = () => {
    if (stepIndex === 0) {
      navigate(-1);
      return;
    }
    setDirection(-1);
    setSelectedOption(null);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleSelectOption = (option: string) => {
    if (!currentStep) return;
    setSelectedOption(option);

    const updatedAnswers: QuizAnswers = {
      ...answers,
      [currentStep.id]: option,
    };
    setAnswers(updatedAnswers);

    window.setTimeout(() => {
      setDirection(1);
      setSelectedOption(null);
      setStepIndex((prev) => prev + 1);
    }, 180);
  };

  const handleRestart = () => {
    setDirection(-1);
    setStepIndex(0);
    setSelectedOption(null);
  };

  const previewMessage = buildQuizWhatsappMessage(answers, includeAnswers);
  const whatsappUrl = buildWhatsappUrl(previewMessage);

  return (
    <div className="internal-page-bg relative min-h-dvh w-full overflow-x-clip text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-[22px] pt-[calc(20px+env(safe-area-inset-top))] pb-[calc(32px+env(safe-area-inset-bottom))]">
        {/* Cabeçalho de navegação e progresso */}
        <header className="flex items-center gap-4">
          <BackButton
            onClick={handleBack}
            ariaLabel={
              stepIndex === 0
                ? 'Voltar para a página principal'
                : 'Voltar para a pergunta anterior'
            }
          />
          <div className="flex-1">
            <ProgressBar progress={progress} />
          </div>
          <span className="min-w-[42px] text-right text-[11px] font-medium tracking-[0.5px] text-white/65">
            {isFinalScreen
              ? `${totalSteps} de ${totalSteps}`
              : currentStep?.stepIndicator}
          </span>
        </header>

        {/* Conteúdo centralizado */}
        <main className="flex flex-1 flex-col justify-center py-8">
          <AnimatePresence mode="wait" custom={direction}>
            {!isFinalScreen && currentStep ? (
              <motion.section
                key={currentStep.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {currentStep.label}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {currentStep.question}
                </h1>

                <div className="mt-7 flex flex-col gap-3">
                  {currentStep.options.map((option) => {
                    const isSelected =
                      selectedOption === option ||
                      answers[currentStep.id] === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectOption(option)}
                        className={`flex w-full items-center justify-between gap-3 rounded-[16px] border px-5 py-4 text-left text-[14.5px] font-medium leading-[1.45] transition-all duration-150 active:scale-[0.98] ${
                          isSelected
                            ? 'border-[var(--color-rose-burnt)] bg-[var(--color-rose-burnt)]/20 text-white'
                            : 'border-white/15 bg-white/[0.06] text-white/90 hover:border-white/30 hover:bg-white/[0.10]'
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-[var(--color-rose-burnt)] bg-[var(--color-rose-burnt)] text-[#211711]'
                              : 'border-white/25'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.section>
            ) : (
              <motion.section
                key="quiz-final"
                custom={direction}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {quizConfig.finalScreen.eyebrow}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {quizConfig.finalScreen.title}
                </h1>

                <p className="mt-3 text-[14.5px] font-normal leading-[1.6] text-white/80">
                  {quizConfig.finalScreen.description}
                </p>

                {/* Prévia transparente da mensagem antes do redirecionamento */}
                <div className="mt-6 rounded-[16px] border border-white/15 bg-white/[0.05] p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[1.4px] text-white/60">
                    {quizConfig.finalScreen.previewTitle}
                  </p>
                  <p className="mt-2.5 whitespace-pre-line text-[13px] leading-[1.55] text-white/85">
                    {previewMessage}
                  </p>
                </div>

                {/* Controle para a pessoa escolher enviar ou não suas respostas */}
                <label className="mt-4 flex cursor-pointer items-center gap-3 select-none">
                  <input
                    type="checkbox"
                    checked={includeAnswers}
                    onChange={(event) => setIncludeAnswers(event.target.checked)}
                    className="h-4 w-4 accent-[var(--color-rose-burnt)]"
                  />
                  <span className="text-[13px] font-normal text-white/80">
                    {quizConfig.finalScreen.includeAnswersLabel}
                  </span>
                </label>

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('finish_quiz', { source: 'quiz_final_cta' })
                    }
                    className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-rose-burnt)] px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[1px] text-white transition-all duration-150 hover:bg-[var(--color-rose-burnt-hover)] active:scale-[0.98]"
                  >
                    {quizConfig.finalScreen.ctaLabel}
                  </a>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="py-2 text-center text-[12.5px] font-medium text-white/65 transition-colors hover:text-white"
                  >
                    {quizConfig.finalScreen.restartLabel}
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
