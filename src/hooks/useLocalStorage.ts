import { useCallback, useSyncExternalStore } from "react";

const listeners = new Map<string, Set<() => void>>();

function subscribe(key: string, callback: () => void) {
	if (!listeners.has(key)) {
		listeners.set(key, new Set());
	}
	listeners.get(key)?.add(callback);

	// Listen to cross-tab storage changes
	const storageHandler = (e: StorageEvent) => {
		if (e.key === key) {
			callback();
		}
	};
	window.addEventListener("storage", storageHandler);

	return () => {
		listeners.get(key)?.delete(callback);
		window.removeEventListener("storage", storageHandler);
	};
}

function emitChange(key: string) {
	// biome-ignore lint/suspicious/useIterableCallbackReturn: <"shush">
	listeners.get(key)?.forEach((listener) => listener());
}

// function subscribe(callback: () => void) {
// 	window.addEventListener("storage", () => {
// 		console.log("changed");
// 		callback;
// 	});
// 	return () => {
// 		window.removeEventListener("storage", callback);
// 	};
// }
export function useLocalStorage<T>(key: string, defaultValue: T) {
	const value = useSyncExternalStore(
		(callback) => subscribe(key, callback),
		() => {
			const storedValue = localStorage.getItem(key);
			if (storedValue === "light" || storedValue === "dark") {
				return storedValue as T;
			}
			return defaultValue;
		},
		() => defaultValue,
	);
	const setValue = useCallback(
		(newValue: T) => {
			localStorage.setItem(key, String(newValue));
			// 🛑 Notify all subscribers in THIS window immediately
			emitChange(key);
		},
		[key],
	);
	return [value, setValue] as [T, (newValue: T) => void];
}
