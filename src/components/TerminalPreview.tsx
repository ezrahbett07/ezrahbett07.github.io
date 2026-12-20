export function TerminalPreview({
  command,
  lines,
}: {
  command: string
  lines: string[]
}) {
  return (
    <div className="border-b border-line bg-[#0c0d0f]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-faint/40" />
        <span className="ml-2 font-mono text-[10px] tracking-wider text-faint">bash</span>
      </div>
      <div className="h-32 overflow-hidden px-4 py-3.5 font-mono text-[12px] leading-relaxed">
        <p className="text-paper">
          <span className="text-accent">$</span> {command}
        </p>
        {lines.map((l, i) => (
          <p key={i} className="mt-1.5 text-muted">
            {l}
          </p>
        ))}
      </div>
    </div>
  )
}