/** Janela retrô (estilo Windows 95/98): barra de título colorida, bordas grossas e sombra sólida. */
export function Window({
  title,
  bar = "#FFFFFF",
  barInk = "#111111",
  className = "",
  bodyClassName = "",
  children,
}: {
  title: string;
  bar?: string;
  barInk?: string;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`win ${className}`}>
      <div className="win__bar" style={{ background: bar, color: barInk }}>
        <span className="win__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win__title">{title}</span>
        <span className="win__ctrl" aria-hidden="true">
          <b>–</b>
          <b>□</b>
          <b>×</b>
        </span>
      </div>
      <div className={`win__body ${bodyClassName}`}>{children}</div>
    </div>
  );
}
