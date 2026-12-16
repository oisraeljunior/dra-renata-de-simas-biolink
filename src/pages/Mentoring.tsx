import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import {
  buildMentoringWhatsappMessage,
  mentoringConfig,
  type MentoringAnswers,
} from '../data/mentoring';
import { BackButton } from '../components/BackButton';
import { ProgressBar } from '../components/ProgressBar';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

export function Mentoring() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0: nome, 1: momento, 2: interesse, 3: final
  const [direction, setDirection] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [nameError, setNameError] = useState('');
  const [answers, setAnswers] = useState<MentoringAnswers>({
    name: '',
    careerStage: '',
    interest: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const progress = step >= 3 ? 100 : ((step + 1) / 4) * 100;
  const indicator =
    step === 0
      ? mentoringConfig.step1.indicator
      : step === 1
        ? mentoringConfig.step2.indicator
        : mentoringConfig.step3.indicator;

  const handleBack = () => {
    if (step === 0) {
      navigate(-1);
      return;
    }
    setDirection(-1);
    setSelectedOption(null);
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleNameSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (answers.name.trim().length < 2) {
      setNameError('Informe seu nome para continuar.');
      return;
    }
    setNameError('');
    setDirection(1);
    setStep(1);
  };

  const handleSelectStage = (stage: string) => {
    setSelectedOption(stage);
    setAnswers((prev) => ({ ...prev, careerStage: stage }));
    window.setTimeout(() => {
      setDirection(1);
      setSelectedOption(null);
      setStep(2);
    }, 180);
  };

  const handleSelectInterest = (interest: string) => {
    setSelectedOption(interest);
    setAnswers((prev) => ({ ...prev, interest }));
    window.setTimeout(() => {
      setDirection(1);
      setSelectedOption(null);
      setStep(3);
    }, 180);
  };

  const previewMessage = buildMentoringWhatsappMessage(answers);
  const whatsappUrl = buildWhatsappUrl(previewMessage);

  return (
    <div className="internal-page-bg relative min-h-dvh w-full overflow-x-clip text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-[22px] pt-[calc(20px+env(safe-area-inset-top))] pb-[calc(32px+env(safe-area-inset-bottom))]">
        <header className="flex items-center gap-4">
          <BackButton
            onClick={handleBack}
            ariaLabel={
              step === 0
                ? 'Voltar para a página principal'
                : 'Voltar para a etapa anterior'
            }
          />
          <div className="flex-1">
            <ProgressBar progress={progress} />
          </div>
          <span className="min-w-[42px] text-right text-[11px] font-medium tracking-[0.5px] text-white/65">
            {indicator}
          </span>
        </header>

        <main className="flex flex-1 flex-col justify-center py-8">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 0 && (
              <motion.form
                key="mentoring-step-1"
                custom={direction}
                onSubmit={handleNameSubmit}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {mentoringConfig.step1.label}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {mentoringConfig.step1.title}
                </h1>

                <label
                  htmlFor="mentoring-name"
                  className="mt-2.5 block text-[15px] font-normal text-white/80"
                >
                  {mentoringConfig.step1.question}
                </label>

                <input
                  id="mentoring-name"
                  type="text"
                  autoComplete="name"
                  placeholder={mentoringConfig.step1.placeholder}
                  value={answers.name}
                  onChange={(event) => {
                    setAnswers((prev) => ({
                      ...prev,
                      name: event.target.value,
                    }));
                    if (nameError) setNameError('');
                  }}
                  className="mt-6 w-full rounded-[16px] border border-white/20 bg-white/[0.06] px-5 py-4 text-[15px] text-white placeholder:text-white/40 transition-colors focus:border-[var(--color-rose-burnt)] focus:outline-none"
                />

                {nameError && (
                  <p className="mt-2.5 text-[12.5px] text-[var(--color-nude)]">
                    {nameError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-off-white)] px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[1px] text-[var(--color-brown-text)] transition-all duration-150 hover:bg-[var(--color-off-white-hover)] active:scale-[0.98]"
                >
                  {mentoringConfig.step1.ctaLabel}
                </button>
              </motion.form>
            )}

            {step === 1 && (
              <motion.section
                key="mentoring-step-2"
                custom={direction}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {mentoringConfig.step2.label}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {mentoringConfig.step2.question}
                </h1>

                <div className="mt-7 flex flex-col gap-3">
                  {mentoringConfig.step2.options.map((option) => {
                    const isSelected =
                      selectedOption === option ||
                      answers.careerStage === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectStage(option)}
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
            )}

            {step === 2 && (
              <motion.section
                key="mentoring-step-3"
                custom={direction}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {mentoringConfig.step3.label}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {mentoringConfig.step3.question}
                </h1>

                <div className="mt-7 flex flex-col gap-3">
                  {mentoringConfig.step3.options.map((option) => {
                    const isSelected =
                      selectedOption === option || answers.interest === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectInterest(option)}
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
            )}

            {step === 3 && (
              <motion.section
                key="mentoring-final"
                custom={direction}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[var(--color-rose-burnt)]">
                  {mentoringConfig.finalScreen.eyebrow}
                </p>

                <h1 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {mentoringConfig.finalScreen.title}
                </h1>

                <p className="mt-3 text-[14.5px] font-normal leading-[1.6] text-white/80">
                  {mentoringConfig.finalScreen.description}
                </p>

                <div className="mt-6 rounded-[16px] border border-white/15 bg-white/[0.05] p-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[1.4px] text-white/60">
                    {mentoringConfig.finalScreen.previewTitle}
                  </p>
                  <p className="mt-2.5 whitespace-pre-line text-[13px] leading-[1.55] text-white/85">
                    {previewMessage}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('click_whatsapp', {
                        source: 'mentoring_final_cta',
                      })
                    }
                    className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--color-rose-burnt)] px-6 py-3.5 text-center text-[12px] font-bold uppercase tracking-[1px] text-white transition-all duration-150 hover:bg-[var(--color-rose-burnt-hover)] active:scale-[0.98]"
                  >
                    {mentoringConfig.finalScreen.ctaLabel}
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setDirection(-1);
                      setStep(0);
                    }}
                    className="py-2 text-center text-[12.5px] font-medium text-white/65 transition-colors hover:text-white"
                  >
                    {mentoringConfig.finalScreen.restartLabel}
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
