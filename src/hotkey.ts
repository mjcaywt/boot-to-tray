/**
 * Global hotkey helpers: turn a key press into an Electron accelerator ("Ctrl+Alt+O"),
 * show it to people ("Ctrl + Alt + O"), and compare it with Obsidian's own hotkeys.
 */

export const DEFAULT_HOTKEY = "Ctrl+Alt+O";

const CODE_KEYS: Record<string, string> = {
	Space: "Space",
	Tab: "Tab",
	Enter: "Enter",
	Backspace: "Backspace",
	Delete: "Delete",
	Insert: "Insert",
	Home: "Home",
	End: "End",
	PageUp: "PageUp",
	PageDown: "PageDown",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right",
	Backquote: "`",
	Minus: "-",
	Equal: "=",
	BracketLeft: "[",
	BracketRight: "]",
	Backslash: "\\",
	Semicolon: ";",
	Quote: "'",
	Comma: ",",
	Period: ".",
	Slash: "/",
	NumpadAdd: "numadd",
	NumpadSubtract: "numsub",
	NumpadMultiply: "nummult",
	NumpadDivide: "numdiv",
	NumpadDecimal: "numdec",
};

function keyFromCode(code: string): string | null {
	let m = /^Key([A-Z])$/.exec(code);
	if (m) return m[1];
	m = /^Digit([0-9])$/.exec(code);
	if (m) return m[1];
	m = /^Numpad([0-9])$/.exec(code);
	if (m) return `num${m[1]}`;
	m = /^F([1-9]|1[0-9]|2[0-4])$/.exec(code);
	if (m) return `F${m[1]}`;
	return CODE_KEYS[code] ?? null;
}

export type RecordResult =
	| { kind: "ok"; accelerator: string }
	| { kind: "modifier-only" }
	| { kind: "needs-modifier" }
	| { kind: "unsupported" };

/** Accelerator for a keydown, or why it can't be one. */
export function acceleratorFromEvent(e: KeyboardEvent): RecordResult {
	if (["ControlLeft", "ControlRight", "AltLeft", "AltRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"].includes(e.code)) {
		return { kind: "modifier-only" };
	}
	const key = keyFromCode(e.code);
	if (!key) return { kind: "unsupported" };
	const mods: string[] = [];
	if (e.ctrlKey) mods.push("Ctrl");
	if (e.altKey) mods.push("Alt");
	if (e.shiftKey) mods.push("Shift");
	if (e.metaKey) mods.push("Super");
	// A plain letter (or Shift+letter) as a system-wide hotkey would swallow normal typing.
	if (!/^F\d+$/.test(key) && !mods.some((m) => m !== "Shift")) return { kind: "needs-modifier" };
	return { kind: "ok", accelerator: [...mods, key].join("+") };
}

export function displayHotkey(acc: string): string {
	return acc
		.split("+")
		.map((p) => (p === "Super" ? "Win" : p.startsWith("num") && p.length > 3 ? `Num${p.slice(3)}` : p))
		.join(" + ");
}

const MOD_ORDER = ["Ctrl", "Alt", "Shift", "Win"];

function canonical(mods: string[], key: string): string {
	const set = Array.from(new Set(mods)).sort((a, b) => MOD_ORDER.indexOf(a) - MOD_ORDER.indexOf(b));
	return [...set, key.toUpperCase()].join("+");
}

/** Normalised form of one of our accelerators, for comparison. */
export function canonicalAccelerator(acc: string): string {
	const parts = acc.split("+");
	const key = parts.pop() ?? "";
	return canonical(parts.map((p) => (p === "Super" ? "Win" : p)), key);
}

/**
 * Editing shortcuts that every program (Obsidian's editor included) relies on. Windows lets a
 * program register them system-wide without complaint, and they then stop working everywhere,
 * so they are refused. They are not in Obsidian's command list, so the clash check misses them.
 */
const RESERVED = new Set(
	[
		"Ctrl+C",
		"Ctrl+X",
		"Ctrl+V",
		"Ctrl+Shift+V",
		"Ctrl+Z",
		"Ctrl+Shift+Z",
		"Ctrl+Y",
		"Ctrl+A",
		"Ctrl+Insert",
		"Ctrl+Backspace",
		"Ctrl+Delete",
		...["Left", "Right", "Up", "Down", "Home", "End"].flatMap((k) => [`Ctrl+${k}`, `Ctrl+Shift+${k}`]),
	].map(canonicalAccelerator),
);

export function isReservedShortcut(acc: string): boolean {
	return RESERVED.has(canonicalAccelerator(acc));
}

const OBSIDIAN_KEYS: Record<string, string> = {
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right",
	" ": "Space",
};

/** Normalised form of an Obsidian hotkey ({modifiers: ["Mod","Alt"], key: "O"}) on Windows. */
export function canonicalObsidianHotkey(hk: { modifiers?: string[]; key?: string }): string {
	const mods = (hk.modifiers ?? []).map((m) => (m === "Mod" || m === "Ctrl" ? "Ctrl" : m === "Meta" ? "Win" : m));
	const key = hk.key ?? "";
	return canonical(mods, OBSIDIAN_KEYS[key] ?? key);
}
