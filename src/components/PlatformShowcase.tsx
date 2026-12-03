import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Layers,
  PlayCircle,
  RotateCcw,
  Save,
  Shuffle,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  DEMO_DASHBOARD_MODULES,
  DEMO_HIERARCHY,
  DEMO_QUESTIONS,
  SIMULADO_ANATOPLUS_3,
} from "../data/landingConfig";

type ShowcaseTab = "banco" | "dashboard" | "simulados" | "repasos";

const TAB_ITEMS: { id: ShowcaseTab; label: string }[] = [
  { id: "banco", label: "Banco de preguntas" },
  { id: "dashboard", label: "Dashboard y progreso" },
  { id: "simulados", label: "Simulados" },
  { id: "repasos", label: "Materiales de repaso" },
];

const RADAR_AXES = [
  { label: "Mód. 01", value: 0.78 },
  { label: "Mód. 02", value: 0.72 },
  { label: "Mód. 03", value: 0.69 },
  { label: "Mód. 04", value: 0.74 },
  { label: "Mód. 05", value: 0.42 },
];

function polarPoint(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function PlatformShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("banco");

  // Interactive Banco de Preguntas state
  const [selectedSubtemas, setSelectedSubtemas] = useState<string[]>(
    DEMO_HIERARCHY.subtemas.map((s) => s.id)
  );
  const [studyOrder, setStudyOrder] = useState<"estandar" | "aleatorio">("estandar");
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // Interactive Simulado state
  const [simuladoMode, setSimuladoMode] = useState<"examen" | "practica">("examen");
  const [simuladoQuestion, setSimuladoQuestion] = useState(3);
  const [flaggedQuestions, setFlaggedQuestions] = useState<number[]>([3, 14]);
  const [answeredSimulado] = useState<number[]>([1, 2, 4, 5, 6, 7, 8]);
  const [simuladoImgError, setSimuladoImgError] = useState(false);
  const [repasoImgError, setRepasoImgError] = useState(false);

  const filteredQuestions = useMemo(() => {
    const activeNames = DEMO_HIERARCHY.subtemas
      .filter((s) => selectedSubtemas.includes(s.id))
      .map((s) => s.nombre);
    const base =
      activeNames.length > 0
        ? DEMO_QUESTIONS.filter((q) => activeNames.includes(q.subtema))
        : DEMO_QUESTIONS;
    if (studyOrder === "aleatorio") {
      return [...base].reverse();
    }
    return base;
  }, [selectedSubtemas, studyOrder]);

  const safeIdx = Math.min(questionIdx, Math.max(0, filteredQuestions.length - 1));
  const currentQuestion = filteredQuestions[safeIdx] ?? DEMO_QUESTIONS[0];
  const chosenOption = selectedOptions[currentQuestion.id];
  const isChecked = Boolean(checkedQuestions[currentQuestion.id]);
  const isCorrect = isChecked && chosenOption === currentQuestion.correctIndex;

  const answeredCount = Object.keys(checkedQuestions).length;
  const correctCount = DEMO_QUESTIONS.filter(
    (q) => checkedQuestions[q.id] && selectedOptions[q.id] === q.correctIndex
  ).length;

  function toggleSubtema(id: string) {
    setSelectedSubtemas((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
    setQuestionIdx(0);
  }

  function handleCheckAnswer() {
    if (chosenOption === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [currentQuestion.id]: true }));
  }

  function handleResetSession() {
    setSelectedOptions({});
    setCheckedQuestions({});
    setQuestionIdx(0);
  }

  function toggleFlagged(num: number) {
    setFlaggedQuestions((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  }

  return (
    <section
      id="plataforma"
      className="py-20 lg:py-24 border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[var(--brand-gold-dark)]">
            01. Estructura de la plataforma
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
            Una aplicación diseñada para practicar, medir y corregir
          </h2>
          <p className="mt-4 text-base text-[var(--text)] leading-relaxed">
            Explorá de forma interactiva los cuatro entornos principales de AnatoPlus. Los rótulos
            y preguntas de esta sección corresponden a una vista previa demostrativa para mostrar
            el flujo real de estudio.
          </p>
        </div>

        {/* Segmented Tab Controls */}
        <div
          role="tablist"
          aria-label="Entornos de AnatoPlus"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3"
        >
          {TAB_ITEMS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "bg-[var(--background)] text-[var(--text)] hover:text-[var(--ink)] border border-[var(--border)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Banco de preguntas */}
        {activeTab === "banco" && (
          <div
            role="tabpanel"
            aria-label="Banco de preguntas"
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left config column */}
            <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                  <span>Jerarquía académica</span>
                  <span aria-hidden="true">·</span>
                  <span>Contenido demostrativo</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-[var(--ink)]">
                  {DEMO_HIERARCHY.modulo}
                </h3>
                <p className="mt-1 text-sm text-[var(--text)] flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[var(--brand-gold-dark)] shrink-0" />
                  <span>{DEMO_HIERARCHY.tema}</span>
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[var(--ink)]">
                  Seleccionar uno o varios subtemas
                </p>
                {DEMO_HIERARCHY.subtemas.map((sub) => {
                  const checked = selectedSubtemas.includes(sub.id);
                  return (
                    <label
                      key={sub.id}
                      className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                        checked
                          ? "border-[var(--brand-gold-dark)] bg-[var(--surface)] text-[var(--ink)]"
                          : "border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSubtema(sub.id)}
                        className="h-4 w-4 accent-[#D97706] rounded"
                      />
                      <span className="font-medium">{sub.nombre}</span>
                    </label>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ink)] flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--muted)]" />
                    <span>Orden de estudio</span>
                  </span>
                  <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setStudyOrder("estandar");
                        setQuestionIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                        studyOrder === "estandar"
                          ? "bg-[var(--ink)] text-white"
                          : "text-[var(--text)] hover:text-[var(--ink)]"
                      }`}
                    >
                      Estándar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudyOrder("aleatorio");
                        setQuestionIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                        studyOrder === "aleatorio"
                          ? "bg-[var(--ink)] text-white"
                          : "text-[var(--text)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <Shuffle className="h-3 w-3" />
                      <span>Aleatorio</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  En la aplicación real podés combinar múltiples módulos, guardar tu progreso
                  automáticamente, revisar las respuestas al finalizar y repetir la sesión.
                </p>
              </div>
            </div>

            {/* Right interactive question card */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                  <span>Vista previa demostrativa</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.subtema}</span>
                </div>
                <span className="font-mono-tabular text-xs font-medium text-[var(--ink)]">
                  Pregunta {safeIdx + 1} / {filteredQuestions.length}
                </span>
              </div>

              <p className="mt-5 text-base sm:text-lg font-semibold text-[var(--ink)] leading-snug">
                {currentQuestion.enunciado}
              </p>

              {currentQuestion.hasDiagramNote && (
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Nota: Las preguntas del banco real pueden incluir imágenes y esquemas anatómicos.
                </p>
              )}

              <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Opciones de respuesta">
                {currentQuestion.opciones.map((opcion, idx) => {
                  const isSelected = chosenOption === idx;
                  const showCorrect = isChecked && idx === currentQuestion.correctIndex;
                  const showWrong = isChecked && isSelected && idx !== currentQuestion.correctIndex;

                  let stateStyle =
                    "border-[var(--border)] bg-[var(--surface)] hover:border-slate-300 text-[var(--text)]";
                  if (showCorrect) {
                    stateStyle = "border-emerald-600 bg-emerald-50/70 text-[var(--ink)]";
                  } else if (showWrong) {
                    stateStyle = "border-rose-600 bg-rose-50/70 text-[var(--ink)]";
                  } else if (isSelected) {
                    stateStyle = "border-[var(--brand-gold-dark)] bg-[var(--brand-gold-soft)]/45 text-[var(--ink)]";
                  }

                  return (
                    <button
                      key={opcion}
                      type="button"
                      disabled={isChecked}
                      onClick={() =>
                        setSelectedOptions((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                      }
                      className={`w-full text-left flex items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${stateStyle}`}
                    >
                      <span className="font-mono-tabular text-xs font-semibold mt-0.5 text-[var(--muted)]">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1">{opcion}</span>
                      {showCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Correcta</span>
                        </span>
                      )}
                      {showWrong && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                          <AlertCircle className="h-4 w-4" />
                          <span>Incorrecta</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
                  <p className="text-xs font-semibold text-[var(--ink)] flex items-center gap-1.5">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                        <span>Respuesta correcta · Explicación inmediata</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                        <span>Corrección y explicación de la respuesta</span>
                      </>
                    )}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text)] leading-relaxed">
                    {currentQuestion.explicacion}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    disabled={chosenOption === undefined || isChecked}
                    className="min-h-[40px] rounded-lg bg-[var(--brand-gold)] px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-[var(--brand-gold-hover)] disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap"
                  >
                    Comprobar respuesta
                  </button>
                  <button
                    type="button"
                    onClick={handleResetSession}
                    className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm font-medium text-[var(--text)] hover:text-[var(--ink)] hover:bg-[var(--background)] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Repetir sesión</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-xs text-[var(--muted)]">
                    Resultado demo: {correctCount}/{answeredCount}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Pregunta anterior"
                      onClick={() => setQuestionIdx((prev) => Math.max(0, prev - 1))}
                      disabled={safeIdx === 0}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink)] disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Siguiente pregunta"
                      onClick={() =>
                        setQuestionIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))
                      }
                      disabled={safeIdx >= filteredQuestions.length - 1}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink)] disabled:opacity-40"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dashboard y progreso */}
        {activeTab === "dashboard" && (
          <div
            role="tabpanel"
            aria-label="Dashboard y progreso"
            className="mt-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
              <span>Vista previa demostrativa del panel del estudiante</span>
              <span>Valores ilustrativos sin rankings artificiales</span>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Módulos iniciados", value: "4 / 5" },
                { label: "Promedio (iniciados)", value: "73 %" },
                { label: "Avance global", value: "45 %" },
                { label: "Precisión global", value: "74 %" },
                { label: "Respuestas correctas", value: "89 / 120" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                >
                  <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                  <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[var(--ink)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Bar & Radar Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Bar chart */}
              <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--ink)]">
                    Progreso individual por módulo (ilustrativo)
                  </h3>
                  <span className="text-xs text-[var(--muted)]">Gráfico de barras</span>
                </div>

                <div className="mt-6 space-y-4">
                  {DEMO_DASHBOARD_MODULES.map((mod) => (
                    <div key={mod.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[var(--text)]">{mod.label}</span>
                        <span className="font-mono-tabular text-xs text-[var(--ink)]">
                          Avance {mod.progreso} % · Precisión {mod.precision} %
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[var(--background)] border border-[var(--border)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--brand-gold)]"
                          style={{ width: `${mod.progreso}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
                  <span>Acceso directo a sesiones de estudio y reportes detallados por tema.</span>
                  <span className="font-medium text-[var(--ink)]">
                    Promedio calculado solo sobre módulos iniciados
                  </span>
                </div>
              </div>

              {/* SVG Radar Chart */}
              <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--ink)]">
                    Radar de desempeño por módulo
                  </h3>
                  <span className="text-xs text-[var(--muted)]">Gráfico radar</span>
                </div>

                <div className="my-4 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 220"
                    className="w-full max-w-[260px] h-auto"
                    role="img"
                    aria-label="Gráfico radar demostrativo de desempeño en módulos de Anatomía"
                  >
                    <title>Gráfico radar demostrativo de desempeño por módulo</title>
                    {[0.33, 0.66, 1].map((ring) => {
                      const points = RADAR_AXES.map((_, idx) => {
                        const pt = polarPoint(130, 112, 74 * ring, idx * 72);
                        return `${pt.x},${pt.y}`;
                      }).join(" ");
                      return (
                        <polygon
                          key={ring}
                          points={points}
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {RADAR_AXES.map((axis, idx) => {
                      const end = polarPoint(130, 112, 74, idx * 72);
                      const labelPos = polarPoint(130, 112, 92, idx * 72);
                      return (
                        <g key={axis.label}>
                          <line
                            x1="130"
                            y1="112"
                            x2={end.x}
                            y2={end.y}
                            stroke="#E2E8F0"
                            strokeWidth="1"
                          />
                          <text
                            x={labelPos.x}
                            y={labelPos.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="fill-slate-600 text-[11px] font-medium"
                          >
                            {axis.label}
                          </text>
                        </g>
                      );
                    })}

                    <polygon
                      points={RADAR_AXES.map((axis, idx) => {
                        const pt = polarPoint(130, 112, 74 * axis.value, idx * 72);
                        return `${pt.x},${pt.y}`;
                      }).join(" ")}
                      fill="rgba(245, 158, 11, 0.22)"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <p className="text-xs text-[var(--muted)]">
                  Visualizá total de preguntas respondidas, precisión global y respuestas correctas
                  para enfocar tus repasos antes de cada parcial.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Simulados */}
        {activeTab === "simulados" && (
          <div
            role="tabpanel"
            aria-label="Simulados"
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                  <div>
                    <p className="text-xs text-[var(--muted)]">Ejemplo real verificado</p>
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      {SIMULADO_ANATOPLUS_3.nombre}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)] p-1">
                    <button
                      type="button"
                      onClick={() => setSimuladoMode("examen")}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                        simuladoMode === "examen"
                          ? "bg-[var(--ink)] text-white"
                          : "text-[var(--text)] hover:text-[var(--ink)]"
                      }`}
                    >
                      Modo examen (90 min)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimuladoMode("practica")}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                        simuladoMode === "practica"
                          ? "bg-[var(--ink)] text-white"
                          : "text-[var(--text)] hover:text-[var(--ink)]"
                      }`}
                    >
                      Modo práctica (libre)
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[var(--background)] border border-[var(--border)] px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular font-medium text-[var(--ink)]">
                    <Clock className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                    <span>
                      {simuladoMode === "examen"
                        ? "Tiempo restante demo: 84:12 · Entrega automática al finalizar"
                        : "Sin límite de tiempo · Corrección inmediata y explicaciones"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                    <Save className="h-3.5 w-3.5" />
                    <span>Guardado automático activo</span>
                  </span>
                </div>

                {/* Navigator Grid */}
                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)] mb-2.5">
                    <span>Navegación entre las 30 preguntas (ejemplo)</span>
                    <button
                      type="button"
                      onClick={() => toggleFlagged(simuladoQuestion)}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--brand-gold-dark)]"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>
                        {flaggedQuestions.includes(simuladoQuestion)
                          ? `Quitar marca de pregunta ${simuladoQuestion}`
                          : `Marcar pregunta ${simuladoQuestion} para revisar`}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => {
                      const isCurrent = simuladoQuestion === num;
                      const isFlagged = flaggedQuestions.includes(num);
                      const isAnswered = answeredSimulado.includes(num);

                      let btnStyle =
                        "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]";
                      if (isCurrent) {
                        btnStyle = "border-[var(--ink)] bg-[var(--ink)] text-white";
                      } else if (isFlagged) {
                        btnStyle =
                          "border-[var(--brand-gold-dark)] bg-[var(--brand-gold-soft)] text-[var(--ink)]";
                      } else if (isAnswered) {
                        btnStyle = "border-emerald-300 bg-emerald-50 text-emerald-900";
                      }

                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSimuladoQuestion(num)}
                          aria-label={`Pregunta ${num}${isFlagged ? ", marcada para revisar" : ""}${
                            isAnswered ? ", respondida" : ""
                          }`}
                          className={`h-9 rounded-md border font-mono-tabular text-xs font-medium transition-colors ${btnStyle}`}
                        >
                          {num}
                          {isFlagged ? "*" : ""}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
                    <span>Verde: respondida</span>
                    <span aria-hidden="true">·</span>
                    <span>Ámbar (*): marcada para revisar</span>
                    <span aria-hidden="true">·</span>
                    <span>Blanco: pendiente</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text)]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)]">
                  <FileText className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                  <span>Incluye documento PDF comentado</span>
                </span>
                <span className="text-[var(--muted)]">
                  Configuración específica de este simulado; límites de intentos configurables.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] aspect-[4/3]">
                {!simuladoImgError ? (
                  <img
                    src="/src/assets/images/feature_simulado_exam_1796221210953.jpg"
                    alt="Estudiante preparándose para un simulado de Anatomía con apuntes y tableta"
                    referrerPolicy="no-referrer"
                    onError={() => setSimuladoImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                    <Clock className="h-8 w-8 text-[var(--brand-gold-dark)] mb-2" />
                    <p className="text-sm font-medium text-[var(--ink)]">
                      Entorno de simulado cronometrado
                    </p>
                  </div>
                )}
              </div>

              <ul className="space-y-2.5 text-sm text-[var(--text)]">
                {SIMULADO_ANATOPLUS_3.caracteristicas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--brand-gold-dark)] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab 4: Materiales de repaso */}
        {activeTab === "repasos" && (
          <div
            role="tabpanel"
            aria-label="Materiales de repaso"
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] aspect-[4/3]">
              {!repasoImgError ? (
                <img
                  src="/src/assets/images/feature_repaso_materials_1796221210986.jpg"
                  alt="Cuadernos de anatomía, guías PDF impresas y auriculares de estudio organizados"
                  referrerPolicy="no-referrer"
                  onError={() => setRepasoImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                  <FileText className="h-8 w-8 text-[var(--brand-gold-dark)] mb-2" />
                  <p className="text-sm font-medium text-[var(--ink)]">
                    Materiales de repaso organizados por parcial
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-medium text-[var(--brand-gold-dark)]">
                  Sección de repasos
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-[var(--ink)]">
                  Clases en video y materiales PDF organizados por parcial
                </h3>
                <p className="mt-3 text-base text-[var(--text)] leading-relaxed">
                  Complementá la práctica del banco de preguntas con recursos de repaso ordenados
                  según la etapa de evaluación académica.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <PlayCircle className="h-5 w-5 text-[var(--brand-gold-dark)]" />
                  <h4 className="mt-2.5 text-sm font-semibold text-[var(--ink)]">
                    Clases en video
                  </h4>
                  <p className="mt-1 text-xs text-[var(--text)] leading-relaxed">
                    Material audiovisual de apoyo integrado dentro de la sección de repasos.
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                  <Download className="h-5 w-5 text-[var(--brand-gold-dark)]" />
                  <h4 className="mt-2.5 text-sm font-semibold text-[var(--ink)]">
                    Materiales PDF descargables
                  </h4>
                  <p className="mt-1 text-xs text-[var(--text)] leading-relaxed">
                    Consultá en línea o descargá guías y documentos PDF organizados por parcial.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
