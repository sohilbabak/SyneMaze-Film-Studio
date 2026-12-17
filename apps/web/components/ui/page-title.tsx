// The heading block at the top of a screen: optional eyebrow, the title (an <h2> unless `as`
// says h1, for a page whose title is this block), optional body and actions. bodyLang: the
// body's language when it is demo content rather than UI text.
export function PageTitle(props: {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  body?: string;
  bodyLang?: string;
  actions?: React.ReactNode;
}): React.JSX.Element {
  const Heading = props.as ?? "h2";
  return (
    <header className="ui-page-title">
      <div className="ui-page-title__text">
        {props.eyebrow && <p className="ui-eyebrow">{props.eyebrow}</p>}
        <Heading className="ui-page-title__title">{props.title}</Heading>
        {props.body && (
          <p className="ui-page-title__body" lang={props.bodyLang}>
            {props.body}
          </p>
        )}
      </div>
      {props.actions && (
        <div className="ui-page-title__actions">{props.actions}</div>
      )}
    </header>
  );
}
