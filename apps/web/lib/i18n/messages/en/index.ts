import { activity } from "./activity";
import { admin } from "./admin";
import { assets } from "./assets";
import { common } from "./common";
import { exportsMessages } from "./exports";
import { home } from "./home";
import { landing } from "./landing";
import { overview } from "./overview";
import { production } from "./production";
import { settings } from "./settings";
import { shell } from "./shell";
import { signIn } from "./sign-in";
import { sponsor } from "./sponsor";
import { states } from "./states";
import { story } from "./story";
import { storyboard } from "./storyboard";
import { timeline } from "./timeline";
import { wizard } from "./wizard";
import { workspace } from "./workspace";

// One key per area. An area task fills its own file and never edits this one.
export const en = {
  common,
  landing,
  signIn,
  shell,
  home,
  wizard,
  admin,
  states,
  workspace,
  overview,
  story,
  assets,
  storyboard,
  production,
  timeline,
  sponsor,
  exports: exportsMessages,
  activity,
  settings,
};
