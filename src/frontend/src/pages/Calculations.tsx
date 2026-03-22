import { Activity, BarChart3, Grid3x3, Layers } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { CalculatorWrapper } from "../components/shared/CalculatorWrapper";
import { InputField } from "../components/shared/InputField";
import { ResultCard } from "../components/shared/ResultCard";

// ─── Beam Load Calculator ─────────────────────────────────────────────────────

interface BeamInputs {
  L: string;
  w: string;
  E: string;
  I: string;
}

function BeamCalculator() {
  const initInputs: BeamInputs = { L: "", w: "", E: "", I: "" };
  const [inputs, setInputs] = useState<BeamInputs>(initInputs);
  const [errors, setErrors] = useState<Partial<BeamInputs>>({});
  const [results, setResults] = useState<{
    M: number;
    V: number;
    delta: number;
  } | null>(null);

  const set = (k: keyof BeamInputs) => (v: string) =>
    setInputs((p) => ({ ...p, [k]: v }));

  const compute = () => {
    const errs: Partial<BeamInputs> = {};
    const L = Number(inputs.L);
    const w = Number(inputs.w);
    const E = Number(inputs.E);
    const I = Number(inputs.I);
    if (!inputs.L || L <= 0) errs.L = "Span must be > 0";
    if (!inputs.w || w <= 0) errs.w = "Load must be > 0";
    if (!inputs.E || E <= 0) errs.E = "E must be > 0";
    if (!inputs.I || I <= 0) errs.I = "I must be > 0";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setResults(null);
      return;
    }
    // GPa to kN/m²: 1 GPa = 1e6 kN/m²
    const EkNm2 = E * 1e6;
    // cm⁴ to m⁴: 1 cm⁴ = 1e-8 m⁴
    const Im4 = I * 1e-8;
    const M = (w * L * L) / 8;
    const V = (w * L) / 2;
    const delta = ((5 * w * L ** 4) / (384 * EkNm2 * Im4)) * 1000;
    setResults({ M, V, delta });
  };

  return (
    <CalculatorWrapper
      title="Beam Load Calculator"
      description="Simply supported beam with uniform distributed load."
      icon={<BarChart3 className="h-5 w-5" />}
      onReset={() => {
        setInputs(initInputs);
        setErrors({});
        setResults(null);
      }}
      hasResults={results !== null}
      inputs={
        <>
          <InputField
            id="beam_L"
            label="Span L"
            value={inputs.L}
            unit="m"
            error={errors.L}
            onChange={set("L")}
          />
          <InputField
            id="beam_w"
            label="Load w (UDL)"
            value={inputs.w}
            unit="kN/m"
            error={errors.w}
            onChange={set("w")}
          />
          <InputField
            id="beam_E"
            label="Elastic Modulus E"
            value={inputs.E}
            unit="GPa"
            error={errors.E}
            onChange={set("E")}
          />
          <InputField
            id="beam_I"
            label="Moment of Inertia I"
            value={inputs.I}
            unit="cm\u2074"
            error={errors.I}
            onChange={set("I")}
          />
          <button
            type="button"
            data-ocid="beam.submit_button"
            onClick={compute}
            className="btn-teal w-full h-9 rounded-lg text-sm font-medium mt-2"
          >
            Calculate
          </button>
        </>
      }
      results={
        results && (
          <>
            <ResultCard
              label="Max Moment M"
              value={results.M}
              unit="kN\u00b7m"
              highlight
            />
            <ResultCard label="Max Shear V" value={results.V} unit="kN" />
            <ResultCard
              label="Max Deflection \u03b4"
              value={results.delta}
              unit="mm"
            />
          </>
        )
      }
    />
  );
}

// ─── Stress/Strain Calculator ─────────────────────────────────────────────────

interface SSInputs {
  F: string;
  A: string;
  L: string;
  delta: string;
  E: string;
}

function StressStrainCalculator() {
  const initInputs: SSInputs = { F: "", A: "", L: "", delta: "", E: "" };
  const [inputs, setInputs] = useState<SSInputs>(initInputs);
  const [errors, setErrors] = useState<Partial<SSInputs>>({});
  const [results, setResults] = useState<{
    sigma: number;
    epsilon: number;
    Ecalc: number | null;
    deform: number | null;
  } | null>(null);

  const set = (k: keyof SSInputs) => (v: string) =>
    setInputs((p) => ({ ...p, [k]: v }));

  const compute = () => {
    const errs: Partial<SSInputs> = {};
    const F = Number(inputs.F);
    const A = Number(inputs.A);
    const L = Number(inputs.L);
    const delta = Number(inputs.delta);
    const E = Number(inputs.E);
    if (!inputs.F || F <= 0) errs.F = "Force must be > 0";
    if (!inputs.A || A <= 0) errs.A = "Area must be > 0";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setResults(null);
      return;
    }
    const sigma = (F * 1000) / A;
    const epsilon = L > 0 && delta !== 0 ? delta / L : 0;
    const Ecalc = epsilon !== 0 ? sigma / epsilon / 1000 : null;
    const deform =
      E > 0 && A > 0 && L > 0 ? (F * 1000 * L) / (A * E * 1000) : null;
    setResults({ sigma, epsilon, Ecalc, deform });
  };

  return (
    <CalculatorWrapper
      title="Stress / Strain Calculator"
      description="Normal stress, strain, and elastic deformation from force and geometry."
      icon={<Activity className="h-5 w-5" />}
      onReset={() => {
        setInputs(initInputs);
        setErrors({});
        setResults(null);
      }}
      hasResults={results !== null}
      inputs={
        <>
          <InputField
            id="ss_F"
            label="Force F"
            value={inputs.F}
            unit="kN"
            error={errors.F}
            onChange={set("F")}
          />
          <InputField
            id="ss_A"
            label="Cross-section Area A"
            value={inputs.A}
            unit="mm\u00b2"
            error={errors.A}
            onChange={set("A")}
          />
          <InputField
            id="ss_L"
            label="Original Length L"
            value={inputs.L}
            unit="mm"
            onChange={set("L")}
          />
          <InputField
            id="ss_delta"
            label="Deformation \u03b4"
            value={inputs.delta}
            unit="mm"
            onChange={set("delta")}
          />
          <InputField
            id="ss_E"
            label="Elastic Modulus E"
            value={inputs.E}
            unit="GPa"
            onChange={set("E")}
          />
          <button
            type="button"
            data-ocid="stressstrain.submit_button"
            onClick={compute}
            className="btn-teal w-full h-9 rounded-lg text-sm font-medium mt-2"
          >
            Calculate
          </button>
        </>
      }
      results={
        results && (
          <>
            <ResultCard
              label="Stress \u03c3"
              value={results.sigma}
              unit="MPa"
              highlight
            />
            <ResultCard
              label="Strain \u03b5"
              value={results.epsilon}
              unit="\u2014"
            />
            {results.Ecalc !== null && (
              <ResultCard
                label="Calc. Modulus E"
                value={results.Ecalc}
                unit="GPa"
              />
            )}
            {results.deform !== null && (
              <ResultCard
                label="Deformation"
                value={results.deform}
                unit="mm"
              />
            )}
          </>
        )
      }
    />
  );
}

// ─── Concrete Mix Calculator ──────────────────────────────────────────────────

interface MixInputs {
  vol: string;
  ratioC: string;
  ratioS: string;
  ratioA: string;
  wc: string;
}

function ConcreteMixCalculator() {
  const initInputs: MixInputs = {
    vol: "",
    ratioC: "1",
    ratioS: "2",
    ratioA: "4",
    wc: "0.5",
  };
  const [inputs, setInputs] = useState<MixInputs>(initInputs);
  const [errors, setErrors] = useState<Partial<MixInputs>>({});
  const [results, setResults] = useState<{
    cement: number;
    sand: number;
    aggregate: number;
    water: number;
  } | null>(null);

  const set = (k: keyof MixInputs) => (v: string) =>
    setInputs((p) => ({ ...p, [k]: v }));

  const compute = () => {
    const errs: Partial<MixInputs> = {};
    const vol = Number(inputs.vol);
    const rC = Number(inputs.ratioC);
    const rS = Number(inputs.ratioS);
    const rA = Number(inputs.ratioA);
    const wc = Number(inputs.wc);
    if (!inputs.vol || vol <= 0) errs.vol = "Volume must be > 0";
    if (!inputs.ratioC || rC <= 0) errs.ratioC = "Required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setResults(null);
      return;
    }
    const totalRatio = rC + rS + rA;
    const dC = 1500;
    const dS = 1650;
    const dA = 1550;
    const cementVol = (rC / totalRatio) * vol;
    const sandVol = (rS / totalRatio) * vol;
    const aggVol = (rA / totalRatio) * vol;
    setResults({
      cement: cementVol * dC,
      sand: sandVol * dS,
      aggregate: aggVol * dA,
      water: cementVol * dC * wc,
    });
  };

  return (
    <CalculatorWrapper
      title="Concrete Mix Calculator"
      description="Estimate material quantities for a concrete mix design."
      icon={<Layers className="h-5 w-5" />}
      onReset={() => {
        setInputs(initInputs);
        setErrors({});
        setResults(null);
      }}
      hasResults={results !== null}
      inputs={
        <>
          <InputField
            id="mix_vol"
            label="Volume"
            value={inputs.vol}
            unit="m\u00b3"
            error={errors.vol}
            onChange={set("vol")}
          />
          <div className="grid grid-cols-3 gap-2">
            <InputField
              id="mix_rC"
              label="Cement"
              value={inputs.ratioC}
              error={errors.ratioC}
              onChange={set("ratioC")}
            />
            <InputField
              id="mix_rS"
              label="Sand"
              value={inputs.ratioS}
              onChange={set("ratioS")}
            />
            <InputField
              id="mix_rA"
              label="Aggregate"
              value={inputs.ratioA}
              onChange={set("ratioA")}
            />
          </div>
          <p className="text-xs text-muted-foreground -mt-1">
            Mix ratio C : S : A
          </p>
          <InputField
            id="mix_wc"
            label="w/c Ratio"
            value={inputs.wc}
            unit="\u2014"
            onChange={set("wc")}
          />
          <button
            type="button"
            data-ocid="concrete.submit_button"
            onClick={compute}
            className="btn-teal w-full h-9 rounded-lg text-sm font-medium mt-2"
          >
            Calculate
          </button>
        </>
      }
      results={
        results && (
          <>
            <ResultCard
              label="Cement"
              value={results.cement}
              unit="kg"
              highlight
            />
            <ResultCard label="Sand" value={results.sand} unit="kg" />
            <ResultCard label="Aggregate" value={results.aggregate} unit="kg" />
            <ResultCard label="Water" value={results.water} unit="L" />
          </>
        )
      }
    />
  );
}

// ─── Reinforcement Calculator ─────────────────────────────────────────────────

interface ReinfInputs {
  b: string;
  d: string;
  rho: string;
  dia: string;
}

function ReinforcementCalculator() {
  const initInputs: ReinfInputs = { b: "", d: "", rho: "", dia: "12" };
  const [inputs, setInputs] = useState<ReinfInputs>(initInputs);
  const [errors, setErrors] = useState<Partial<ReinfInputs>>({});
  const [results, setResults] = useState<{
    As: number;
    nBars: number;
    spacing: number | null;
  } | null>(null);

  const set = (k: keyof ReinfInputs) => (v: string) =>
    setInputs((p) => ({ ...p, [k]: v }));

  const compute = () => {
    const errs: Partial<ReinfInputs> = {};
    const b = Number(inputs.b);
    const d = Number(inputs.d);
    const rho = Number(inputs.rho);
    const dia = Number(inputs.dia);
    if (!inputs.b || b <= 0) errs.b = "Width must be > 0";
    if (!inputs.d || d <= 0) errs.d = "Depth must be > 0";
    if (!inputs.rho || rho <= 0) errs.rho = "Steel ratio must be > 0";
    if (!inputs.dia || dia <= 0) errs.dia = "Diameter must be > 0";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setResults(null);
      return;
    }
    const As = (rho * b * d) / 100;
    const aBar = Math.PI * (dia / 2) ** 2;
    const nBars = Math.ceil(As / aBar);
    const spacing = nBars > 1 ? (b - 2 * 40 - dia) / (nBars - 1) : null;
    setResults({ As, nBars, spacing });
  };

  return (
    <CalculatorWrapper
      title="Reinforcement Calculator"
      description="Required steel area, bar count, and spacing for RC beam sections."
      icon={<Grid3x3 className="h-5 w-5" />}
      onReset={() => {
        setInputs(initInputs);
        setErrors({});
        setResults(null);
      }}
      hasResults={results !== null}
      inputs={
        <>
          <InputField
            id="reinf_b"
            label="Beam Width b"
            value={inputs.b}
            unit="mm"
            error={errors.b}
            onChange={set("b")}
          />
          <InputField
            id="reinf_d"
            label="Effective Depth d"
            value={inputs.d}
            unit="mm"
            error={errors.d}
            onChange={set("d")}
          />
          <InputField
            id="reinf_rho"
            label="Steel Ratio \u03c1"
            value={inputs.rho}
            unit="%"
            error={errors.rho}
            onChange={set("rho")}
          />
          <InputField
            id="reinf_dia"
            label="Bar Diameter"
            value={inputs.dia}
            unit="mm"
            error={errors.dia}
            onChange={set("dia")}
          />
          <button
            type="button"
            data-ocid="reinf.submit_button"
            onClick={compute}
            className="btn-teal w-full h-9 rounded-lg text-sm font-medium mt-2"
          >
            Calculate
          </button>
        </>
      }
      results={
        results && (
          <>
            <ResultCard
              label="Steel Area As"
              value={results.As}
              unit="mm\u00b2"
              highlight
            />
            <ResultCard
              label="Number of Bars"
              value={results.nBars}
              unit="bars"
            />
            {results.spacing !== null && (
              <ResultCard
                label="Bar Spacing"
                value={results.spacing}
                unit="mm"
              />
            )}
          </>
        )
      }
    />
  );
}

// ─── Calculations Page ────────────────────────────────────────────────────────

export function CalculationsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Calculations \u2014 Quick Calculators
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Offline-capable engineering calculators with instant results.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <BeamCalculator />
        <StressStrainCalculator />
        <ConcreteMixCalculator />
        <ReinforcementCalculator />
      </div>
    </motion.div>
  );
}
