// UI guard. Fails when:
//   1. a <button in components/** or app/** has none of onClick, type="submit", disabled, formAction
//      (a button that does nothing);
//   2. a static class token in a className is defined in no file under app/styles/ (a typo, or
//      a class whose last rule was removed).
// Usage: node apps/web/scripts/check-ui.mjs [--only "<glob relative to the repo root>"]...
// --only may be repeated; a file is checked when any glob matches it.
// Exit 0: clean. Exit 1: problems found. Exit 2: bad arguments, or a glob that matches no
// file (a mistyped path must not pass as "0 problems").
// The dev-only preview in app/design-system/ shows controls on purpose, so rule 1 does not
// apply there, and its classes may also come from the CSS in that folder.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const repo = join(web, "..", "..");
const slash = (path) => path.replaceAll("\\", "/");
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

function usage(message) {
  console.error(`check-ui: ${message}`);
  process.exit(2);
}

const globs = [];
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i];
  if (arg !== "--only") usage(`unknown argument "${arg}"`);
  const glob = process.argv[++i];
  if (!glob || glob.startsWith("--")) {
    usage(
      '--only needs a glob, for example --only "apps/web/components/ui/**"',
    );
  }
  globs.push(glob);
}

// Small glob: ** crosses folders, * stays inside one.
function globToRegExp(glob) {
  const pattern = slash(glob)
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*\*\/?/g, "\u0000")
    .replace(/\*/g, "[^/]*")
    .replaceAll("\u0000", ".*");
  return new RegExp(`^${pattern}$`);
}

// Every class the CSS files of a folder define.
function classesIn(dir) {
  const classes = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".css")) continue;
    const css = readFileSync(join(dir, file), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    for (const match of css.matchAll(/\.(-?[A-Za-z_][\w-]*)/g))
      classes.push(match[1]);
  }
  return classes;
}

const PREVIEW = "apps/web/app/design-system/";
const defined = new Set(classesIn(join(web, "app", "styles")));
const previewDefined = new Set([
  ...defined,
  ...classesIn(join(web, "app", "design-system")),
]);

const all = ["components", "app"]
  .flatMap((dir) =>
    readdirSync(join(web, dir), { recursive: true }).map((name) =>
      join(web, dir, name),
    ),
  )
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => ({ file, path: slash(relative(repo, file)) }))
  .sort((a, b) => a.path.localeCompare(b.path));

let files = all;
if (globs.length) {
  const tests = globs.map(globToRegExp);
  const counts = tests.map(
    (test) => all.filter(({ path }) => test.test(path)).length,
  );
  globs.forEach((glob, i) =>
    console.log(`check-ui: ${glob} matches ${plural(counts[i], "file")}`),
  );
  const empty = globs.filter((_, i) => counts[i] === 0);
  if (empty.length) usage(`no .tsx file matches ${empty.join(", ")}`);
  files = all.filter(({ path }) => tests.some((test) => test.test(path)));
}

const lineOf = (source, index) => source.slice(0, index).split("\n").length;

// Index just past the bracket that closes the one opening at `start`, skipping quoted text.
function closing(source, start, open, close) {
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (char === '"' || char === "'") {
      const end = source.indexOf(char, i + 1);
      if (end === -1) return source.length;
      i = end;
    } else if (char === open) depth++;
    else if (char === close && --depth === 0) return i + 1;
  }
  return source.length;
}

// The opening tag that starts at `start`, up to the > that closes it. A > inside {...} is code.
function openingTag(source, start) {
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (char === "{") depth++;
    else if (char === "}") depth--;
    else if (char === ">" && depth === 0) return source.slice(start, i + 1);
  }
  return source.slice(start);
}

// Static class tokens in a className value. A piece glued to ${...} is partial and is skipped,
// and so is a string that is compared with === (it is a value, not a class).
function classTokens(value) {
  const tokens = [];
  // Only what can be a class name counts: "/" or "-" inside an expression is a value.
  const add = (text) => {
    for (const token of text.split(/\s+/)) {
      if (/^-?[A-Za-z_][\w-]*$/.test(token)) tokens.push(token);
    }
  };
  if (value.startsWith('"') || value.startsWith("'")) {
    add(value.slice(1, -1));
    return tokens;
  }
  let code = value;
  for (let at = code.indexOf("`"); at !== -1; at = code.indexOf("`", at)) {
    const end = code.indexOf("`", at + 1);
    if (end === -1) break;
    const template = code.slice(at + 1, end);
    add(template.replace(/\$\{[^}]*\}/g, "\u0000"));
    // Keep the ${...} code so strings inside it are read below; drop the static text.
    const inner = [...template.matchAll(/\$\{([^}]*)\}/g)]
      .map((match) => match[1])
      .join(" ");
    code = `${code.slice(0, at)} ${inner} ${code.slice(end + 1)}`;
  }
  // Match every string first, then drop the compared ones. Filtering inside the regex would let
  // it resume at a closing quote and read the code between two strings as a string.
  for (const match of code.matchAll(/(["'])([^"']*)\1/g)) {
    const before = code.slice(0, match.index);
    const after = code.slice(match.index + match[0].length);
    if (!/[=!]==?\s*$/.test(before) && !/^\s*[=!]==?/.test(after))
      add(match[2]);
  }
  return tokens;
}

const deadButtons = [];
const unknownClasses = [];

for (const { file, path } of files) {
  const source = readFileSync(file, "utf8");
  const preview = path.startsWith(PREVIEW);
  const known = preview ? previewDefined : defined;

  for (const match of preview ? [] : source.matchAll(/<button\b/g)) {
    const tag = openingTag(source, match.index);
    if (
      !/\bonClick\b|\bdisabled\b|\bformAction\b|type=\{?["']submit["']/.test(
        tag,
      )
    ) {
      deadButtons.push(`${path}:${lineOf(source, match.index)}`);
    }
  }

  for (const match of source.matchAll(/\bclassName=/g)) {
    const start = match.index + match[0].length;
    const first = source[start];
    const value =
      first === "{"
        ? source.slice(start, closing(source, start, "{", "}"))
        : source.slice(start, source.indexOf(first, start + 1) + 1);
    for (const token of classTokens(value)) {
      if (!known.has(token))
        unknownClasses.push(`${path}:${lineOf(source, match.index)}  ${token}`);
    }
  }
}

if (deadButtons.length) {
  console.log(
    `\n<button> with no onClick, type="submit", disabled or formAction (${deadButtons.length}):`,
  );
  for (const line of deadButtons) console.log(`  ${line}`);
}
if (unknownClasses.length) {
  console.log(
    `\nClass not defined in app/styles (${unknownClasses.length}):`,
  );
  for (const line of unknownClasses) console.log(`  ${line}`);
}

const problems = deadButtons.length + unknownClasses.length;
console.log(
  `\ncheck-ui: ${plural(files.length, "file")}, ${plural(problems, "problem")}.`,
);
process.exit(problems ? 1 : 0);
