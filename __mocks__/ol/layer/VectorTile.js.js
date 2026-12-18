import LayerMock from './base.js';

export default class VectorTileLayerMock extends LayerMock {
	constructor(options) {
		super(options);
		this.options = options;
	}
	getDeclutter() {
		return this.options.declutter;
	}
	renderDeclutter() {}
	renderDeferred() {}
}
