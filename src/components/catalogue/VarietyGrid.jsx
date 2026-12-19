import { useState } from "react";
import { VARIETIES } from "../../data/varieties";
import VarietyCard from "./VarietyCard";

export default function VarietyGrid({ limit }) {
  const [openId, setOpenId] = useState(null);       // one card open at a time
  const list = limit ? VARIETIES.slice(0, limit) : VARIETIES;
  return (
    <div className="grid">
      {list.map((v) => (
        <VarietyCard key={v.id} variety={v} open={openId === v.id} onToggle={() => setOpenId(openId === v.id ? null : v.id)} />
      ))}
    </div>
  );
}
