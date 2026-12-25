import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BedDouble,
  Bus,
  CalendarDays,
  CircleDollarSign,
  Compass,
  RotateCcw,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import {
  calculateBudget,
  defaultBudget,
  type BudgetInputs,
} from "../calculators/travelBudget";
import { money } from "../data/config";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { usePageMeta } from "../hooks/usePageMeta";
import { useTravel } from "../context/TravelContext";
import {
  Button,
  DemoNotice,
  LinkButton,
  PageIntro,
  TravelerSelector,
} from "../components/ui";

export function BudgetChart({
  data,
  total,
}: {
  data: ReturnType<typeof calculateBudget>["breakdown"];
  total: number;
}) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState("");
  return (
    <div className="budget-chart">
      <div
        className="budget-chart-visual"
        role="img"
        aria-label={`Estimated trip cost ${money(total)}. Expense breakdown is provided in the table below.`}
      >
        <ResponsiveContainer width="100%" height={290}>
          <PieChart>
            <Pie
              data={
                total
                  ? data
                  : [{ name: "No expenses", value: 1, fill: "#E8F5F3" }]
              }
              dataKey="value"
              nameKey="name"
              innerRadius={88}
              outerRadius={118}
              paddingAngle={total ? 3 : 0}
              stroke="none"
              isAnimationActive={!reduced}
              onClick={(entry) =>
                setSelected(selected === entry.name ? "" : entry.name || "")
              }
            >
              {(total
                ? data
                : [{ name: "No expenses", value: 1, fill: "#E8F5F3" }]
              ).map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.fill}
                  opacity={!selected || selected === entry.name ? 1 : 0.3}
                />
              ))}
            </Pie>
            {total > 0 && (
              <Tooltip
                formatter={(value) => money(Number(value))}
                contentStyle={{
                  background: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                }}
              />
            )}
          </PieChart>
        </ResponsiveContainer>
        <div className="chart-center">
          <span>Estimated total</span>
          <strong>{money(total)}</strong>
          <small>USD, sample budget</small>
        </div>
      </div>
      <div className="chart-legend">
        {data.map((entry) => (
          <button
            className={selected === entry.name ? "active" : ""}
            key={entry.name}
            onClick={() =>
              setSelected(selected === entry.name ? "" : entry.name || "")
            }
            aria-pressed={selected === entry.name}
          >
            <span style={{ background: entry.fill }} />
            {entry.name}
            <strong>
              {total ? Math.round((entry.value / total) * 100) : 0}%
            </strong>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TravelBudgetCalculator() {
  const [params] = useSearchParams();
  const days = Math.min(
    365,
    Math.max(1, Number(params.get("days")) || defaultBudget.days),
  );
  const [input, setInput] = useLocalStorage<BudgetInputs>("budget", {
    ...defaultBudget,
    days,
  });
  useEffect(() => {
    if (params.has("days")) setInput((current) => ({ ...current, days }));
  }, [days, params, setInput]);
  const { notify } = useTravel();
  const result = calculateBudget(input);
  const presets = [
    {
      id: "curious",
      label: "Curious & light",
      blurb: "Simple stays, local meals",
      values: {
        accommodation: 80,
        food: 25,
        transport: 15,
        activities: 20,
        additional: 100,
      },
    },
    {
      id: "balanced",
      label: "Beautifully balanced",
      blurb: "The Traveluxe default",
      values: {
        accommodation: defaultBudget.accommodation,
        food: defaultBudget.food,
        transport: defaultBudget.transport,
        activities: defaultBudget.activities,
        additional: defaultBudget.additional,
      },
    },
    {
      id: "indulgent",
      label: "Deeply indulgent",
      blurb: "More comfort, more treats",
      values: {
        accommodation: 320,
        food: 90,
        transport: 50,
        activities: 80,
        additional: 500,
      },
    },
  ];
  const activePreset =
    presets.find((preset) =>
      Object.entries(preset.values).every(
        ([key, value]) => input[key as keyof BudgetInputs] === value,
      ),
    )?.id || "custom";
  const update = (key: keyof BudgetInputs, value: number) =>
    setInput({
      ...input,
      [key]: Math.max(
        0,
        Math.min(
          key === "days" ? 365 : 100000,
          Number.isFinite(value) ? value : 0,
        ),
      ),
    });
  const fields = [
    {
      key: "accommodation" as const,
      label: "Accommodation",
      sub: "Per night, shared across your group",
      icon: BedDouble,
    },
    {
      key: "food" as const,
      label: "Food & dining",
      sub: "Per day, per person",
      icon: UtensilsCrossed,
    },
    {
      key: "transport" as const,
      label: "Getting around",
      sub: "Per day, per person",
      icon: Bus,
    },
    {
      key: "activities" as const,
      label: "Experiences & activities",
      sub: "Per day, per person",
      icon: Compass,
    },
    {
      key: "additional" as const,
      label: "A little extra",
      sub: "One-off total for the whole trip",
      icon: Wallet,
    },
  ];
  return (
    <div className="budget-calculator">
      <div className="budget-input-panel">
        <p className="eyebrow">A little clarity goes a long way</p>
        <h2>Make room for what matters.</h2>
        <p>Choose your numbers. We'll bring it all together.</p>
        <div
          className="budget-presets"
          role="group"
          aria-label="Budget style presets"
        >
          {presets.map((preset) => (
            <button
              type="button"
              key={preset.id}
              className={activePreset === preset.id ? "active" : ""}
              aria-pressed={activePreset === preset.id}
              onClick={() => {
                setInput({ ...input, ...preset.values });
                notify(
                  `${preset.label} budget applied. This is a sample estimate.`,
                );
              }}
            >
              <strong>{preset.label}</strong>
              <span>{preset.blurb}</span>
            </button>
          ))}
        </div>
        <div className="budget-travel-details">
          <TravelerSelector
            value={input.travelers}
            onChange={(v) => update("travelers", v)}
          />
          <label className="field">
            <span>
              <CalendarDays size={15} />
              Days away
            </span>
            <input
              type="number"
              min={1}
              max={365}
              value={input.days}
              onChange={(e) =>
                update("days", Math.max(1, Number(e.target.value)))
              }
            />
          </label>
        </div>
        <div className="budget-inputs">
          {fields.map((f) => (
            <label className="budget-input-row" key={f.key}>
              <f.icon size={22} strokeWidth={1.4} />
              <span>
                <strong>{f.label}</strong>
                <small>{f.sub}</small>
              </span>
              <div className="currency-input">
                <span>$</span>
                <input
                  type="number"
                  aria-label={`${f.label}, ${f.sub}`}
                  value={input[f.key]}
                  min={0}
                  max={100000}
                  step={5}
                  onChange={(e) => update(f.key, Number(e.target.value))}
                />
              </div>
            </label>
          ))}
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setInput(defaultBudget);
            notify("A fresh start for your travel budget.");
          }}
        >
          <RotateCcw size={16} />
          Reset Calculator
        </Button>
        <DemoNotice compact>
          Planning estimates in USD only. No live prices, taxes, exchange rates,
          or flight prices are included. Add flights and insurance to additional
          expenses.
        </DemoNotice>
      </div>
      <div className="budget-results">
        <div className="budget-total-summary">
          <CircleDollarSign size={25} strokeWidth={1.4} />
          <span>Your estimated adventure</span>
          <strong>{money(result.total)}</strong>
          <p>
            {input.days} days / {result.nights} nights / {input.travelers}{" "}
            {input.travelers === 1 ? "traveler" : "travelers"}
          </p>
        </div>
        <div className="budget-mini-summary">
          <div>
            <span>Per person</span>
            <strong>{money(result.perPerson)}</strong>
          </div>
          <div>
            <span>Per day, all travelers</span>
            <strong>{money(result.perDay)}</strong>
          </div>
        </div>
        <BudgetChart data={result.breakdown} total={result.total} />
        <div className="expense-table">
          <h3>Every little detail.</h3>
          <table>
            <caption className="sr-only">
              Estimated travel expenses in US dollars
            </caption>
            <thead>
              <tr>
                <th scope="col">Expense</th>
                <th scope="col">Sample total</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.map((e) => (
                <tr key={e.name}>
                  <td>
                    <span
                      className="expense-dot"
                      style={{ background: e.fill }}
                    />
                    {e.name}
                    <small>{e.detail}</small>
                  </td>
                  <td>{money(e.value)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Estimated trip total</th>
                <td>{money(result.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <LinkButton to="/planner">
          Bring Your Journey to Life
          <ArrowRight size={17} />
        </LinkButton>
      </div>
    </div>
  );
}
export default function Budget() {
  usePageMeta("Travel Budget Calculator");
  return (
    <>
      <PageIntro
        eyebrow="Dream beautifully. Plan thoughtfully."
        title="More adventure. Less guesswork."
        description="A simple, thoughtful way to see what your next journey could cost. Your budget, beautifully in perspective."
      />
      <section className="section">
        <div className="container">
          <TravelBudgetCalculator />
        </div>
      </section>
    </>
  );
}
