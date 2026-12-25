// 새 게임을 추가할 때 이 배열에 항목을 추가하면 메인 화면과 게임 키 설명이 자동 반영됩니다.
const GAMES = [
  {
    id: "this-fool",
    title: "THIS FOOL",
    rom: "game.gba",
    cover: "this-fool.jpg", // 썸네일 이미지 파일명
    controls: [
      { btn: "D-PAD / ARROWS", desc: "MOVE" },
      { btn: "A / X KEY", desc: "DASH" },
      { btn: "B / Z KEY", desc: "ROSE ATTACK" },
      { btn: "START / ENTER", desc: "START & PAUSE" }
    ]
  },
  {
    id: "coming-soon-1",
    title: "COMING SOON",
    rom: "", // rom이 비어있으면 잠금(COMING SOON) 카드로 표시됩니다.
    cover: "",
    controls: []
  }
];

// 메인 화면에 기본으로 보여줄 전체 그리드 칸 수 (남은 칸은 점선 빈 슬롯으로 표시)
const TOTAL_SLOTS = 6;
