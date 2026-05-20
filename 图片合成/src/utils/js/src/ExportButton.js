import { global as eventBus } from '../lib/EventBus.js';
import { downloadBlob } from '../util/browser.js';
import { stateManager } from './store/index.js';
import { EventEmitter, Events } from '../../../utils/EventBus';
const store = stateManager.state;

export class ExportButton {
	constructor() {
		this.exportBtnEl = document.getElementById('export-button');

		this.exportBtnEl.addEventListener(
			'click',
			this.exportBtnClicked.bind(this),
			false
		);
		this.importInputEl1 = document.getElementById('cr-button');
		this.importInputEl1.addEventListener(
			'click',
			this.fileSelected.bind(),
			false
		);
		this.importInputEl2 = document.getElementById('newcr-button');
		this.importInputEl2.addEventListener(
			'click',
			this.fileSelected1.bind(),
			false
		);
	}
	fileSelected1() {
		EventEmitter.emit(Events.newgxIMAGE, {
			data:1,
		  });
		eventBus.emit('export-requested', blob => {
			var blobUrl = URL.createObjectURL(blob);
			EventEmitter.emit(Events.ADD_IMAGES, {
				image: blobUrl,
				draggable: true,
				index:2,
			  });
		});
		EventEmitter.emit(Events.ClOSE, {
			show:-9999
	   });
	
	}
	fileSelected() {
		eventBus.emit('export-requested', blob => {
			var blobUrl = URL.createObjectURL(blob);
			EventEmitter.emit(Events.ADD_IMAGES, {
				image: blobUrl,
				draggable: true,
				index:2,
			  });
		});
		EventEmitter.emit(Events.ClOSE, {
			show:-9999
	   });
	
	}
	exportBtnClicked() {
		eventBus.emit('export-requested', blob => {
			console.log(blob);
			downloadBlob(blob, store.fileName ?? 'distorted-image.png');
		});
	}
}
