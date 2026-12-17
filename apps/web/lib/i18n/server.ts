import { cookies } from "next/headers";
import {
  LOCALE_COOKIE,
  messages,
  parseLocale,
  type Locale,
  type Messages,
} from "./index";

export async function getLocale(): Promise<Locale> {
  return parseLocale((await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getT(): Promise<Messages> {
  return messages[await getLocale()];
}
