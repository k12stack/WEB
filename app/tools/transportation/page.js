"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

const usd = (n) =>
  isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
    : "—";
const usd2 = (n) =>
  isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 })
    : "—";
const num = (n) => (isFinite(n) ? Math.round(n).toLocaleString("en-US") : "—");

export default function TransportationPage() {
  const [tab, setTab] = useState("route");
  return (
    <div className="wrap py-14 md:py-20">
      <Breadcrumb />
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">
        Transportation Calculators
      </h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        Model the cost of moving students. Adjust any input and the numbers
        update instantly — defaults reflect typical Texas district figures, so
        replace them with your own.
      </p>

      <div className="mt-9 flex flex-wrap gap-2">
        {[
          ["route", "Route Cost"],
          ["rider", "Cost per Rider"],
          ["fleet", "Fleet Replacement"],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
              tab === id
                ? "bg-accent/15 border-accent/50 text-steel-100"
                : "border-[var(--hairline)] text-steel-300 hover:text-steel-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "route" && <RouteCost />}
        {tab === "rider" && <CostPerRider />}
        {tab === "fleet" && <FleetReplacement />}
      </div>
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="text-sm text-steel-400 font-mono">
      <Link href="/tools" className="hover:text-accent">Knowledge Stack</Link>
      <span className="mx-2 opacity-50">/</span>
      <span className="text-steel-200">Transportation</span>
    </div>
  );
}

function Field({ label, value, onChange, suffix, prefix, step = 1 }) {
  return (
    <label className="block">
      <span className="text-sm text-steel-300">{label}</span>
      <div className="mt-1.5 relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-400">{prefix}</span>}
        <input
          type="number"
          value={value}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="field"
          style={{ paddingLeft: prefix ? "1.6rem" : undefined, paddingRight: suffix ? "3rem" : undefined }}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 text-sm">{suffix}</span>}
      </div>
    </label>
  );
}

function Result({ label, value, big, accent }) {
  return (
    <div className={`panel p-5 ${accent ? "silver-edge" : ""}`}>
      <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">{label}</div>
      <div className={`mt-1 font-display font-bold ${big ? "text-3xl text-accent-400" : "text-xl text-steel-100"}`}>
        {value}
      </div>
    </div>
  );
}

function Grid({ children }) {
  return <div className="grid lg:grid-cols-[1fr_1fr] gap-6">{children}</div>;
}

/* -------- Route Cost -------- */
function RouteCost() {
  const [buses, setBuses] = useState(40);
  const [miles, setMiles] = useState(95);
  const [days, setDays] = useState(180);
  const [mpg, setMpg] = useState(7);
  const [fuel, setFuel] = useState(3.4);
  const [wage, setWage] = useState(22);
  const [hours, setHours] = useState(6);
  const [maint, setMaint] = useState(0.55);

  const r = useMemo(() => {
    const annualMilesPerBus = miles * days;
    const fleetMiles = annualMilesPerBus * buses;
    const fuelCost = (fleetMiles / mpg) * fuel;
    const laborCost = wage * hours * days * buses;
    const maintCost = fleetMiles * maint;
    const total = fuelCost + laborCost + maintCost;
    return {
      fleetMiles,
      fuelCost,
      laborCost,
      maintCost,
      total,
      perMile: total / fleetMiles,
      perBus: total / buses,
    };
  }, [buses, miles, days, mpg, fuel, wage, hours, maint]);

  return (
    <Grid>
      <div className="panel p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Buses in service" value={buses} onChange={setBuses} />
          <Field label="Daily route miles / bus" value={miles} onChange={setMiles} suffix="mi" />
          <Field label="Service days / year" value={days} onChange={setDays} />
          <Field label="Fuel economy" value={mpg} onChange={setMpg} suffix="mpg" step={0.1} />
          <Field label="Fuel price" value={fuel} onChange={setFuel} prefix="$" suffix="/gal" step={0.01} />
          <Field label="Driver wage" value={wage} onChange={setWage} prefix="$" suffix="/hr" step={0.25} />
          <Field label="Paid hours / day / driver" value={hours} onChange={setHours} suffix="hr" step={0.25} />
          <Field label="Maintenance cost" value={maint} onChange={setMaint} prefix="$" suffix="/mi" step={0.01} />
        </div>
      </div>
      <div className="space-y-4">
        <Result label="Total annual cost" value={usd(r.total)} big accent />
        <div className="grid sm:grid-cols-2 gap-4">
          <Result label="Fuel" value={usd(r.fuelCost)} />
          <Result label="Driver labor" value={usd(r.laborCost)} />
          <Result label="Maintenance" value={usd(r.maintCost)} />
          <Result label="Fleet miles / yr" value={num(r.fleetMiles)} />
          <Result label="Cost per mile" value={usd2(r.perMile)} />
          <Result label="Cost per bus" value={usd(r.perBus)} />
        </div>
        <p className="text-xs text-steel-400">
          Estimates only. Excludes insurance, capital depreciation, facilities,
          and administrative overhead — add those for a fully-loaded figure.
        </p>
      </div>
    </Grid>
  );
}

/* -------- Cost per Rider -------- */
function CostPerRider() {
  const [budget, setBudget] = useState(8200000);
  const [riders, setRiders] = useState(11500);
  const [allotment, setAllotment] = useState(1900000);

  const r = useMemo(() => {
    const net = budget - allotment;
    return {
      gross: budget / riders,
      net: net / riders,
      coverage: (allotment / budget) * 100,
      netTotal: net,
    };
  }, [budget, riders, allotment]);

  return (
    <Grid>
      <div className="panel p-6 space-y-4">
        <Field label="Total annual transportation budget" value={budget} onChange={setBudget} prefix="$" step={10000} />
        <Field label="Students transported (riders)" value={riders} onChange={setRiders} />
        <Field label="State transportation allotment / aid" value={allotment} onChange={setAllotment} prefix="$" step={10000} />
        <p className="text-xs text-steel-400">
          Cost per rider is the metric boards and TEA reviewers ask for first.
          The net figure shows local cost after state aid.
        </p>
      </div>
      <div className="space-y-4">
        <Result label="Gross cost per rider" value={usd2(r.gross)} big accent />
        <div className="grid sm:grid-cols-2 gap-4">
          <Result label="Net (local) cost per rider" value={usd2(r.net)} />
          <Result label="State aid coverage" value={isFinite(r.coverage) ? r.coverage.toFixed(1) + "%" : "—"} />
          <Result label="Net local cost" value={usd(r.netTotal)} />
          <Result label="Riders" value={num(riders)} />
        </div>
      </div>
    </Grid>
  );
}

/* -------- Fleet Replacement -------- */
function FleetReplacement() {
  const [fleet, setFleet] = useState(160);
  const [cycle, setCycle] = useState(12);
  const [cost, setCost] = useState(145000);
  const [budget, setBudget] = useState(1500000);
  const [escalation, setEscalation] = useState(4);

  const r = useMemo(() => {
    const busesPerYear = fleet / cycle;
    const annualNeed = busesPerYear * cost;
    const affordable = budget / cost;
    const gap = annualNeed - budget;
    const effectiveCycle = fleet / affordable;
    const cost5yr = cost * Math.pow(1 + escalation / 100, 5);
    return { busesPerYear, annualNeed, affordable, gap, effectiveCycle, cost5yr };
  }, [fleet, cycle, cost, budget, escalation]);

  return (
    <Grid>
      <div className="panel p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Total fleet size" value={fleet} onChange={setFleet} />
          <Field label="Target replacement cycle" value={cycle} onChange={setCycle} suffix="yrs" />
          <Field label="Cost per new bus" value={cost} onChange={setCost} prefix="$" step={1000} />
          <Field label="Annual replacement budget" value={budget} onChange={setBudget} prefix="$" step={10000} />
          <Field label="Annual price escalation" value={escalation} onChange={setEscalation} suffix="%" step={0.5} />
        </div>
      </div>
      <div className="space-y-4">
        <Result label="Annual funding needed" value={usd(r.annualNeed)} big accent />
        <div className="grid sm:grid-cols-2 gap-4">
          <Result label="Buses to replace / yr" value={r.busesPerYear.toFixed(1)} />
          <Result label="Buses you can afford / yr" value={r.affordable.toFixed(1)} />
          <Result label={r.gap > 0 ? "Annual funding gap" : "Annual surplus"} value={usd(Math.abs(r.gap))} />
          <Result label="Effective cycle at budget" value={isFinite(r.effectiveCycle) ? r.effectiveCycle.toFixed(1) + " yrs" : "—"} />
          <Result label="Bus cost in 5 yrs" value={usd(r.cost5yr)} />
        </div>
        {r.gap > 0 && (
          <p className="text-xs text-signal-amber">
            At this budget your fleet ages faster than your target cycle. Closing
            the gap requires about {usd(r.gap)} more per year.
          </p>
        )}
      </div>
    </Grid>
  );
}
