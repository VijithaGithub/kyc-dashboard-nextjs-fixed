import { NextResponse } from "next/server";

type Range = "today" | "month" | "custom";
type View = "individual" | "nonindividual" | "all";

// Simple mock dataset generator
function getMock(range: Range, view: View) {
  const seed = range === "today" ? 1 : range === "month" ? 2 : 3;
  const mult = view === "individual" ? 1.1 : view === "nonindividual" ? 0.9 : 1;

  const rand = (n: number) => Math.round(n * mult + seed * 7);

  return {
    totals: {
      newKyc: rand(120),
      newKycDelta: 8,
      modifiedKyc: rand(45),
      modifiedKycDelta: -3
    },
    bar: [
      { name: "Yesterday", Individual: rand(70), NonIndividual: rand(50) },
      { name: "Today", Individual: rand(85), NonIndividual: rand(55) }
    ],
    status: {
      initiated: rand(40),
      underProcess: rand(22),
      registered: rand(60),
      validated: rand(48),
      hold: rand(6),
      docsPending: rand(9)
    },
    categories: {
      individual: { RI: 72, NRI: 28 },
      nonIndividual: { RI: 64, NRI: 36 }
    },
    donut: [
      { name: "PAN Solicited", value: rand(120) },
      { name: "Received", value: rand(95) },
      { name: "Consumed", value: rand(88) },
      { name: "Pending", value: rand(15) }
    ],
    panStats: {
      solicitedWithImage: rand(78),
      solicitedWithoutImage: rand(42),
      receivedWithImage: rand(70),
      receivedWithoutImage: rand(30)
    }
  };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const range = (searchParams.get("range") ?? "today") as Range;
  const view = (searchParams.get("view") ?? "all") as View;
  const data = getMock(range, view);
  return NextResponse.json(data);
}
