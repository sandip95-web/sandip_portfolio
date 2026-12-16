interface ChipProps {
  content: string;
}

export default function Chip({ content }: ChipProps) {
  return (
    <span className="inline-flex select-none items-center whitespace-nowrap rounded-md border border-border/80 bg-muted/60 px-2.5 py-1 font-sans text-xs font-medium leading-none text-foreground/85">
      {content}
    </span>
  );
}
