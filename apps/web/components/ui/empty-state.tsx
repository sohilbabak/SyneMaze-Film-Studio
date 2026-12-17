// An honest "nothing here" block: says what is missing and offers one way forward.
// The title is an <h3> unless `as` says h2, for a block that sits right under the page's h1.
export function EmptyState(props: {
  as?: "h2" | "h3";
  icon?: React.ReactNode;
  title: string;
  body: string;
  action?: React.ReactNode;
}): React.JSX.Element {
  const Heading = props.as ?? "h3";
  return (
    <div className="ui-empty">
      {props.icon && (
        <span className="ui-empty__icon" aria-hidden="true">
          {props.icon}
        </span>
      )}
      <Heading className="ui-empty__title">{props.title}</Heading>
      <p className="ui-empty__body">{props.body}</p>
      {props.action && <div className="ui-empty__action">{props.action}</div>}
    </div>
  );
}
