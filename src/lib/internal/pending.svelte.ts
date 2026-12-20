function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
	return (
		value !== null &&
		(typeof value === 'object' || typeof value === 'function') &&
		'then' in value &&
		typeof (value as PromiseLike<unknown>).then === 'function'
	);
}

export class PendingAction {
	pending = $state(false);

	run<E>(handler: ((event: E) => unknown) | undefined, event: E): unknown {
		if (this.pending) return undefined;
		if (!handler) return undefined;
		const result = handler(event);
		if (isPromiseLike(result)) {
			this.pending = true;
			return Promise.resolve(result).finally(() => {
				this.pending = false;
			});
		}
		return result;
	}
}

export function createPendingAction(): PendingAction {
	return new PendingAction();
}
