import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	ssr: {
		noExternal: ['@fractaldesign/icons']
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ pages: 'build', fallback: '404.html' }),
			prerender: {
				handleHttpError: ({ path, message }) => {
					if (path === '/missing-avatar.png') return;
					throw new Error(message);
				},
				handleMissingId: 'warn'
			},
			preprocess: vitePreprocess(),
			alias: {
				'@fractaldesign/fractalsvelte-ui/tokens': 'src/lib/tokens.ts',
				'@fractaldesign/fractalsvelte-ui/accordion': 'src/lib/components/accordion/index.ts',
				'@fractaldesign/fractalsvelte-ui/alert': 'src/lib/components/alert/index.ts',
				'@fractaldesign/fractalsvelte-ui/alert-dialog': 'src/lib/components/alert-dialog/index.ts',
				'@fractaldesign/fractalsvelte-ui/aspect-ratio': 'src/lib/components/aspect-ratio/index.ts',
				'@fractaldesign/fractalsvelte-ui/avatar': 'src/lib/components/avatar/index.ts',
				'@fractaldesign/fractalsvelte-ui/badge': 'src/lib/components/badge/index.ts',
				'@fractaldesign/fractalsvelte-ui/button': 'src/lib/components/button/index.ts',
				'@fractaldesign/fractalsvelte-ui/calendar': 'src/lib/components/calendar/index.ts',
				'@fractaldesign/fractalsvelte-ui/card': 'src/lib/components/card/index.ts',
				'@fractaldesign/fractalsvelte-ui/checkbox': 'src/lib/components/checkbox/index.ts',
				'@fractaldesign/fractalsvelte-ui/collapsible': 'src/lib/components/collapsible/index.ts',
				'@fractaldesign/fractalsvelte-ui/combobox': 'src/lib/components/combobox/index.ts',
				'@fractaldesign/fractalsvelte-ui/command': 'src/lib/components/command/index.ts',
				'@fractaldesign/fractalsvelte-ui/context-menu': 'src/lib/components/context-menu/index.ts',
				'@fractaldesign/fractalsvelte-ui/date-field': 'src/lib/components/date-field/index.ts',
				'@fractaldesign/fractalsvelte-ui/date-picker': 'src/lib/components/date-picker/index.ts',
				'@fractaldesign/fractalsvelte-ui/date-range-field': 'src/lib/components/date-range-field/index.ts',
				'@fractaldesign/fractalsvelte-ui/date-range-picker': 'src/lib/components/date-range-picker/index.ts',
				'@fractaldesign/fractalsvelte-ui/dialog': 'src/lib/components/dialog/index.ts',
				'@fractaldesign/fractalsvelte-ui/dropdown-menu': 'src/lib/components/dropdown-menu/index.ts',
				'@fractaldesign/fractalsvelte-ui/field': 'src/lib/components/field/index.ts',
				'@fractaldesign/fractalsvelte-ui/input': 'src/lib/components/input/index.ts',
				'@fractaldesign/fractalsvelte-ui/kbd': 'src/lib/components/kbd/index.ts',
				'@fractaldesign/fractalsvelte-ui/label': 'src/lib/components/label/index.ts',
				'@fractaldesign/fractalsvelte-ui/link-preview': 'src/lib/components/link-preview/index.ts',
				'@fractaldesign/fractalsvelte-ui/menubar': 'src/lib/components/menubar/index.ts',
				'@fractaldesign/fractalsvelte-ui/meter': 'src/lib/components/meter/index.ts',
				'@fractaldesign/fractalsvelte-ui/navigation-menu': 'src/lib/components/navigation-menu/index.ts',
				'@fractaldesign/fractalsvelte-ui/pagination': 'src/lib/components/pagination/index.ts',
				'@fractaldesign/fractalsvelte-ui/pin-input': 'src/lib/components/pin-input/index.ts',
				'@fractaldesign/fractalsvelte-ui/popover': 'src/lib/components/popover/index.ts',
				'@fractaldesign/fractalsvelte-ui/progress': 'src/lib/components/progress/index.ts',
				'@fractaldesign/fractalsvelte-ui/provider': 'src/lib/components/provider/index.ts',
				'@fractaldesign/fractalsvelte-ui/radio-group': 'src/lib/components/radio-group/index.ts',
				'@fractaldesign/fractalsvelte-ui/range-calendar': 'src/lib/components/range-calendar/index.ts',
				'@fractaldesign/fractalsvelte-ui/rating-group': 'src/lib/components/rating-group/index.ts',
				'@fractaldesign/fractalsvelte-ui/scroll-area': 'src/lib/components/scroll-area/index.ts',
				'@fractaldesign/fractalsvelte-ui/select': 'src/lib/components/select/index.ts',
				'@fractaldesign/fractalsvelte-ui/separator': 'src/lib/components/separator/index.ts',
				'@fractaldesign/fractalsvelte-ui/slider': 'src/lib/components/slider/index.ts',
				'@fractaldesign/fractalsvelte-ui/spinner': 'src/lib/components/spinner/index.ts',
				'@fractaldesign/fractalsvelte-ui/switch': 'src/lib/components/switch/index.ts',
				'@fractaldesign/fractalsvelte-ui/tabs': 'src/lib/components/tabs/index.ts',
				'@fractaldesign/fractalsvelte-ui/textarea': 'src/lib/components/textarea/index.ts',
				'@fractaldesign/fractalsvelte-ui/time-field': 'src/lib/components/time-field/index.ts',
				'@fractaldesign/fractalsvelte-ui/time-range-field': 'src/lib/components/time-range-field/index.ts',
				'@fractaldesign/fractalsvelte-ui/toggle': 'src/lib/components/toggle/index.ts',
				'@fractaldesign/fractalsvelte-ui/toggle-group': 'src/lib/components/toggle-group/index.ts',
				'@fractaldesign/fractalsvelte-ui/toolbar': 'src/lib/components/toolbar/index.ts',
				'@fractaldesign/fractalsvelte-ui/tooltip': 'src/lib/components/tooltip/index.ts',
				'@fractaldesign/fractalsvelte-ui': 'src/lib/index.ts'
			}
		})
	]
});
