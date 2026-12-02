// Repertoire: White = London System, Black = Caro-Kann (vs 1.e4) + Slav set-up (vs everything else).
// Comments in {braces} attach to the move before them.
window.REPERTOIRE = {
  white: {
    name: "London System",
    summary: "1.d4 and 2.Bf4, then e3, Nf3, c3, Nbd2, Bd3. One set-up against almost anything Black plays, so you spend your time on plans, not memory.",
    plans: [
      "Get the dark-squared bishop to f4 before playing e3, so it isn't locked in.",
      "Build the pyramid: pawns d4, e3, c3; pieces Nf3, Nbd2, Bd3, then castle short.",
      "If Black plays ...Bd6 to swap bishops, answer Bg3: if they take, hxg3 opens your h-file.",
      "With Black castled short and your bishop on d3, Ne5 followed by Qf3 or f4 builds a kingside attack.",
      "When Black hits b2 with ...Qb6, answer Qb3 or Qc1: don't drop the pawn."
    ],
    lines: [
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
      { id: "w12", name: "1...d6 Pirc/Old Indian", moves: "1.d4 d6 2.Nf3 Nf6 3.Bf4 g6 4.e3 Bg7 5.h3 O-O 6.Be2" },
      { id: "w13", name: "1...c5 Benoni push", moves: "1.d4 c5 2.d5 {Take the space you are offered.} e5 3.e4 d6 4.Nc3 Be7 5.Nf3" },
      { id: "w14", name: "1...e6 French-style", moves: "1.d4 e6 2.Bf4 d5 3.e3 Nf6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3" },
      { id: "w15", name: "1...g6 Modern", moves: "1.d4 g6 2.Bf4 Bg7 3.e3 d6 4.Nf3 Nf6 5.h3 O-O 6.Be2" }
    ]
  },
  black: {
    name: "Caro-Kann · Queen's Gambit Declined · Reversed Sicilian",
    summary: "A different defence for each of White's three most common first moves. Against 1.e4: the Caro-Kann (1...c6). Against 1.d4: the Queen's Gambit Declined (1...d5 and ...e6). Against 1.c4: the Reversed Sicilian (1...e5). Against 1.Nf3 you head for the Queen's Gambit Declined set-up.",
    plans: [
      "Caro-Kann (1.e4 c6): get the c8-bishop out to f5 or g4 before ...e6. Against the Advance (e5), hit the pawn chain with ...c5.",
      "Caro-Kann Classical: meet h4 with ...h6, trade bishops on d3, then ...e6, ...Ngf6, ...Be7 and castle.",
      "Queen's Gambit Declined (1.d4 d5 2.c4 e6): hold d5 with pawns and pieces: ...Nf6, ...Be7, castle, then free your game with ...c5 or ...dxc4 and ...c5.",
      "QGD bad-bishop rule: your c8-bishop is shut in by e6. Free it with ...b6 and ...Bb7, or trade it off. In the Exchange (cxd5 exd5) it is free on f5 or g4.",
      "Reversed Sicilian (1.c4 e5): you are playing a Sicilian with an extra tempo. Develop fast with ...Nf6, ...Nc6, ...Bb4 or ...d5, and grab central space.",
      "Against the London or Colle (no early c4), play ...c5 and ...Nc6 to put pressure on d4."
    ],
    lines: [
      { group: "vs 1.e4 · Caro-Kann",  id: "b1", name: "Caro-Kann Classical", moves: "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 {The bishop gets out before ...e6.} 5.Ng3 Bg6 6.h4 h6 {Make an escape square on h7.} 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 {Swap off White's best attacker.} 10.Qxd3 e6 11.Bd2 Ngf6 12.O-O-O Be7" },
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
      { id: "q1", group: "vs 1.d4 · Queen's Gambit Declined", name: "QGD Exchange", moves: "1.d4 d5 2.c4 e6 {Hold d5 with a pawn; the bishop on f8 can now develop.} 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 c6 {Solid: supports d5 and gives the queen the b6/a5 squares.} 6.Qc2 Be7 7.e3 Nbd7 8.Bd3 O-O 9.Nf3 Re8 10.O-O Nf8 {The knight guards h7 and heads for g6 or e6.}" },
      { id: "q2", group: "vs 1.d4 · Queen's Gambit Declined", name: "QGD Tartakower 4.Bg5", moves: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 {Ask the bishop a question first.} 7.Bh4 b6 {The Tartakower: the problem bishop comes to b7.} 8.Be2 Bb7" },
      { id: "q3", group: "vs 1.d4 · Queen's Gambit Declined", name: "QGD 5.Bf4", moves: "1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.Nc3 Be7 5.Bf4 O-O 6.e3 Nbd7 7.c5 {White grabs queenside space.} c6 {Prepare ...b6 to break up White's pawn chain.}" },
      { id: "q4", group: "vs 1.d4 · Queen's Gambit Declined", name: "QGD 4.Bf4 (transposes)", moves: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bf4 Be7 5.e3 O-O 6.Nf3 Nbd7 {Same position as the 5.Bf4 line: one plan for both move orders.}" },
      { id: "q5", group: "vs 1.d4 · Queen's Gambit Declined", name: "Catalan 4.g3", moves: "1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.g3 dxc4 {The Open Catalan: take the pawn while White's bishop is not yet on g2.} 5.Bg2 Be7 6.O-O O-O 7.Qc2 a6 8.a4 Bd7 {The bishop heads for c6 to fight the long diagonal.}" },
      { id: "q6", group: "vs 1.d4 · Queen's Gambit Declined", name: "Early Exchange 3.cxd5", moves: "1.d4 d5 2.c4 e6 3.cxd5 exd5 4.Nc3 Nf6 5.Bg5 c6 6.e3 Be7 7.Bd3 O-O" },
      { id: "q7", group: "vs 1.d4 · Queen's Gambit Declined", name: "vs London System", moves: "1.d4 d5 2.Bf4 Nf6 3.e3 c5 {Without c4 from White, strike at d4 straight away.} 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 {Offer to swap off White's best piece.} 7.Bg3 O-O" },
      { id: "q8", group: "vs 1.d4 · Queen's Gambit Declined", name: "vs Colle / quiet 2.Nf3 3.e3", moves: "1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.b3 Nc6 6.O-O Be7 7.Bb2 O-O" },
      { id: "q9", group: "vs 1.d4 · Queen's Gambit Declined", name: "vs Pseudo-Trompowsky 2.Bg5", moves: "1.d4 d5 2.Bg5 h6 3.Bh4 c6 4.e3 Qb6 {Hit b2 now that White's bishop has left c1.}" },
      { id: "b20", name: "vs Blackmar-Diemer 2.e4", moves: "1.d4 d5 2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3 5.Nxf3 Bf5 {Keep the pawn and develop.}" },
      { id: "b21", name: "vs Veresov 2.Nc3", moves: "1.d4 d5 2.Nc3 Nf6 3.Bg5 c6 4.e3 Nbd7 5.Nf3 e6" },
      { id: "e1", group: "vs 1.c4 · Reversed Sicilian", name: "Four Knights 4.g3", moves: "1.c4 e5 {A Sicilian with colours reversed, and you have the extra move.} 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 Bb4 5.Bg2 O-O 6.O-O e4 {Gain space and kick the knight.} 7.Ng5 Bxc3 8.bxc3 Re8 {The rook supports the e4 pawn.}" },
      { id: "e2", group: "vs 1.c4 · Reversed Sicilian", name: "Four Knights 4.e3", moves: "1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.e3 Bb4 5.Qc2 Bxc3 {Double nothing, but take away White's grip on d5.} 6.Qxc3 Qe7" },
      { id: "e3", group: "vs 1.c4 · Reversed Sicilian", name: "Four Knights 4.d4", moves: "1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.d4 exd4 5.Nxd4 Bb4 6.Bg5 h6 7.Bh4 Bxc3+ 8.bxc3 O-O {Castle, then ...Re8 and ...d6 or ...Ne5 hitting c4.}" },
      { id: "e4", group: "vs 1.c4 · Reversed Sicilian", name: "Four Knights 4.a3", moves: "1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.a3 d5 {Open Sicilian reversed: free the position at once.} 5.cxd5 Nxd5" },
      { id: "e5", group: "vs 1.c4 · Reversed Sicilian", name: "2.g3 Dragon reversed", moves: "1.c4 e5 2.g3 Nf6 3.Bg2 d5 4.cxd5 Nxd5 5.Nc3 Nb6 {Avoid trades and keep the knight safe.} 6.Nf3 Nc6 7.O-O Be7" },
      { id: "e6", group: "vs 1.c4 · Reversed Sicilian", name: "2.Nc3 3.g3", moves: "1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.Nf3 Nc6 7.O-O Be7" },
      { id: "e7", group: "vs 1.c4 · Reversed Sicilian", name: "2.Nf3 e4", moves: "1.c4 e5 2.Nf3 e4 {Kick the knight before it settles.} 3.Nd4 Nc6 4.Nxc6 dxc6 {Open lines for your bishops.}" },
      { id: "e8", group: "vs 1.c4 · Reversed Sicilian", name: "2.e3", moves: "1.c4 e5 2.e3 Nf6 3.Nc3 d5 4.cxd5 Nxd5" },
      { id: "n1", group: "vs 1.Nf3 · QGD set-up", name: "1.Nf3 with g3", moves: "1.Nf3 d5 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.d3 O-O {A solid QGD shell: ...c5 and ...Nc6 come next.}" },
      { id: "n2", group: "vs 1.Nf3 · QGD set-up", name: "1.Nf3 2.c4 Réti", moves: "1.Nf3 d5 2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5" }
    ]
  }
};
