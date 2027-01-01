import type { AppLanguage } from "../../i18n";
import { en, type ResearchCopy } from "./en";
import { hi } from "./hi";
import { ta } from "./ta";
import { te } from "./te";

export const research: Record<AppLanguage, ResearchCopy> = { en, hi, ta, te };
