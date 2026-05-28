const fragments = [
  { text: "0x4b415955", top: "15%", left: "8%", delay: "-4s" },
  { text: "tcp.syn", top: "28%", left: "78%", delay: "-11s" },
  { text: "zap_scan.ok", top: "47%", left: "12%", delay: "-18s" },
  { text: "rce.trace", top: "68%", left: "82%", delay: "-7s" },
  { text: "jwt.verify", top: "83%", left: "18%", delay: "-15s" },
  { text: "grafana.latency", top: "38%", left: "54%", delay: "-22s" },
];

export function AnimatedBackground() {
  return (
    <div className="cyber-background" aria-hidden="true">
      <span className="packet-line" />
      <span className="packet-line" />
      <span className="packet-line" />
      {fragments.map((fragment) => (
        <span
          key={fragment.text}
          className="hex-fragment"
          style={{ top: fragment.top, left: fragment.left, animationDelay: fragment.delay }}
        >
          {fragment.text}
        </span>
      ))}
    </div>
  );
}
