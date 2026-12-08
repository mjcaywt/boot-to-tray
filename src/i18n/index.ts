import { getLanguage, moment } from "obsidian";
import { de } from "./locales/de";
import { en, type Strings } from "./locales/en";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { it } from "./locales/it";
import { ja } from "./locales/ja";
import { ko } from "./locales/ko";
import { ptBR } from "./locales/pt-BR";
import { ru } from "./locales/ru";
import { zh } from "./locales/zh";
import { zhTW } from "./locales/zh-TW";

/**
 * Locales by Obsidian language code (the codes Obsidian itself uses, see
 * obsidianmd/obsidian-translations). A code that isn't listed falls back to an alias,
 * then to its base language ("en-GB" -> "en"), then to English.
 */
const LOCALES: Record<string, Strings> = {
	en,
	zh,
	"zh-TW": zhTW,
	ja,
	ko,
	de,
	fr,
	es,
	"pt-BR": ptBR,
	ru,
	it,
};

/** Codes whose base language alone would find nothing or the wrong variant. */
const ALIASES: Record<string, string> = {
	pt: "pt-BR",
	"nan-tw": "zh-TW",
};

/** Obsidian's UI language; when the user never picked one it follows the system, so ask Obsidian. */
function language(): string {
	try {
		return (typeof getLanguage === "function" ? getLanguage() : moment.locale()) ?? "en";
	} catch {
		return "en";
	}
}

function pick(code: string): Strings {
	const c = code.toLowerCase();
	for (const key of Object.keys(LOCALES)) {
		if (key.toLowerCase() === c) return LOCALES[key];
	}
	const alias = ALIASES[c];
	if (alias && LOCALES[alias]) return LOCALES[alias];
	const base = c.split(/[-_]/)[0];
	return LOCALES[base] ?? en;
}

export type StringKey = keyof Strings;

export function t(key: StringKey): string {
	return pick(language())[key] ?? en[key];
}
