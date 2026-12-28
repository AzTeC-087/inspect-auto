// Repertoire: White = London System, Black = Caro-Kann (vs 1.e4) + Slav set-up (vs everything else).
// Comments in {braces} attach to the move before them.
window.REPERTOIRE = {
  white: {
    name: "Accelerated London",
    summary: "Accelerated London: 1.d4 and 2.Bf4 straight away, then e3, Nf3, c3, Nbd2, Bd3. One set-up against almost anything Black plays, so you spend your time on plans, not memory.",
    plans: [
      "Get the dark-squared bishop to f4 before playing e3, so it isn't locked in.",
      "Build the pyramid: pawns d4, e3, c3; pieces Nf3, Nbd2, Bd3, then castle short.",
      "If Black plays ...Bd6 to swap bishops, answer Bg3: if they take, hxg3 opens your h-file.",
      "With Black castled short and your bishop on d3, Ne5 followed by Qf3 or f4 builds a kingside attack.",
      "When Black hits b2 with ...Qb6, answer Qb3 or Qc1: don't drop the pawn."
    ],
    lines: [
      {"id":"w16","name":"...Nc6 and ...Bg4 pin","freq":true,"moves":"1.d4 d5 2.Bf4 Nc6 3.e3 Nf6 4.Nf3 Bg4 5.Nbd2 e6 6.h3 Bh5 7.Bb5"},
      {"id":"w18","name":"1...e5 gambit with ...Nc6","freq":true,"moves":"1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Nc3 Nxe5 5.Nd5 Nxf3+ 6.gxf3"},
      {"id":"w24","name":"...Nc6 and ...Bxf3","freq":true,"moves":"1.d4 d5 2.Bf4 Nc6 3.e3 Nf6 4.Nf3 Bg4 5.Nbd2 Bxf3 6.Nxf3 e6 7.Bd3 Bd6 8.Bg3"},
      {"id":"w19","name":"1...e5 gambit with ...f6","freq":true,"moves":"1.d4 e5 2.dxe5 f6 3.e4 fxe5 4.Qh5+ g6 5.Qxe5+ Qe7 6.Qxh8"},
      {"id":"w17","name":"...Nc6 and ...Bf5","freq":true,"moves":"1.d4 d5 2.Bf4 Nc6 3.e3 Nf6 4.Nf3 Bf5 5.Bb5 e6 6.Ne5"},
      {"id":"w21","name":"1...Nc6 and ...d6","freq":true,"moves":"1.d4 Nc6 2.Bf4 d6 3.Nf3 Nf6 4.h3 g6 5.e3 Bg7 6.Be2"},
      {"id":"w22","name":"2...Bf5 straight away","freq":true,"moves":"1.d4 d5 2.Bf4 Bf5 3.e3 e6 4.c4 Nf6 5.Nc3"},
      {"id":"w23","name":"1...c6 and ...Bf5","freq":true,"moves":"1.d4 c6 2.Bf4 d5 3.e3 Nf6 4.Nf3 Bf5 5.Bd3"},
      {"id":"w20","name":"1...e5 gambit with ...d6","freq":true,"moves":"1.d4 e5 2.dxe5 d6 3.Nf3 dxe5 4.Qxd8+ Kxd8 5.Nxe5"},
      { id: "w1", name: "Main line: classical ...e6 and ...c5", moves: "1.d4 d5 2.Bf4 {The London bishop goes out before e3 shuts it in.} Nf6 3.e3 e6 4.Nf3 c5 5.c3 {The pyramid: d4 is now rock solid.} Nc6 6.Nbd2 Bd6 7.Bg3 {Meet ...Bd6 with Bg3. If ...Bxg3, hxg3 gives you the open h-file.} O-O 8.Bd3 b6 9.Ne5 {The knight jumps in; Qf3 and a kingside attack come next.}" },
      { id: "w2", name: "Early ...Bd6 challenge", moves: "1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6 5.Bg3 {Same idea: keep the bishop, invite hxg3.} O-O 6.Bd3 c5 7.c3 Nc6 8.Nbd2" },
      { id: "w3", name: "...e6 and ...Bd6 before ...Nf6", moves: "1.d4 d5 2.Bf4 e6 3.e3 Bd6 4.Bg3 Nf6 5.Nd2 O-O 6.Bd3 c5 7.c3 Nc6 8.Ngf3" },
      { id: "w4", name: "...c5 and ...Qb6 hitting b2", moves: "1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 5.Qb3 {Defend b2 by offering the queen trade. If ...Qxb3, axb3 opens your a-file.} c4 6.Qc2 {Black has gained space but locked the centre; next Nd2, e4 hits back.}" },
      { id: "w5", name: "...Bf5 mirror", moves: "1.d4 d5 2.Bf4 Nf6 3.e3 Bf5 4.c4 {When Black copies you, hit d5 at once.} e6 5.Nc3 Bb4 6.Bd3 {Trade off Black's good bishop; then Nge2 and castle.}" },
      { id: "w6", name: "Slav-style ...c6 and ...Bf5", moves: "1.d4 d5 2.Bf4 Nf6 3.e3 c6 4.Nf3 Bf5 5.Bd3 {Offer the swap of light-squared bishops.} Bxd3 6.Qxd3 e6 7.Nbd2 Nbd7 8.O-O" },
      { id: "w7", name: "1...Nf6 with ...e6 and ...c5", moves: "1.d4 Nf6 2.Bf4 e6 3.e3 c5 4.c3 Nc6 5.Nd2 d5 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3" },
      { id: "w8", name: "King's Indian set-up", moves: "1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 {Give the bishop a retreat square on h2 against ...Nh5.} Nbd7 7.O-O" },
      { id: "w9", name: "Grünfeld-style ...g6 and ...d5", moves: "1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 d5 5.c3 O-O 6.Be2 c5 7.O-O" },
      { id: "w10", name: "1...Nf6 2...c5 sharp try", moves: "1.d4 Nf6 2.Bf4 c5 3.d5 {Grab space. If ...Qb6, Nc3 and Bd2 protect the queenside.} Qb6 4.Nc3 Qxb2 5.Bd2 {The queen is short of squares; Rb1 is coming with tempo.} Qb6 6.e4" },
      { id: "w11", name: "Dutch Defence", moves: "1.d4 f5 2.Bf4 Nf6 3.e3 e6 4.Nf3 b6 5.Bd3 Bb7 6.Nbd2 Be7 7.h3 O-O 8.O-O" },
      { id: "w12b", name: "1...d6 Pirc/Old Indian", moves: "1.d4 d6 2.Bf4 {Accelerated London: the bishop comes out on move 2 whatever Black does.} Nf6 3.e3 g6 4.Nf3 Bg7 5.h3 O-O 6.Be2" },
      { id: "w13", name: "1...c5 Benoni push", moves: "1.d4 c5 2.d5 {Take the space you are offered.} e5 3.e4 d6 4.Nc3 Be7 5.Nf3" },
      { id: "w14", name: "1...e6 French-style", moves: "1.d4 e6 2.Bf4 d5 3.e3 Nf6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3" },
      { id: "w15", name: "1...g6 Modern", moves: "1.d4 g6 2.Bf4 Bg7 3.e3 d6 4.Nf3 Nf6 5.h3 O-O 6.Be2" }
    ]
  },
  black: {
    name: "Caro-Kann & Slav (bishop variations)",
    summary: "One idea against everything: ...c6 and ...d5, then get the light-squared bishop out to f5 or g4 before playing ...e6. Against 1.e4 it is the Caro-Kann; against 1.d4, 1.c4 or 1.Nf3 it is the Slav.",
    plans: [
      "Play ...c6 and ...d5, then develop the c8-bishop to f5 (or g4) before ...e6, so it never gets locked in.",
      "Caro-Kann Classical: after ...dxe4 and ...Bf5, meet h4 with ...h6 and swap bishops on d3; then ...e6, ...Ngf6, ...Be7 and castle.",
      "Caro-Kann Advance (e5): ...Bf5 then ...e6 and ...c5 to hit the base of the chain; develop with ...Nc6 and ...Ne7.",
      "Exchange structure: ...Nc6, ...Nf6, ...Bg4 and later the minority attack ...b5-b4.",
      "Slav: take on c4 when White can't easily recapture, then ...Bf5, ...e6, ...Bb4 and castle. If White plays Qb3 early, defend b7 calmly."
    ],
    lines: [
      {"id":"b25","name":"2.Nf3 with Bb5+ trade","freq":true,"moves":"1.e4 c6 2.Nf3 d5 3.exd5 cxd5 4.Bb5+ Nc6 5.Bxc6+ bxc6 6.d4 e6 7.O-O Nf6 8.Nc3 Bd6"},
      {"id":"b28","name":"2.Bc4 with Bb5+ trade","freq":true,"moves":"1.e4 c6 2.Bc4 d5 3.exd5 cxd5 4.Bb5+ Nc6 5.Bxc6+ bxc6 6.Nf3 e6 7.O-O Nf6 8.d4 Bd6"},
      {"id":"b26","name":"2.Nf3 with Nc3 and d4","freq":true,"moves":"1.e4 c6 2.Nf3 d5 3.exd5 cxd5 4.Nc3 Nc6 5.d4 Nf6 6.Bb5 e6 7.O-O Bd6"},
      {"id":"b27","name":"2.Nf3 with e5","freq":true,"moves":"1.e4 c6 2.Nf3 d5 3.e5 Bg4 4.Be2 e6 5.O-O c5"},
      {"id":"b29","name":"2.Bc4 with Bb3","freq":true,"moves":"1.e4 c6 2.Bc4 d5 3.exd5 cxd5 4.Bb3 Nc6 5.Nf3 Nf6 6.d4 Bg4"},
      {"id":"b30","name":"2.Qf3 early queen","freq":true,"moves":"1.e4 c6 2.Qf3 d5 3.exd5 cxd5 4.Nc3 Nf6 5.Bb5+ Nc6 6.d4 Bg4"},
      {"id":"b33","name":"Advance 4.Bf4","freq":true,"moves":"1.e4 c6 2.d4 d5 3.e5 Bf5 4.Bf4 e6 5.Nf3 c5 6.c3 Nc6"},
      {"id":"b32","name":"Classical 5.Ng5","freq":true,"moves":"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng5 e6 6.N5f3 Nf6 7.Bd3 Bxd3 8.Qxd3 Be7"},
      {"id":"b31","name":"2.Qh5 early queen","freq":true,"moves":"1.e4 c6 2.Qh5 Nf6 3.Qe5 d6 4.Qf4 e5"},
      { id: "b1", name: "Caro-Kann Classical", moves: "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 {The bishop gets out before ...e6.} 5.Ng3 Bg6 6.h4 h6 {Make an escape square on h7.} 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 {Swap off White's best attacker.} 10.Qxd3 e6 11.Bd2 Ngf6 12.O-O-O Be7" },
      { id: "b2", name: "Classical with 3.Nd2", moves: "1.e4 c6 2.d4 d5 3.Nd2 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.Nf3 Nd7 7.h4 h6 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6" },
      { id: "b3", name: "Advance: Short system 4.Nf3", moves: "1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 {Strike at the base of White's chain.} 6.O-O Nc6 7.c3 cxd4 8.cxd4 Nge7" },
      { id: "b4", name: "Advance: 4.c3", moves: "1.e4 c6 2.d4 d5 3.e5 Bf5 4.c3 e6 5.Be2 c5 6.Nf3 Nc6 7.O-O" },
      { id: "b5", name: "Advance: sharp 4.Nc3 and g4", moves: "1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nc3 e6 5.g4 Bg6 6.Nge2 c5 {Counter in the centre when White lunges on the wing.} 7.h4 h5 8.Nf4 Bh7" },
      { id: "b6", name: "Exchange variation", moves: "1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 {Develop the bishop outside the pawn chain.} 7.Qb3 Qd7 8.Nd2 e6" },
      { id: "b7", name: "Panov attack", moves: "1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4 Nf6 5.Nc3 e6 6.Nf3 Be7 7.cxd5 Nxd5 {Blockade the isolated d-pawn.} 8.Bd3 Nc6 9.O-O O-O" },
      { id: "b8", name: "Two Knights", moves: "1.e4 c6 2.Nc3 d5 3.Nf3 Bg4 4.h3 Bxf3 5.Qxf3 e6 {Solid: the pawn chain points at White's queen.} 6.d3 Nf6 7.Bd2 Nbd7" },
      { id: "b9", name: "Fantasy 3.f3", moves: "1.e4 c6 2.d4 d5 3.f3 e6 {Calm: no need to grab anything.} 4.Nc3 Bb4 5.Ne2 Ne7 {Keep the tension: ...dxe4 can wait until White commits.}" },
      { id: "b10", name: "King's Indian Attack 2.d3", moves: "1.e4 c6 2.d3 d5 3.Nd2 e5 {Take the centre when White doesn't.} 4.Ngf3 Bd6 5.g3 Nf6 6.Bg2 O-O 7.O-O" },
      { id: "b11", name: "Accelerated Panov 2.c4", moves: "1.e4 c6 2.c4 d5 3.exd5 cxd5 4.cxd5 Nf6 5.Nc3 Nxd5 6.Nf3 Nc6 7.d4" },
      { id: "b12", name: "Slav main line 4.Nc3", moves: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 {Take when White can't easily get it back.} 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O O-O 9.Qe2" },
      { id: "b13", name: "Slav 4.e3", moves: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.e3 Bf5 5.Nc3 e6 6.Nh4 Bg6 7.Nxg6 hxg6 {The open h-file is useful for your rook.}" },
      { id: "b14", name: "Slav 4.Qc2", moves: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Qc2 dxc4 5.Qxc4 Bf5" },
      { id: "b15", name: "Exchange Slav", moves: "1.d4 d5 2.c4 c6 3.cxd5 cxd5 4.Nc3 Nf6 5.Bf4 Nc6 6.e3 Bf5 7.Nf3 e6 8.Qb3 Bb4" },
      { id: "b16b", name: "Slav with 3.Nc3 4.e3", moves: "1.d4 d5 2.c4 c6 3.Nc3 Nf6 4.e3 Bf5 {Same bishop idea as the Caro-Kann: out before ...e6.} 5.cxd5 cxd5 6.Qb3 Qc7 {Guard b7 with the queen and keep the bishop active on f5.}" },
      { id: "b17", name: "vs London System", moves: "1.d4 d5 2.Bf4 c6 3.e3 Bf5 {Copy the bishop move: no bad bishop for you.} 4.Bd3 Bxd3 5.Qxd3 e6 6.Nf3 Nf6" },
      { id: "b18", name: "vs Colle / quiet 2.Nf3 3.e3", moves: "1.d4 d5 2.Nf3 Nf6 3.e3 Bf5 4.Bd3 Bxd3 {Swap White's attacking bishop.} 5.Qxd3 e6 6.O-O Be7" },
      { id: "b19", name: "vs Catalan-style g3", moves: "1.d4 d5 2.Nf3 Nf6 3.g3 c6 4.Bg2 Bf5 5.O-O e6 6.c4 Nbd7" },
      { id: "b20", name: "vs Blackmar-Diemer 2.e4", moves: "1.d4 d5 2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3 5.Nxf3 Bf5 {Keep the pawn and develop.}" },
      { id: "b21", name: "vs Veresov 2.Nc3", moves: "1.d4 d5 2.Nc3 Nf6 3.Bg5 c6 4.e3 Nbd7 5.Nf3 e6" },
      { id: "b22b", name: "vs English 1.c4", moves: "1.c4 c6 2.Nf3 d5 3.e3 Nf6 4.Nc3 Bg4 {The bishop gets out before ...e6 and pins the knight.}" },
      { id: "b23", name: "vs English with e4", moves: "1.c4 c6 2.e4 d5 3.exd5 cxd5 4.cxd5 Nf6 5.Nc3 Nxd5 6.Nf3 Nc6" },
      { id: "b24", name: "vs Réti 1.Nf3", moves: "1.Nf3 d5 2.g3 c6 3.Bg2 Bg4 4.O-O Nd7 5.d3 e5" }
    ]
  }
};
