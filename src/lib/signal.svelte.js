export function Define(value = '') {
	let v = $state.raw(value);
	return {
		get: () => v,
		set: (next) => {
			v = next;
		}
	};
}

export function Store(value = {}) {
	let v = $state(value);
	return {
		get: () => v,
		set: (next) => {
			v = next;
		}
	};
}
