import { Fragment, type CSSProperties } from 'react';

type Props = {
  /** Wrap the highlighted phrase in asterisks: "What I *Build.*" A newline breaks the line. */
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  /** Write the title on the first paint instead of on scroll. Use it above the fold. */
  load?: boolean;
};

type Word = { text: string; hot: boolean; at: number };

/** Splits the text into lines of words and marks the highlighted ones. */
function parse(text: string) {
  let hot = false;
  let at = 0;
  return text.split('\n').map((line) => line.split(' ').filter(Boolean).map((raw): Word => {
    if (raw.startsWith('*')) hot = true;
    const word = { text: raw.replaceAll('*', ''), hot, at };
    if (raw.endsWith('*')) hot = false;
    at += 1;
    return word;
  }));
}

/** A script title that writes itself word by word. The highlighted phrase shares one gradient. */
export function Title({ text, as: Tag = 'h2', id, className = '', load }: Props) {
  const lines = parse(text);
  const hot = lines.flat().filter((word) => word.hot);

  const style = (word: Word) => ({
    '--w': word.at,
    ...(word.hot && { '--hot-count': hot.length, '--hot-at': hot.length > 1 ? hot.indexOf(word) / (hot.length - 1) : 0 }),
  }) as CSSProperties;

  return (
    <Tag id={id} className={`title ${className}`} data-reveal="write" data-when={load ? 'load' : undefined}>
      {lines.map((line, row) => (
        <Fragment key={row}>
          {row > 0 && <br />}
          {line.map((word) => (
            <Fragment key={word.at}><span className={word.hot ? 'is-hot' : undefined} style={style(word)}>{word.text}</span>{' '}</Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
