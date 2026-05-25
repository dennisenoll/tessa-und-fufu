interface Props {
  actionLine: string;
}

export function NarratorLine({ actionLine }: Props) {
  return (
    <div className="action-line-wrap">
      <div className="action-line">{actionLine}</div>
    </div>
  );
}
