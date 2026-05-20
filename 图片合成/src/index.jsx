import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { waitForDocumentReady, getLocalStorage } from './utils/js/util/browser.js';
import { global as eventBus } from './utils/js/lib/EventBus.js';
import { ImageLoader } from './utils/js/src/ImageLoader.js';
import { FileLoader } from './utils/js/src/FileLoader.js';
import { DragDropUI } from './utils/js/src/DragDropUI.js';
import { ControlsUI } from './utils/js/src/ControlsUI.js';
import { ExportButton } from './utils/js/src/ExportButton.js';
import { ImportButton } from './utils/js/src/ImportButton.js';
import { ShareUI } from './utils/js/src/ShareUI.js';
import { CamUI } from './utils/js/src/CamUI.js';
import { TouchOverlay } from './utils/js/src/TouchOverlay.js';
import { DistortCanvas } from './utils/js/src/DistortCanvas.js';
import { Workspace } from './utils/js/src/Workspace.js';
import { CollectionUI } from './utils/js/src/CollectionUI';
import { store } from './utils/js/src/store/index.js';
import { getImageSize } from './utils/js/util/media.js';

function init() {
	const workspace = new Workspace();
	const imageLoader = new ImageLoader();
	const fileLoader = new FileLoader();
	const dragDropUI = new DragDropUI();
	const controlsUI = new ControlsUI();
	const exportButton = new ExportButton();
	const importButton = new ImportButton();
	const camUI = new CamUI();
	const shareUI = new ShareUI();
	const collectionUI = new CollectionUI();
	const touchOverlay = new TouchOverlay();
	const distortCanvas = new DistortCanvas();

	store.shares = getLocalStorage('shares') ?? {};

	eventBus.emit('update:shares');

	// the image "Abraham Lincoln November 1863" is public domain:
	// https://en.wikipedia.org/wiki/File:Abraham_Lincoln_November_1863.jpg
	const defaultimage = document.body.getAttribute('data-defaultimage');
	console.log(defaultimage);

	eventBus.emit('image:src', defaultimage);

	eventBus.on('image:load', image => {
		store.image = image;

		if (image.getAttribute('src') == defaultimage) {
			store.fileName = 'lincoln.png';
		}
	});

	eventBus.on('file:readcomplete', file => {
		store.fileName = file.name ?? 'distorted-image.png';
	});

	Array.from(document.querySelectorAll('.sn-btn[for]')).forEach(
		collapseBtnEl => {
			const collapsibleId = collapseBtnEl.getAttribute('for');

			collapseBtnEl.addEventListener('click', () => {
				setTimeout(() => {
					const inputEls = Array.from(
						document.querySelectorAll('.sn-btn__toggle-input')
					).forEach(inputEl => {
						const inputId = inputEl.getAttribute('id');

						if (
							inputId !== collapsibleId &&
							![inputId, collapsibleId].includes(
								'is-showing-controls'
							)
						) {
							inputEl.checked = false;
						}
					});
				}, 40);
			});
		}
	);
}

waitForDocumentReady().then(init);

const root = ReactDOM.createRoot(
  document.getElementById('root')
);
root.render(<App />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
