import { useState } from "react";

const rawData = [
  { date: "2/26/2026", spyClose: 689.30, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 689.89, diff: 0.59 },
    { rank: 2, name: "$Infamouscorona", guess: 690.12, diff: 0.82 },
    { rank: 3, name: "Gyngerrr", guess: 691.34, diff: 2.04 },
    { rank: 4, name: "Dayshawn0601", guess: 691.67, diff: 2.37 },
    { rank: 5, name: "Peter DINKlage", guess: 686.69, diff: -2.61 },
  ]},
  { date: "2/25/2026", spyClose: 693.15, results: [
    { rank: 1, name: "AQA (eternal bear)", guess: 692.69, diff: -0.46 },
    { rank: 2, name: "$Infamouscorona", guess: 694.04, diff: 0.89 },
    { rank: 3, name: "HudsonHornet", guess: 692.00, diff: -1.15 },
    { rank: 4, name: "JL421", guess: 694.55, diff: 1.40 },
    { rank: 5, name: "UW Grand Mariner", guess: 690.69, diff: -2.46 },
  ]},
  { date: "2/24/2026", spyClose: 687.35, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 686.67, diff: -0.68 },
    { rank: 2, name: "Baji", guess: 688.67, diff: 1.32 },
    { rank: 3, name: "HudsonHornet", guess: 688.88, diff: 1.53 },
    { rank: 4, name: "$Infamouscorona", guess: 689.45, diff: 2.10 },
    { rank: 5, name: "JL421", guess: 684.22, diff: -3.13 },
  ]},
  { date: "2/23/2026", spyClose: 682.39, results: [
    { rank: 1, name: "HudsonHornet", guess: 681.00, diff: -1.39 },
    { rank: 2, name: "LongJohn.Silver", guess: 686.67, diff: 4.28 },
    { rank: 3, name: "UW Grand Mariner", guess: 686.86, diff: 4.47 },
    { rank: 4, name: "Dayshawn0601", guess: 677.67, diff: -4.72 },
    { rank: 5, name: "AQA (eternal bear)", guess: 687.69, diff: 5.30 },
  ]},
  { date: "2/20/2026", spyClose: 689.43, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 690.00, diff: 0.57 },
    { rank: 2, name: "AQA (eternal bear)", guess: 685.69, diff: -3.74 },
    { rank: 3, name: "Dayshawn0601", guess: 693.67, diff: 4.24 },
    { rank: 4, name: "JL421", guess: 684.33, diff: -5.10 },
    { rank: 5, name: "UW Grand Mariner", guess: 682.86, diff: -6.57 },
  ]},
  { date: "2/19/2026", spyClose: 684.48, results: [
    { rank: 1, name: "$Infamouscorona", guess: 685.34, diff: 0.86 },
    { rank: 2, name: "JL421", guess: 685.77, diff: 1.29 },
    { rank: 3, name: "UW Grand Mariner", guess: 686.86, diff: 2.38 },
    { rank: 4, name: "HudsonHornet", guess: 679.88, diff: -4.60 },
    { rank: 5, name: "Peter DINKlage", guess: 679.69, diff: -4.79 },
  ]},
  { date: "2/18/2026", spyClose: 686.29, results: [
    { rank: 1, name: "laguna1126", guess: 686.42, diff: 0.13 },
    { rank: 2, name: "JL421", guess: 686.11, diff: -0.18 },
    { rank: 3, name: "AQA (eternal bear)", guess: 686.60, diff: 0.31 },
    { rank: 4, name: "|BIG| bRO", guess: 688.25, diff: 1.96 },
    { rank: 5, name: "HudsonHornet", guess: 688.88, diff: 2.59 },
  ]},
  { date: "2/17/2026", spyClose: 682.85, results: [
    { rank: 1, name: "laguna1126", guess: 683.23, diff: 0.38 },
    { rank: 2, name: "Peter DINKlage", guess: 683.69, diff: 0.84 },
    { rank: 3, name: "AQA (eternal bear)", guess: 683.69, diff: 0.84 },
    { rank: 4, name: "Dayshawn0601", guess: 684.67, diff: 1.82 },
    { rank: 5, name: "LongJohn.Silver", guess: 686.67, diff: 3.82 },
  ]},
  { date: "2/13/2026", spyClose: 681.75, results: [
    { rank: 1, name: "JL421", guess: 680.43, diff: -1.32 },
    { rank: 2, name: "|BIG| bRO", guess: 683.67, diff: 1.92 },
    { rank: 3, name: "AQA (eternal bear)", guess: 684.69, diff: 2.94 },
    { rank: 4, name: "HudsonHornet", guess: 677.96, diff: -3.79 },
    { rank: 5, name: "LongJohn.Silver", guess: 686.67, diff: 4.92 },
  ]},
  { date: "2/12/2026", spyClose: 681.27, results: [
    { rank: 1, name: "HudsonHornet", guess: 688.88, diff: 7.61 },
    { rank: 2, name: "Peter DINKlage", guess: 689.69, diff: 8.42 },
    { rank: 3, name: "|BIG| bRO", guess: 693.67, diff: 12.40 },
    { rank: 4, name: "UW Grand Mariner", guess: 694.20, diff: 12.93 },
    { rank: 5, name: "Dayshawn0601", guess: 668.00, diff: -13.27 },
  ]},
  { date: "2/11/2026", spyClose: 691.96, results: [
    { rank: 1, name: "$Infamouscorona", guess: 692.00, diff: 0.04 },
    { rank: 2, name: "|BIG| bRO", guess: 693.70, diff: 1.74 },
    { rank: 3, name: "HudsonHornet", guess: 689.69, diff: -2.27 },
    { rank: 4, name: "Baji", guess: 694.60, diff: 2.64 },
    { rank: 5, name: "UW Grand Mariner", guess: 696.69, diff: 4.73 },
  ]},
  { date: "2/10/2026", spyClose: 692.12, results: [
    { rank: 1, name: "UW Grand Mariner", guess: 694.20, diff: 2.08 },
    { rank: 2, name: "MojoReisen", guess: 690.00, diff: -2.12 },
    { rank: 3, name: "JL421", guess: 695.67, diff: 3.55 },
    { rank: 4, name: "$Infamouscorona", guess: 696.12, diff: 4.00 },
    { rank: 5, name: "Dayshawn0601", guess: 696.69, diff: 4.57 },
  ]},
  { date: "2/9/2026", spyClose: 693.95, results: [
    { rank: 1, name: "laguna1126", guess: 693.14, diff: -0.81 },
    { rank: 2, name: "AQA (eternal bear)", guess: 692.69, diff: -1.26 },
    { rank: 3, name: "Dayshawn0601", guess: 695.57, diff: 1.62 },
    { rank: 4, name: "JL421", guess: 691.13, diff: -2.82 },
    { rank: 5, name: "LongJohn.Silver", guess: 690.90, diff: -3.05 },
  ]},
  { date: "2/6/2026", spyClose: 690.62, results: [
    { rank: 1, name: "Baji", guess: 692.00, diff: 1.38 },
    { rank: 2, name: "preschang", guess: 688.95, diff: -1.67 },
    { rank: 3, name: "MojoReisen", guess: 695.00, diff: 4.38 },
    { rank: 4, name: "HudsonHornet", guess: 686.00, diff: -4.62 },
    { rank: 5, name: "AQA (eternal bear)", guess: 684.69, diff: -5.93 },
  ]},
  { date: "2/5/2026", spyClose: 677.62, results: [
    { rank: 1, name: "Dayshawn0601", guess: 679.00, diff: 1.38 },
    { rank: 2, name: "JL421", guess: 679.82, diff: 2.20 },
    { rank: 3, name: "UW Grand Mariner", guess: 680.86, diff: 3.24 },
    { rank: 4, name: "MojoReisen", guess: 682.30, diff: 4.68 },
    { rank: 5, name: "AQA (eternal bear)", guess: 683.69, diff: 6.07 },
  ]},
  { date: "2/4/2026", spyClose: 686.19, results: [
    { rank: 1, name: "MojoReisen", guess: 686.25, diff: 0.06 },
    { rank: 2, name: "HudsonHornet", guess: 688.88, diff: 2.69 },
    { rank: 3, name: "JL421", guess: 690.13, diff: 3.94 },
    { rank: 4, name: "UW Grand Mariner", guess: 690.69, diff: 4.50 },
    { rank: 5, name: "laguna1126", guess: 692.23, diff: 6.04 },
  ]},
  { date: "2/3/2026", spyClose: 689.53, results: [
    { rank: 1, name: "HudsonHornet", guess: 691.11, diff: 1.58 },
    { rank: 2, name: "MojoReisen", guess: 695.00, diff: 5.47 },
    { rank: 3, name: "LongJohn.Silver", guess: 696.67, diff: 7.14 },
    { rank: 4, name: "UW Grand Mariner", guess: 696.96, diff: 7.43 },
    { rank: 5, name: "JL421", guess: 699.03, diff: 9.50 },
  ]},
  { date: "2/2/2026", spyClose: 695.41, results: [
    { rank: 1, name: "MojoReisen", guess: 691.70, diff: -3.71 },
    { rank: 2, name: "AQA (eternal bear)", guess: 691.69, diff: -3.72 },
    { rank: 3, name: "Dayshawn0601", guess: 691.67, diff: -3.74 },
    { rank: 4, name: "LongJohn.Silver", guess: 691.67, diff: -3.74 },
    { rank: 5, name: "Dan", guess: 700.00, diff: 4.59 },
  ]},
  { date: "1/30/2026", spyClose: 691.97, results: [
    { rank: 1, name: "UW Grand Mariner", guess: 691.69, diff: -0.28 },
    { rank: 2, name: "HudsonHornet", guess: 689.99, diff: -1.98 },
    { rank: 3, name: "laguna1126", guess: 694.33, diff: 2.36 },
    { rank: 4, name: "JL421", guess: 689.53, diff: -2.44 },
    { rank: 5, name: "$Infamouscorona", guess: 688.87, diff: -3.10 },
  ]},
  { date: "1/29/2026", spyClose: 694.04, results: [
    { rank: 1, name: "AQA (eternal bear)", guess: 692.69, diff: -1.35 },
    { rank: 2, name: "HudsonHornet", guess: 695.55, diff: 1.51 },
    { rank: 3, name: "UW Grand Mariner", guess: 696.96, diff: 2.92 },
    { rank: 4, name: "Peter DINKlage", guess: 690.69, diff: -3.35 },
    { rank: 5, name: "MojoReisen", guess: 690.00, diff: -4.04 },
  ]},
  { date: "1/28/2026", spyClose: 695.42, results: [
    { rank: 1, name: "UW Grand Mariner", guess: 696.96, diff: 1.54 },
    { rank: 2, name: "Matt1323", guess: 697.85, diff: 2.43 },
    { rank: 3, name: "AQA (eternal bear)", guess: 698.69, diff: 3.27 },
    { rank: 4, name: "JL421", guess: 698.77, diff: 3.35 },
    { rank: 5, name: "LongJohn.Silver", guess: 699.69, diff: 4.27 },
  ]},
  { date: "1/27/2026", spyClose: 695.49, results: [
    { rank: 1, name: "UW Grand Mariner", guess: 694.69, diff: -0.80 },
    { rank: 2, name: "Dayshawn0601", guess: 696.67, diff: 1.18 },
    { rank: 3, name: "JL421", guess: 697.33, diff: 1.84 },
    { rank: 4, name: "LongJohn.Silver", guess: 693.33, diff: -2.16 },
    { rank: 5, name: "MojoReisen", guess: 693.00, diff: -2.49 },
  ]},
  { date: "1/26/2026", spyClose: 692.73, results: [
    { rank: 1, name: "88888🐯", guess: 691.29, diff: -1.44 },
    { rank: 2, name: "laguna1126", guess: 691.23, diff: -1.50 },
    { rank: 3, name: "LongJohn.Silver", guess: 691.23, diff: -1.50 },
    { rank: 4, name: "JL421", guess: 691.07, diff: -1.66 },
    { rank: 5, name: "AQA (eternal bear)", guess: 690.69, diff: -2.04 },
  ]},
  { date: "1/23/2026", spyClose: 689.23, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 689.99, diff: 0.76 },
    { rank: 2, name: "UW Grand Mariner", guess: 687.86, diff: -1.37 },
    { rank: 3, name: "HudsonHornet", guess: 687.77, diff: -1.46 },
    { rank: 4, name: "laguna1126", guess: 691.13, diff: 1.90 },
    { rank: 5, name: "JL421", guess: 691.44, diff: 2.21 },
  ]},
  { date: "1/22/2026", spyClose: 688.98, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 687.67, diff: -1.31 },
    { rank: 2, name: "AQA (eternal bear)", guess: 690.69, diff: 1.71 },
    { rank: 3, name: "UW Grand Mariner", guess: 690.69, diff: 1.71 },
    { rank: 4, name: "playgamema", guess: 690.69, diff: 1.71 },
    { rank: 5, name: "HudsonHornet", guess: 691.00, diff: 2.02 },
  ]},
  { date: "1/21/2026", spyClose: 685.40, results: [
    { rank: 1, name: "JL421", guess: 682.36, diff: -3.04 },
    { rank: 2, name: "MojoReisen", guess: 682.10, diff: -3.30 },
    { rank: 3, name: "$Infamouscorona", guess: 682.01, diff: -3.39 },
    { rank: 4, name: "Dayshawn0601", guess: 689.00, diff: 3.60 },
    { rank: 5, name: "laguna1126", guess: 681.67, diff: -3.73 },
  ]},
  { date: "1/20/2026", spyClose: 677.58, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 677.67, diff: 0.09 },
    { rank: 2, name: "JL421", guess: 677.11, diff: -0.47 },
    { rank: 3, name: "$Infamouscorona", guess: 675.57, diff: -2.01 },
    { rank: 4, name: "AQA (eternal bear)", guess: 674.69, diff: -2.89 },
    { rank: 5, name: "Peter DINKlage", guess: 680.69, diff: 3.11 },
  ]},
  { date: "1/16/2026", spyClose: 691.66, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 692.34, diff: 0.68 },
    { rank: 2, name: "Peter DINKlage", guess: 690.69, diff: -0.97 },
    { rank: 3, name: "$MO -> 420", guess: 690.42, diff: -1.24 },
    { rank: 4, name: "MojoReisen", guess: 690.24, diff: -1.42 },
    { rank: 5, name: "UW Grand Mariner", guess: 693.69, diff: 2.03 },
  ]},
  { date: "1/15/2026", spyClose: 692.24, results: [
    { rank: 1, name: "$MO -> 420", guess: 690.42, diff: -1.82 },
    { rank: 2, name: "UW Grand Mariner", guess: 694.69, diff: 2.45 },
    { rank: 3, name: "AQA (eternal bear)", guess: 689.69, diff: -2.55 },
    { rank: 4, name: "HudsonHornet", guess: 695.00, diff: 2.76 },
    { rank: 5, name: "JL421", guess: 696.22, diff: 3.98 },
  ]},
  { date: "1/14/2026", spyClose: 690.36, results: [
    { rank: 1, name: "Peter DINKlage", guess: 689.69, diff: -0.67 },
    { rank: 2, name: "MojoReisen", guess: 689.22, diff: -1.14 },
    { rank: 3, name: "UW Grand Mariner", guess: 691.69, diff: 1.33 },
    { rank: 4, name: "HudsonHornet", guess: 688.00, diff: -2.36 },
    { rank: 5, name: "Dayshawn0601", guess: 688.00, diff: -2.36 },
  ]},
  { date: "1/13/2026", spyClose: 693.77, results: [
    { rank: 1, name: "MojoReisen", guess: 694.13, diff: 0.36 },
    { rank: 2, name: "AQA (eternal bear)", guess: 692.69, diff: -1.08 },
    { rank: 3, name: "JurassicZombie", guess: 696.12, diff: 2.35 },
    { rank: 4, name: "HudsonHornet", guess: 696.69, diff: 2.92 },
    { rank: 5, name: "UW Grand Mariner", guess: 696.69, diff: 2.92 },
  ]},
  { date: "1/12/2026", spyClose: 695.16, results: [
    { rank: 1, name: "AQA (eternal bear)", guess: 693.69, diff: -1.47 },
    { rank: 2, name: "JurassicZombie", guess: 692.78, diff: -2.38 },
    { rank: 3, name: "Dayshawn0601", guess: 692.00, diff: -3.16 },
    { rank: 4, name: "JL421", guess: 691.27, diff: -3.89 },
    { rank: 5, name: "LongJohn.Silver", guess: 691.11, diff: -4.05 },
  ]},
  { date: "1/9/2026", spyClose: 694.07, results: [
    { rank: 1, name: "JurassicZombie", guess: 695.12, diff: 1.05 },
    { rank: 2, name: "JL421", guess: 692.36, diff: -1.71 },
    { rank: 3, name: "keyshawn0601", guess: 696.02, diff: 1.95 },
    { rank: 4, name: "MojoReisen", guess: 691.54, diff: -2.53 },
    { rank: 5, name: "laguna1126", guess: 691.30, diff: -2.77 },
  ]},
  { date: "1/8/2026", spyClose: 689.51, results: [
    { rank: 1, name: "Peter DINKlage", guess: 689.69, diff: 0.18 },
    { rank: 2, name: "UW Grand Mariner", guess: 688.86, diff: -0.65 },
    { rank: 3, name: "laguna1126", guess: 690.23, diff: 0.72 },
    { rank: 4, name: "JL421", guess: 690.53, diff: 1.02 },
    { rank: 5, name: "HudsonHornet", guess: 688.00, diff: -1.51 },
  ]},
  { date: "1/7/2026", spyClose: 689.58, results: [
    { rank: 1, name: "laguna1126", guess: 689.78, diff: 0.20 },
    { rank: 2, name: "|BIG| bRO", guess: 692.53, diff: 2.95 },
    { rank: 3, name: "UW Grand Mariner", guess: 692.69, diff: 3.11 },
    { rank: 4, name: "LongJohn.Silver", guess: 693.21, diff: 3.63 },
    { rank: 5, name: "Peter DINKlage", guess: 685.69, diff: -3.89 },
  ]},
  { date: "1/6/2026", spyClose: 691.81, results: [
    { rank: 1, name: "playgamema", guess: 690.69, diff: -1.12 },
    { rank: 2, name: "laguna1126", guess: 690.00, diff: -1.81 },
    { rank: 3, name: "Dayshawn0601", guess: 688.60, diff: -3.21 },
    { rank: 4, name: "JL421", guess: 688.33, diff: -3.48 },
    { rank: 5, name: "UW Grand Mariner", guess: 687.86, diff: -3.95 },
  ]},
  { date: "1/5/2026", spyClose: 687.72, results: [
    { rank: 1, name: "laguna1126", guess: 687.76, diff: 0.04 },
    { rank: 2, name: "JL421", guess: 688.22, diff: 0.50 },
    { rank: 3, name: "Dayshawn0601", guess: 687.00, diff: -0.72 },
    { rank: 4, name: "UW Grand Mariner", guess: 686.86, diff: -0.86 },
    { rank: 5, name: "LongJohn.Silver", guess: 686.67, diff: -1.05 },
  ]},
  { date: "1/2/2026", spyClose: 683.17, results: [
    { rank: 1, name: "LongJohn.Silver", guess: 685.55, diff: 2.38 },
    { rank: 2, name: "Peter DINKlage", guess: 685.69, diff: 2.52 },
    { rank: 3, name: "UW Grand Mariner", guess: 686.86, diff: 3.69 },
    { rank: 4, name: "JL421", guess: 687.11, diff: 3.94 },
    { rank: 5, name: "laguna1126", guess: 687.50, diff: 4.33 },
  ]},
  { date: "12/31/2025", spyClose: 681.92, results: [
    { rank: 1, name: "HudsonHornet", guess: 681.11, diff: -0.81 },
    { rank: 2, name: "|BIG| bRO", guess: 683.07, diff: 1.15 },
    { rank: 3, name: "laguna1126", guess: 683.30, diff: 1.38 },
    { rank: 4, name: "AQA (eternal bear)", guess: 684.69, diff: 2.77 },
    { rank: 5, name: "LongJohn.Silver", guess: 685.55, diff: 3.63 },
  ]},
  { date: "12/30/2025", spyClose: 687.01, results: [
    { rank: 1, name: "UW Grand Mariner", guess: 687.86, diff: 0.85 },
    { rank: 2, name: "$Infamouscorona", guess: 688.23, diff: 1.22 },
    { rank: 3, name: "laguna1126", guess: 688.34, diff: 1.33 },
    { rank: 4, name: "|BIG| bRO", guess: 688.43, diff: 1.42 },
    { rank: 5, name: "LongJohn.Silver", guess: 685.55, diff: -1.46 },
  ]},
];

const POINTS = { 1: 5, 2: 4, 3: 3, 4: 2, 5: 1 };
const MEDALS = ["🥇", "🥈", "🥉"];

function buildLeaderboard() {
  const players = {};
  rawData.forEach(({ date, spyClose, results }) => {
    results.forEach(({ rank, name, guess, diff }) => {
      if (!players[name]) {
        players[name] = {
          name, points: 0, wins: 0, top3: 0, appearances: 0,
          breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          bestGuess: null,
        };
      }
      players[name].points += POINTS[rank];
      players[name].appearances++;
      players[name].breakdown[rank]++;
      if (rank === 1) players[name].wins++;
      if (rank <= 3) players[name].top3++;
      const absDiff = Math.abs(diff);
      if (!players[name].bestGuess || absDiff < Math.abs(players[name].bestGuess.diff)) {
        players[name].bestGuess = { date, spyClose, guess, diff };
      }
    });
  });
  return Object.values(players).sort((a, b) => b.points - a.points);
}

const leaderboard = buildLeaderboard();

function diffColor(absDiff) {
  if (absDiff < 0.2) return "#4ade80";
  if (absDiff < 0.5) return "#86efac";
  if (absDiff < 1.5) return "#fbbf24";
  return "#f87171";
}

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif", background: "#0a0a0f", minHeight: "100vh", color: "#e8e8e0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Barlow+Condensed:wght@700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .row-hover { transition: background 0.12s, transform 0.12s; cursor: pointer; }
        .row-hover:hover { background: rgba(251,191,36,0.07) !important; transform: translateX(3px); }
        .slide-in { animation: slideIn 0.28s ease forwards; opacity: 0; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        .rank-bar { background: rgba(255,200,50,0.1); border-radius: 3px; height: 4px; width: 100%; max-width: 100px; margin-top: 5px; }
        .rank-fill { background: linear-gradient(90deg, #fbbf24, #f59e0b); border-radius: 3px; height: 4px; transition: width 0.8s cubic-bezier(.4,0,.2,1); }
        .condensed { font-family: 'Barlow Condensed', sans-serif; }
      `}</style>

      {/* ── Header ── */}
      <div style={{ borderBottom: "1px solid #1e1e2e", padding: "28px 24px 22px", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #fbbf24, #f59e0b, #fbbf24)" }} />
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          {/* Title block */}
          <div style={{ marginBottom: 18 }}>
            <div className="condensed" style={{ fontSize: 13, letterSpacing: 4, color: "#6b6b80", textTransform: "uppercase", marginBottom: 4 }}>Unusual Whales</div>
            <div className="condensed" style={{ fontSize: 52, letterSpacing: 2, color: "#fbbf24", lineHeight: 1 }}>SPY SNIPER</div>
            <div className="condensed" style={{ fontSize: 24, letterSpacing: 5, color: "#3a3a50", marginTop: 2 }}>LEADERBOARD</div>
          </div>

          {/* Points legend */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#6b6b80" }}>Daily finish points:</span>
            {[["1st Place", 5, "#fbbf24", "rgba(251,191,36,0.12)"],
              ["2nd Place", 4, "#c8c8dc", "rgba(200,200,220,0.08)"],
              ["3rd Place", 3, "#c97b2a", "rgba(201,123,42,0.1)"],
              ["4th Place", 2, "#555570", "rgba(85,85,112,0.08)"],
              ["5th Place", 1, "#3a3a50", "rgba(58,58,80,0.08)"]].map(([label, pts, color, bg]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, background: bg, border: `1px solid ${color}40`, borderRadius: 6, padding: "5px 11px" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color }}>{label}</span>
                <span style={{ fontSize: 12, color: "#6b6b80", fontWeight: 500 }}>= {pts} pts</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12, fontSize: 13, color: "#44445a", fontWeight: 500 }}>
            {rawData.length} trading days · click any row for full breakdown
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 24px 48px" }}>

        {/* ── Podium ── */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28, alignItems: "flex-end" }}>
          {leaderboard.slice(0, 3).map((p, i) => (
            <div
              key={p.name}
              className="row-hover"
              onClick={() => setSelected(selected?.name === p.name ? null : p)}
              style={{
                flex: i === 0 ? 1.4 : 1,
                background: i === 0 ? "rgba(251,191,36,0.07)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${i === 0 ? "#fbbf24" : "#252535"}`,
                borderRadius: 10,
                padding: i === 0 ? "26px 18px 20px" : "18px 14px 16px",
                textAlign: "center",
                marginBottom: i === 0 ? 0 : i === 1 ? 10 : 20,
              }}
            >
              <div style={{ fontSize: i === 0 ? 36 : 28, marginBottom: 8 }}>{MEDALS[i]}</div>
              <div style={{ fontSize: i === 0 ? 16 : 14, fontWeight: 700, color: i === 0 ? "#fbbf24" : "#c0c0d0", marginBottom: 6, lineHeight: 1.3, wordBreak: "break-word" }}>{p.name}</div>
              <div className="condensed" style={{ fontSize: i === 0 ? 48 : 36, color: "#fbbf24", letterSpacing: 1, lineHeight: 1 }}>{p.points}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#44445a", letterSpacing: 1, textTransform: "uppercase", marginTop: 2 }}>pts</div>
              <div style={{ fontSize: 13, color: "#6b6b80", marginTop: 8, fontWeight: 500 }}>{p.wins} wins · {p.top3} top-3</div>
              {p.bestGuess && (
                <div style={{ marginTop: 10, fontSize: 12, color: "#44445a", background: "rgba(0,0,0,0.3)", borderRadius: 6, padding: "6px 10px", lineHeight: 1.5 }}>
                  <span style={{ color: "#6b6b80" }}>Best guess: </span>
                  <span style={{ color: "#fbbf24", fontWeight: 700 }}>{p.bestGuess.guess.toFixed(2)}</span>
                  <span style={{ color: "#44445a" }}> vs {p.bestGuess.spyClose.toFixed(2)} </span>
                  <span style={{ color: diffColor(Math.abs(p.bestGuess.diff)), fontWeight: 700 }}>
                    ({p.bestGuess.diff > 0 ? "+" : ""}{p.bestGuess.diff.toFixed(2)})
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Full table ── */}
        <div style={{ border: "1px solid #1e1e2e", borderRadius: 10, overflow: "hidden" }}>
          {/* Col headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "46px 1fr 68px 52px 56px 56px 150px",
            gap: 8, padding: "10px 16px",
            background: "#0d0d1a",
            fontSize: 11, fontWeight: 700, color: "#44445a",
            borderBottom: "1px solid #1e1e2e",
            textTransform: "uppercase", letterSpacing: 0.8,
          }}>
            <span>#</span>
            <span>Player</span>
            <span style={{ textAlign: "right" }}>Points</span>
            <span style={{ textAlign: "center" }}>Wins</span>
            <span style={{ textAlign: "center" }}>Top 3</span>
            <span style={{ textAlign: "center" }}>Days</span>
            <span style={{ textAlign: "center" }}>Best Guess</span>
          </div>

          {leaderboard.map((p, i) => {
            const isTop3 = i < 3;
            const isSelected = selected?.name === p.name;
            const maxPts = leaderboard[0].points;
            const bg = p.bestGuess ? diffColor(Math.abs(p.bestGuess.diff)) : "#6b6b80";

            return (
              <div key={p.name}>
                <div
                  className="row-hover"
                  onClick={() => setSelected(isSelected ? null : p)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "46px 1fr 68px 52px 56px 56px 150px",
                    gap: 8, padding: "13px 16px",
                    background: isSelected ? "rgba(251,191,36,0.05)" : i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
                    borderBottom: "1px solid #15151f",
                    alignItems: "center",
                  }}
                >
                  {/* Rank */}
                  <div style={{ fontSize: isTop3 ? 20 : 13, color: isTop3 ? "#fbbf24" : "#44445a", fontWeight: 700, textAlign: "center" }}>
                    {isTop3 ? MEDALS[i] : i + 1}
                  </div>

                  {/* Name + bar */}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: isTop3 ? 700 : 500, color: isTop3 ? "#e8e8e0" : "#9090a8", lineHeight: 1.3 }}>{p.name}</div>
                    <div className="rank-bar">
                      <div className="rank-fill" style={{ width: `${(p.points / maxPts) * 100}%` }} />
                    </div>
                  </div>

                  {/* Points */}
                  <div className="condensed" style={{ fontSize: 22, fontWeight: 800, color: "#fbbf24", textAlign: "right", letterSpacing: 0.5 }}>{p.points}</div>

                  {/* Wins */}
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#6b6b80", textAlign: "center" }}>{p.wins}</div>

                  {/* Top 3 */}
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#6b6b80", textAlign: "center" }}>{p.top3}</div>

                  {/* Days */}
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#6b6b80", textAlign: "center" }}>{p.appearances}</div>

                  {/* Best guess */}
                  <div style={{ textAlign: "center" }}>
                    {p.bestGuess ? (
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: bg }}>
                          {p.bestGuess.diff > 0 ? "+" : ""}{p.bestGuess.diff.toFixed(2)}
                        </div>
                        <div style={{ fontSize: 11, color: "#44445a", marginTop: 2 }}>
                          {p.bestGuess.guess.toFixed(2)} / {p.bestGuess.spyClose.toFixed(2)}
                        </div>
                        <div style={{ fontSize: 10, color: "#33334a", marginTop: 1 }}>{p.bestGuess.date}</div>
                      </div>
                    ) : "—"}
                  </div>
                </div>

                {/* ── Expanded panel ── */}
                {isSelected && (
                  <div className="slide-in" style={{ background: "#0c0c18", padding: "20px 20px", borderBottom: "1px solid #252535" }}>
                    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>

                      {/* Finish breakdown */}
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#44445a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Finish Breakdown</div>
                        <div style={{ display: "flex", gap: 8 }}>
                          {[1, 2, 3, 4, 5].map(r => (
                            <div key={r} style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px 14px", border: "1px solid #1e1e2e", minWidth: 56 }}>
                              <div style={{ fontSize: 20 }}>{["🥇", "🥈", "🥉", "4️⃣", "5️⃣"][r - 1]}</div>
                              <div className="condensed" style={{ fontSize: 24, fontWeight: 800, color: "#fbbf24", marginTop: 4 }}>{p.breakdown[r]}</div>
                              <div style={{ fontSize: 11, color: "#44445a", marginTop: 2, fontWeight: 500 }}>{POINTS[r]} pts ea</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div style={{ flex: 1, minWidth: 180 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#44445a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Stats</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                          {[
                            ["Total Points", p.points],
                            ["Win Rate", `${((p.wins / p.appearances) * 100).toFixed(1)}%`],
                            ["Top-3 Rate", `${((p.top3 / p.appearances) * 100).toFixed(1)}%`],
                            ["Days Participated", p.appearances],
                          ].map(([label, val]) => (
                            <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 16, borderBottom: "1px solid #15151f", paddingBottom: 7 }}>
                              <span style={{ fontSize: 13, color: "#6b6b80", fontWeight: 500 }}>{label}</span>
                              <span style={{ fontSize: 14, color: "#e8e8e0", fontWeight: 700 }}>{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Best guess detail */}
                      {p.bestGuess && (
                        <div style={{ minWidth: 210 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: "#44445a", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>All-Time Best Guess</div>
                          <div style={{ background: "rgba(251,191,36,0.05)", border: "1px solid rgba(251,191,36,0.18)", borderRadius: 8, padding: "14px 16px" }}>
                            <div style={{ fontSize: 13, color: "#6b6b80", marginBottom: 5 }}>Date: <span style={{ color: "#a0a0b8", fontWeight: 600 }}>{p.bestGuess.date}</span></div>
                            <div style={{ fontSize: 13, color: "#6b6b80", marginBottom: 5 }}>SPY Closed: <span style={{ color: "#a0a0b8", fontWeight: 600 }}>${p.bestGuess.spyClose.toFixed(2)}</span></div>
                            <div style={{ fontSize: 13, color: "#6b6b80", marginBottom: 8 }}>Their Guess: <span style={{ color: "#fbbf24", fontWeight: 700 }}>${p.bestGuess.guess.toFixed(2)}</span></div>
                            <div className="condensed" style={{ fontSize: 22, fontWeight: 800, color: diffColor(Math.abs(p.bestGuess.diff)), letterSpacing: 0.5 }}>
                              {p.bestGuess.diff > 0 ? "+" : ""}{p.bestGuess.diff.toFixed(2)} off
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
