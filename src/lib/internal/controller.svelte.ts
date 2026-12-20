export interface PopupControllerResult<Result = unknown> {
	reason: string;
	returnValue?: Result;
}

export interface PopupOpenOptions<Payload = undefined> {
	payload?: Payload;
	signal?: AbortSignal;
}

export interface PopupControllerHandle {
	readonly openState: boolean;
	syncOpen: (nextOpen: boolean) => void;
	handleUnmount: () => void;
}

export interface PopupController<Payload = undefined, Result = unknown>
	extends PopupControllerHandle {
	readonly payload: Payload | undefined;
	open: (options?: PopupOpenOptions<Payload>) => Promise<PopupControllerResult<Result>>;
	close: (returnValue?: Result, reason?: string) => void;
}

export function createPopupController<Payload = undefined, Result = unknown>(): PopupController<
	Payload,
	Result
> {
	let openState = $state(false);
	let payload = $state<Payload | undefined>(undefined);
	let resolver: ((result: PopupControllerResult<Result>) => void) | null = null;
	let cleanupAbort: (() => void) | null = null;

	function settle(result: PopupControllerResult<Result>) {
		if (cleanupAbort) {
			cleanupAbort();
			cleanupAbort = null;
		}
		const resolve = resolver;
		resolver = null;
		if (resolve) resolve(result);
	}

	return {
		get openState() {
			return openState;
		},
		get payload() {
			return payload;
		},
		open(options?: PopupOpenOptions<Payload>) {
			if (options?.signal?.aborted) {
				return Promise.resolve({ reason: 'imperative' });
			}
			if (resolver) {
				settle({ reason: 'imperative' });
			}
			if (options && 'payload' in options) {
				payload = options.payload;
			}
			openState = true;
			return new Promise<PopupControllerResult<Result>>((resolve) => {
				resolver = resolve;
				if (options?.signal) {
					const onAbort = () => {
						openState = false;
						settle({ reason: 'imperative' });
					};
					options.signal.addEventListener('abort', onAbort, { once: true });
					cleanupAbort = () => options.signal?.removeEventListener('abort', onAbort);
				}
			});
		},
		close(returnValue?: Result, reason = 'imperative') {
			openState = false;
			settle(returnValue === undefined ? { reason } : { reason, returnValue });
		},
		syncOpen(nextOpen: boolean) {
			openState = nextOpen;
			if (!nextOpen) {
				settle({ reason: 'dismiss' });
			}
		},
		handleUnmount() {
			if (openState || resolver) {
				openState = false;
				settle({ reason: 'unmount' });
			}
		}
	};
}
