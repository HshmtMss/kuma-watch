"use client";

import { ChevronRight, Gamepad2 } from "lucide-react";
import { openHachimitsuGame } from "@/lib/hachimitsu-game";

/**
 * 合言葉を体験で覚えるゲームへの入口。layout 常設の HachimitsuGuide が
 * open-hachimitsu-game を受けて全画面で開く(閉じるとこのページに戻る)。
 */
export default function GameButton() {
  return (
    <div className="rows" style={{ marginTop: 10 }}>
      <button
        type="button"
        className="row-item g"
        style={{ width: "100%", textAlign: "left", font: "inherit", color: "inherit", cursor: "pointer" }}
        aria-haspopup="dialog"
        onClick={() => openHachimitsuGame("kumawatch-learn")}
      >
        <span className="ric" aria-hidden>
          <Gamepad2 size={22} />
        </span>
        <span style={{ flex: 1 }}>
          <span className="t">5分でできる、クマ対策ゲーム</span>
          <span className="d" style={{ display: "block" }}>
            タップだけで、合言葉の場面を体験して覚える
          </span>
        </span>
        <span className="chev" aria-hidden>
          <ChevronRight size={20} strokeWidth={2} />
        </span>
      </button>
    </div>
  );
}
