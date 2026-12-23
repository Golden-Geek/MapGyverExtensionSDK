import { defineExtension } from '@golden/sdk';

const settings = 'example.mapgyver-solid-color:settings';

export default defineExtension({
	id: 'example.mapgyver-solid-color',
	name: 'Solid Color Starter',
	version: '0.1.0',
	description: 'Adds a generator with an editable Tint under Media Parameters.',
	presentation: {
		summary: 'A solid color with an editable tint',
		tags: ['Generator', 'Color']
	},
	requires: [
		{ id: 'mapgyver.media.source', major: 1, minMinor: 0 },
		{ id: 'mapgyver.media.render-color', major: 1, minMinor: 0 }
	],
	permissions: [],
	authoredTypes: [{
		id: settings,
		schema: 1,
		label: 'Solid Color Settings',
		help: '',
		fields: [{
			id: 'tint',
			label: 'Tint',
			help: '',
			required: true,
			definition: {
				kind: 'parameter',
				default: { Color: [0.2, 0.4, 0.8, 1] },
				constraints: { policy: 'Reject' }
			}
		}]
	}],
	contributes: [
		{
			id: 'source',
			contract: 'mapgyver.media.source',
			major: 1,
			kind: 'contribute',
			data: {
				label: 'Solid Color Starter',
				category: 'generators',
				icon: 'color',
				settings,
				output: 'linear-rgba',
				renderer: 'render'
			}
		},
		{
			id: 'render',
			contract: 'mapgyver.media.render-color',
			major: 1,
			kind: 'provide',
			handler: 'render'
		}
	],
	activate(context) {
		context.features.bind('render', (controls) => {
			const tint = controls.find((control) => control.id === 'tint');
			if (tint?.kind !== 'color') throw new Error('The Tint parameter is required.');
			return tint.value;
		});
	}
});
