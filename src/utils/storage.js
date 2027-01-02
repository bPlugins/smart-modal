// The visitor's browser can refuse storage (blocked cookies, private mode): reading it then throws. Values are kept in
// memory for this page instead, so the modal still works.
const memory = {};

const storage = area => ({
	get: key => {
		try {
			return window[area].getItem(key);
		} catch (e) {
			return memory[key] ?? null;
		}
	},
	set: (key, value) => {
		try {
			window[area].setItem(key, value);
		} catch (e) {
			memory[key] = value;
		}
	},
});

export const local = storage('localStorage');
export const session = storage('sessionStorage');
